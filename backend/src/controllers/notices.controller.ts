import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database"
import { z } from "zod"
import { validate } from "../middleware/validate"

const noticeSchema = z.object({
  title: z.string().min(1), content: z.string().min(1), category: z.enum(["GENERAL", "ACADEMIC", "ADMISSION", "EVENT", "URGENT"]).optional(),
  isPinned: z.boolean().optional(), attachment: z.string().optional(),
})

export const noticesController = {
  findAll: async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 20
    const category = req.query.category as string | undefined
    const where = category ? { category: category as "GENERAL" | "ACADEMIC" | "ADMISSION" | "EVENT" | "URGENT" } : {}
    const [items, total] = await Promise.all([
      prisma.notice.findMany({ where, orderBy: [{ isPinned: "desc" }, { publishedAt: "desc" }], skip: (page - 1) * limit, take: limit }),
      prisma.notice.count({ where }),
    ])
    res.json({ success: true, data: { items, total, page, limit } })
  },

  findById: async (req: Request, res: Response) => {
    const notice = await prisma.notice.findUnique({ where: { id: req.params.id } })
    if (!notice) { res.status(404).json({ error: "Not found" }); return }
    res.json({ success: true, data: notice })
  },

  create: [validate(noticeSchema), async (req: Request, res: Response) => {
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
  }],

  update: [validate(noticeSchema.partial()), async (req: Request, res: Response) => {
    const notice = await prisma.notice.update({
      where: { id: req.params.id },
      data: {
        ...req.body,
        updatedAt: new Date(),
      },
    })
    res.json({ success: true, data: notice })
  }],

  remove: async (req: Request, res: Response) => {
    await prisma.notice.delete({ where: { id: req.params.id } })
    res.json({ success: true })
  },
}