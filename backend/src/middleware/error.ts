import type { Request, Response, NextFunction } from "express"

interface AppError extends Error {
  statusCode?: number
}

export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error(err)

  const statusCode = err.statusCode ?? 500

  const error =
    process.env.NODE_ENV === "production"
      ? "Internal Server Error"
      : err.message || "Something went wrong"

  res.status(statusCode).json({
    success: false,
    error,
  })
}