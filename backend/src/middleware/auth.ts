import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import { env } from "../config/env.js"
import { prisma } from "../config/database.js"

export interface AuthPayload {
  userId: string
  email: string
  role: "ADMIN" | "EDITOR"
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload
    }
  }
}

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authorization = req.headers.authorization

    if (!authorization || !authorization.startsWith("Bearer ")) {
      res.status(401).json({
        success: false,
        error: "Authentication required",
      })
      return
    }

    const token = authorization.split(" ")[1]

    const payload = jwt.verify(token, env.JWT_SECRET) as AuthPayload

    const user = await prisma.user.findUnique({
      where: {
        id: payload.userId,
      },
      select: {
        id: true,
        email: true,
        role: true,
      },
    })

    if (!user) {
      res.status(401).json({
        success: false,
        error: "User not found",
      })
      return
    }

    req.user = {
      userId: user.id,
      email: user.email,
      role: user.role,
    }

    next()
  } catch {
    res.status(401).json({
      success: false,
      error: "Invalid or expired token",
    })
  }
}

export const authorize =
  (...roles: AuthPayload["role"][]) =>
  (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        error: "Authentication required",
      })
      return
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        error: "Insufficient permissions",
      })
      return
    }

    next()
  }
  export const auth = authenticate