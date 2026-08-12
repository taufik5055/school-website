import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database"
import { z } from "zod"
import { validate } from "../middleware/validate"

const admissionsSchema = z.object({
  processTitle: z.string().min(1),
  eligibilityTitle: z.string().min(1),
  eligibilityText: z.string().min(1),
  documentsTitle: z.string().min(1),
  feeTitle: z.string().min(1),
  datesTitle: z.string().min(1),
})

const admissionStepSchema = z.object({
  title: z.string().min(1),
  text: z.string().min(1),
  order: z.number().default(0),
})

const requiredDocumentSchema = z.object({
  title: z.string().min(1),
})

const feeStructureSchema = z.object({
  grade: z.string().min(1),
  annualFee: z.string().min(1),
})

const admissionDateSchema = z.object({
  title: z.string().min(1),
  date: z.string().min(1),
})

const faqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
  order: z.number().default(0),
})

const admissionsIncludes = {
  AdmissionStep: { orderBy: { order: "asc" as const } },
  RequiredDocument: true,
  FeeStructure: true,
  AdmissionDate: true,
  FAQ: { orderBy: { order: "asc" as const } },
}

function formatAdmissionsData(admissions: any) {
  if (!admissions) return null
  return {
    ...admissions,
    steps: admissions.AdmissionStep || admissions.steps || [],
    requiredDocuments: admissions.RequiredDocument || admissions.requiredDocuments || [],
    feeStructures: admissions.FeeStructure || admissions.feeStructures || [],
    admissionDates: admissions.AdmissionDate || admissions.admissionDates || [],
    faqs: admissions.FAQ || admissions.faqs || [],
  }
}

async function getAdmissionsId(): Promise<string | null> {
  const admissions = await prisma.admissionsContent.findFirst({ select: { id: true } })
  return admissions?.id || null
}

export const admissionsController = {
  get: async (_req: Request, res: Response) => {
    const admissions = await prisma.admissionsContent.findFirst({ include: admissionsIncludes })

    if (!admissions) {
      res.status(404).json({ success: false, error: "Admissions content not found" })
      return
    }

    res.json({ success: true, data: formatAdmissionsData(admissions) })
  },

  update: [
    validate(admissionsSchema.partial()),
    async (req: Request, res: Response) => {
      const admissions = await prisma.admissionsContent.findFirst()

      if (!admissions) {
        res.status(404).json({ success: false, error: "Admissions content not found" })
        return
      }

      const { steps, requiredDocuments, feeStructures, admissionDates, faqs, ...content } = req.body

      const updated = await prisma.admissionsContent.update({
        where: { id: admissions.id },
        data: content,
        include: admissionsIncludes,
      })

      res.json({ success: true, data: formatAdmissionsData(updated) })
    },
  ],

  // --- Admission Steps CRUD ---
  createStep: [
    validate(admissionStepSchema),
    async (req: Request, res: Response) => {
      const admissionsId = await getAdmissionsId()
      if (!admissionsId) { res.status(404).json({ success: false, error: "Admissions content not found" }); return }

      const item = await prisma.admissionStep.create({
        data: { id: randomUUID(), ...req.body, admissionsId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateStep: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.admissionStep.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Admission step not found" }); return }

    const updated = await prisma.admissionStep.update({ where: { id }, data: req.body })
    res.json({ success: true, data: updated })
  },

  deleteStep: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.admissionStep.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Admission step not found" }); return }

    await prisma.admissionStep.delete({ where: { id } })
    res.json({ success: true, data: { id } })
  },

  reorderSteps: async (req: Request, res: Response) => {
    const { items } = req.body as { items: { id: string; order: number }[] }
    if (!items || !Array.isArray(items)) { res.status(400).json({ success: false, error: "items array required" }); return }

    await Promise.all(items.map((item) =>
      prisma.admissionStep.update({ where: { id: item.id }, data: { order: item.order } })
    ))
    res.json({ success: true })
  },

  // --- Required Documents CRUD ---
  createDocument: [
    validate(requiredDocumentSchema),
    async (req: Request, res: Response) => {
      const admissionsId = await getAdmissionsId()
      if (!admissionsId) { res.status(404).json({ success: false, error: "Admissions content not found" }); return }

      const item = await prisma.requiredDocument.create({
        data: { id: randomUUID(), ...req.body, admissionsId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateDocument: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.requiredDocument.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Document not found" }); return }

    const updated = await prisma.requiredDocument.update({ where: { id }, data: req.body })
    res.json({ success: true, data: updated })
  },

  deleteDocument: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.requiredDocument.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Document not found" }); return }

    await prisma.requiredDocument.delete({ where: { id } })
    res.json({ success: true, data: { id } })
  },

  // --- Fee Structures CRUD ---
  createFee: [
    validate(feeStructureSchema),
    async (req: Request, res: Response) => {
      const admissionsId = await getAdmissionsId()
      if (!admissionsId) { res.status(404).json({ success: false, error: "Admissions content not found" }); return }

      const item = await prisma.feeStructure.create({
        data: { id: randomUUID(), ...req.body, admissionsId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateFee: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.feeStructure.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Fee structure not found" }); return }

    const updated = await prisma.feeStructure.update({ where: { id }, data: req.body })
    res.json({ success: true, data: updated })
  },

  deleteFee: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.feeStructure.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Fee structure not found" }); return }

    await prisma.feeStructure.delete({ where: { id } })
    res.json({ success: true, data: { id } })
  },

  // --- Admission Dates CRUD ---
  createDate: [
    validate(admissionDateSchema),
    async (req: Request, res: Response) => {
      const admissionsId = await getAdmissionsId()
      if (!admissionsId) { res.status(404).json({ success: false, error: "Admissions content not found" }); return }

      const item = await prisma.admissionDate.create({
        data: { id: randomUUID(), ...req.body, admissionsId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateDate: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.admissionDate.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Admission date not found" }); return }

    const updated = await prisma.admissionDate.update({ where: { id }, data: req.body })
    res.json({ success: true, data: updated })
  },

  deleteDate: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.admissionDate.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Admission date not found" }); return }

    await prisma.admissionDate.delete({ where: { id } })
    res.json({ success: true, data: { id } })
  },

  // --- FAQs CRUD ---
  createFaq: [
    validate(faqSchema),
    async (req: Request, res: Response) => {
      const admissionsId = await getAdmissionsId()
      if (!admissionsId) { res.status(404).json({ success: false, error: "Admissions content not found" }); return }

      const item = await prisma.fAQ.create({
        data: { id: randomUUID(), ...req.body, admissionsId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateFaq: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.fAQ.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "FAQ not found" }); return }

    const updated = await prisma.fAQ.update({ where: { id }, data: req.body })
    res.json({ success: true, data: updated })
  },

  deleteFaq: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.fAQ.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "FAQ not found" }); return }

    await prisma.fAQ.delete({ where: { id } })
    res.json({ success: true, data: { id } })
  },

  reorderFaqs: async (req: Request, res: Response) => {
    const { items } = req.body as { items: { id: string; order: number }[] }
    if (!items || !Array.isArray(items)) { res.status(400).json({ success: false, error: "items array required" }); return }

    await Promise.all(items.map((item) =>
      prisma.fAQ.update({ where: { id: item.id }, data: { order: item.order } })
    ))
    res.json({ success: true })
  },
}