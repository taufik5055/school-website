import type { Request, Response, NextFunction } from "express"
import { ZodSchema } from "zod"

type ValidationTargets = ZodSchema | {
  body?: ZodSchema
  query?: ZodSchema
  params?: ZodSchema
}

export const validate = (target: ValidationTargets) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const targets: { body?: ZodSchema; query?: ZodSchema; params?: ZodSchema } =
      "safeParse" in target ? { body: target } : target

    const errors: Record<string, { fieldErrors: Record<string, string[] | undefined>; formErrors: string[] }> = {}

    if (targets.params) {
      const result = targets.params.safeParse(req.params)
      if (!result.success) {
        const { fieldErrors, formErrors } = result.error.flatten()
        errors.params = { fieldErrors, formErrors }
      } else {
        req.params = result.data
      }
    }

    if (targets.query) {
      const result = targets.query.safeParse(req.query)
      if (!result.success) {
        const { fieldErrors, formErrors } = result.error.flatten()
        errors.query = { fieldErrors, formErrors }
      } else {
        req.query = result.data as Record<string, any>
      }
    }

    if (targets.body) {
      const result = targets.body.safeParse(req.body)
      if (!result.success) {
        const { fieldErrors, formErrors } = result.error.flatten()
        errors.body = { fieldErrors, formErrors }
      } else {
        req.body = result.data
      }
    }

    if (Object.keys(errors).length > 0) {
      const messages: string[] = []
      const details: Record<string, Record<string, string[]>> = {}

      for (const [targetName, { fieldErrors, formErrors }] of Object.entries(errors)) {
        const targetDetails: Record<string, string[]> = {}

        if (formErrors && formErrors.length > 0) {
          const formMsg = formErrors.join(", ")
          messages.push(`${targetName}: ${formMsg}`)
          targetDetails._form = formErrors
        }

        if (fieldErrors && typeof fieldErrors === "object") {
          for (const [field, msgs] of Object.entries(fieldErrors)) {
            if (msgs && msgs.length > 0) {
              const msgStr = msgs.join(", ")
              messages.push(`${targetName}.${field}: ${msgStr}`)
              targetDetails[field] = msgs
            }
          }
        }

        details[targetName] = targetDetails
      }

      res.status(400).json({
        success: false,
        error: messages.length > 0 ? `Validation failed (${messages.join("; ")})` : "Validation failed",
        details,
      })
      return
    }

    next()
  }
}