import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database.js"
import { z } from "zod"
import { validate } from "../middleware/validate.js"
import { idParamSchema, safeUrlSchema } from "../schemas/common.js"

const eventSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  description: z.string().min(1, "Description is required").max(10000, "Description is too long"),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), "Invalid date format").or(z.date()),
  venue: z.string().max(255, "Venue is too long").optional().default(""),
  image: safeUrlSchema.optional().default(""),
}).strict()

export const eventsController = {
  findAll: async (_req: Request, res: Response) => {
    const events = await prisma.event.findMany({
      orderBy: { date: "asc" },
    })
    res.json({ success: true, data: events })
  },

  findById: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const event = await prisma.event.findUnique({ where: { id: req.params.id } })
      if (!event) {
        res.status(404).json({ success: false, error: "Event not found" })
        return
      }
      res.json({ success: true, data: event })
    },
  ],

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
    validate({ params: idParamSchema, body: eventSchema.partial() }),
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

  remove: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const existing = await prisma.event.findUnique({ where: { id: req.params.id } })
      if (!existing) {
        res.status(404).json({ success: false, error: "Event not found" })
        return
      }
      await prisma.event.delete({ where: { id: req.params.id } })
      res.json({ success: true })
    },
  ],
}
