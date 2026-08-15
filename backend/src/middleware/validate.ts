import type { Request, Response, NextFunction } from "express"
import { ZodSchema, ZodError } from "zod"

type ValidationTargets = ZodSchema | {
  body?: ZodSchema
  query?: ZodSchema
  params?: ZodSchema
}

export const validate = (target: ValidationTargets) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const targets: { body?: ZodSchema; query?: ZodSchema; params?: ZodSchema } =
      "safeParse" in target ? { body: target } : target

    const errors: Record<string, unknown> = {}

    if (targets.params) {
      const result = targets.params.safeParse(req.params)
      if (!result.success) {
        errors.params = result.error.flatten().fieldErrors
      } else {
        req.params = result.data
      }
    }

    if (targets.query) {
      const result = targets.query.safeParse(req.query)
      if (!result.success) {
        errors.query = result.error.flatten().fieldErrors
      } else {
        req.query = result.data as Record<string, any>
      }
    }

    if (targets.body) {
      const result = targets.body.safeParse(req.body)
      if (!result.success) {
        errors.body = result.error.flatten().fieldErrors
      } else {
        req.body = result.data
      }
    }

    if (Object.keys(errors).length > 0) {
      const messages: string[] = []
      for (const [key, fieldErrs] of Object.entries(errors)) {
        if (fieldErrs && typeof fieldErrs === "object") {
          for (const [field, msgs] of Object.entries(fieldErrs)) {
            const msgStr = Array.isArray(msgs) ? msgs.join(", ") : String(msgs)
            messages.push(`${key}.${field}: ${msgStr}`)
          }
        }
      }

      res.status(400).json({
        success: false,
        error: messages.length > 0 ? `Validation failed (${messages.join("; ")})` : "Validation failed",
        details: errors,
      })
      return
    }

    next()
  }
}