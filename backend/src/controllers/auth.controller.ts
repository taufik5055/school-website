import type { Request, Response } from "express"
import { authService } from "../services/auth.service.js"
import { prisma } from "../config/database.js"
import { recordAuthSuccess, recordAuthFailure } from "../middleware/rateLimiter.js"
import { z } from "zod"

export const loginSchema = z.object({
  email: z.string().email("Invalid email format").max(255, "Email is too long"),
  password: z.string().min(1, "Password is required").max(256, "Password is too long"),
}).strict()

export const authController = {
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body

      const result = await authService.login(email, password)
      recordAuthSuccess(email)

      res.status(200).json({
        success: true,
        message: "Login successful",
        data: result,
      })
    } catch (error) {
      if (req.body?.email) {
        recordAuthFailure(req.body.email)
      }

      res.status(401).json({
        success: false,
        message: error instanceof Error ? error.message : "Login failed",
      })
    }
  },

  async createUser(req: Request, res: Response) {
    try {
      const user = await authService.createUser(req.body)

      res.status(201).json({
        success: true,
        message: "User created successfully",
        data: user,
      })
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : "User creation failed",
      })
    }
  },

  async me(req: Request, res: Response) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user!.userId },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
      })

      if (!user) {
        res.status(404).json({
          success: false,
          error: "User not found",
        })
        return
      }

      res.json({
        success: true,
        data: user,
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Failed to fetch user",
      })
    }
  },
}