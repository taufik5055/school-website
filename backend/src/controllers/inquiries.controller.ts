import type { Request, Response } from "express"
import { inquiriesService } from "../services/inquiries.service"
import { validate } from "../middleware/validate"
import { z } from "zod"

const createSchema = z.object({
  name: z.string().min(1),
  parentName: z.string().optional(),
  studentName: z.string().optional(),
  email: z.string().email(),
  phone: z.string().min(1),
  classInterested: z.string().optional(),
  message: z.string().optional(),
  source: z.string().optional(),
})

const updateSchema = z.object({ status: z.enum(["NEW", "CONTACTED", "CLOSED"]) })

export const inquiriesController = {
  create: [validate(createSchema), async (req: Request, res: Response) => {
    const inquiry = await inquiriesService.create(req.body)
    res.status(201).json({ success: true, data: inquiry })
  }],

  findAll: async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 20
const rawStatus = req.query.status

const status =
  rawStatus === "NEW" ||
  rawStatus === "CONTACTED" ||
  rawStatus === "CLOSED"
    ? rawStatus
    : undefined

const result = await inquiriesService.findAll(page, limit, status)
    res.json({ success: true, data: result })
  },

  findById: async (req: Request, res: Response) => {
    const inquiry = await inquiriesService.findById(req.params.id)
    if (!inquiry) { res.status(404).json({ success: false, error: "Not found" }); return }
    res.json({ success: true, data: inquiry })
  },

  updateStatus: [validate(updateSchema), async (req: Request, res: Response) => {
    const inquiry = await inquiriesService.updateStatus(req.params.id, req.body)
    res.json({ success: true, data: inquiry })
  }],
}