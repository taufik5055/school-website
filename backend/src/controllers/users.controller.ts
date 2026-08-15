import type { Request, Response, NextFunction } from "express"
import { prisma } from "../config/database.js"
import { authService } from "../services/auth.service.js"
import { z } from "zod"
import { validate } from "../middleware/validate.js"
import { idParamSchema } from "../schemas/common.js"

const createSchema = z.object({
  email: z.string().email("Invalid email address").max(255, "Email is too long"),
  name: z.string().min(1, "Name is required").max(255, "Name is too long"),
  password: z.string().min(8, "Password must be at least 8 characters long").max(128, "Password is too long"),
  role: z.enum(["ADMIN", "EDITOR"], { errorMap: () => ({ message: "Role must be ADMIN or EDITOR" }) }),
}).strict()

export const usersController = {
  findAll: async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const users = await prisma.user.findMany({
        select: { id: true, name: true, email: true, role: true, createdAt: true },
        orderBy: { createdAt: "desc" },
      })
      res.json({ success: true, data: users })
    } catch (err) {
      next(err)
    }
  },

  create: [
    validate(createSchema),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const user = await authService.createUser(req.body)
        res.status(201).json({
          success: true,
          data: { id: user.id, name: user.name, email: user.email, role: user.role },
        })
      } catch (err) {
        if (err instanceof Error && (err.message === "User already exists" || err.message.includes("Unique constraint"))) {
          res.status(409).json({ success: false, error: "User with this email already exists." })
          return
        }
        next(err)
      }
    },
  ],

  remove: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const targetUser = await prisma.user.findUnique({ where: { id: req.params.id } })
        if (!targetUser) {
          res.status(404).json({ success: false, error: "User not found" })
          return
        }

        if (targetUser.role === "ADMIN") {
          const adminCount = await prisma.user.count({ where: { role: "ADMIN" } })
          if (adminCount <= 1) {
            res.status(409).json({
              success: false,
              error: "Cannot delete the last administrator account.",
            })
            return
          }
        }

        await prisma.user.delete({ where: { id: req.params.id } })
        res.json({ success: true })
      } catch (err) {
        next(err)
      }
    },
  ],
}