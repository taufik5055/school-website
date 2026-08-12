import type { Request, Response, NextFunction } from "express"
import type { ZodSchema } from "zod"

export const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body)

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors
      const firstErrorMsg = Object.entries(fieldErrors)
        .map(([field, msgs]) => `${field}: ${Array.isArray(msgs) ? msgs.join(", ") : msgs}`)
        .join("; ")

      res.status(400).json({
        success: false,
        error: firstErrorMsg ? `Validation failed (${firstErrorMsg})` : "Validation failed",
        details: fieldErrors,
      })
      return
    }

    req.body = result.data
    next()
  }
}