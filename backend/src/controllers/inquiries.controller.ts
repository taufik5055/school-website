import type { Request, Response } from "express"
import { inquiriesService } from "../services/inquiries.service.js"
import { validate } from "../middleware/validate.js"
import { z } from "zod"
import { idParamSchema, inquiriesQuerySchema } from "../schemas/common.js"

const createSchema = z.object({
  name: z.string().min(1, "Name is required").max(255, "Name is too long"),
  parentName: z.string().max(255).optional(),
  studentName: z.string().max(255).optional(),
  email: z.string().email("Invalid email address").max(255, "Email is too long"),
  phone: z.string().min(1, "Phone number is required").max(50, "Phone number is too long"),
  classInterested: z.string().max(100).optional(),
  message: z.string().max(5000, "Message is too long").optional(),
  source: z.string().max(255).optional(),
}).strict()

const updateSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "CLOSED"]),
}).strict()

export const inquiriesController = {
  create: [
    validate(createSchema),
    async (req: Request, res: Response) => {
      const inquiry = await inquiriesService.create(req.body)
      res.status(201).json({ success: true, data: inquiry })
    },
  ],

  findAll: [
    validate({ query: inquiriesQuerySchema }),
    async (req: Request, res: Response) => {
      const page = Number(req.query.page) || 1
      const limit = Number(req.query.limit) || 20
      const status = req.query.status as "NEW" | "CONTACTED" | "CLOSED" | undefined

      const result = await inquiriesService.findAll(page, limit, status)
      res.json({ success: true, data: result })
    },
  ],

  findById: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const inquiry = await inquiriesService.findById(req.params.id)
      if (!inquiry) {
        res.status(404).json({ success: false, error: "Not found" })
        return
      }
      res.json({ success: true, data: inquiry })
    },
  ],

  updateStatus: [
    validate({ params: idParamSchema, body: updateSchema }),
    async (req: Request, res: Response) => {
      const inquiry = await inquiriesService.updateStatus(req.params.id, req.body)
      res.json({ success: true, data: inquiry })
    },
  ],
}