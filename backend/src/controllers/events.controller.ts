import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database"
import { z } from "zod"
import { validate } from "../middleware/validate"

const eventSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.string().or(z.date()),
  venue: z.string().optional(),
  image: z.string().optional(),
})

export const eventsController = {
  findAll: async (_req: Request, res: Response) => {
    const events = await prisma.event.findMany({
      orderBy: { date: "asc" },
    })
    res.json({ success: true, data: events })
  },

  findById: async (req: Request, res: Response) => {
    const event = await prisma.event.findUnique({ where: { id: req.params.id } })
    if (!event) {
      res.status(404).json({ success: false, error: "Event not found" })
      return
    }
    res.json({ success: true, data: event })
  },

  create: [
    validate(eventSchema),
    async (req: Request, res: Response) => {
      const event = await prisma.event.create({
        data: {
          id: randomUUID(),
          title: req.body.title,
          description: req.body.description,
          date: new Date(req.body.date),
          venue: req.body.venue || "",
          image: req.body.image || "",
          updatedAt: new Date(),
        },
      })
      res.status(201).json({ success: true, data: event })
    },
  ],

  update: [
    validate(eventSchema.partial()),
    async (req: Request, res: Response) => {
      const existing = await prisma.event.findUnique({ where: { id: req.params.id } })
      if (!existing) {
        res.status(404).json({ success: false, error: "Event not found" })
        return
      }
      const updateData: Record<string, unknown> = { ...req.body, updatedAt: new Date() }
      if (req.body.date) {
        updateData.date = new Date(req.body.date)
      }
      const event = await prisma.event.update({
        where: { id: req.params.id },
        data: updateData,
      })
      res.json({ success: true, data: event })
    },
  ],

  remove: async (req: Request, res: Response) => {
    const existing = await prisma.event.findUnique({ where: { id: req.params.id } })
    if (!existing) {
      res.status(404).json({ success: false, error: "Event not found" })
      return
    }
    await prisma.event.delete({ where: { id: req.params.id } })
    res.json({ success: true })
  },
}
