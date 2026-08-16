import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database.js"
import { z } from "zod"
import { validate } from "../middleware/validate.js"
import { idParamSchema, noticesQuerySchema, safeUrlSchema } from "../schemas/common.js"

const noticeSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  content: z.string().min(1, "Content is required").max(20000, "Content is too long"),
  category: z.enum(["GENERAL", "ACADEMIC", "ADMISSION", "EVENT", "URGENT"]).optional().default("GENERAL"),
  isPinned: z.boolean().optional().default(false),
  attachment: safeUrlSchema.optional().default(""),
}).strict()

export const noticesController = {
  findAll: [
    validate({ query: noticesQuerySchema }),
    async (req: Request, res: Response) => {
      const page = Number(req.query.page) || 1
      const limit = Number(req.query.limit) || 20
      const category = req.query.category as "GENERAL" | "ACADEMIC" | "ADMISSION" | "EVENT" | "URGENT" | undefined
      const where = category ? { category } : {}
      const [items, total] = await Promise.all([
        prisma.notice.findMany({ where, orderBy: [{ isPinned: "desc" }, { publishedAt: "desc" }], skip: (page - 1) * limit, take: limit }),
        prisma.notice.count({ where }),
      ])
      res.json({ success: true, data: { items, total, page, limit } })
    },
  ],

  findById: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const notice = await prisma.notice.findUnique({ where: { id: req.params.id } })
      if (!notice) {
        res.status(404).json({ success: false, error: "Not found" })
        return
      }
      res.json({ success: true, data: notice })
    },
  ],

  create: [
    validate(noticeSchema),
    async (req: Request, res: Response) => {
      const notice = await prisma.notice.create({
        data: {
          id: randomUUID(),
          title: req.body.title,
          content: req.body.content,
          category: req.body.category || "GENERAL",
          isPinned: Boolean(req.body.isPinned),
          attachment: req.body.attachment || "",
          updatedAt: new Date(),
        },
      })
      res.status(201).json({ success: true, data: notice })
    },
  ],

  update: [
    validate({ params: idParamSchema, body: noticeSchema.partial() }),
    async (req: Request, res: Response) => {
      const notice = await prisma.notice.update({
        where: { id: req.params.id },
        data: {
          ...req.body,
          updatedAt: new Date(),
        },
      })
      res.json({ success: true, data: notice })
    },
  ],

  remove: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      await prisma.notice.delete({ where: { id: req.params.id } })
      res.json({ success: true })
    },
  ],
}