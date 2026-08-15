import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database.js"
import { z } from "zod"
import { validate } from "../middleware/validate.js"
import { idParamSchema, reorderSchema } from "../schemas/common.js"

const admissionsSchema = z.object({
  processTitle: z.string().min(1).max(255),
  eligibilityTitle: z.string().min(1).max(255),
  eligibilityText: z.string().min(1).max(10000),
  documentsTitle: z.string().min(1).max(255),
  feeTitle: z.string().min(1).max(255),
  datesTitle: z.string().min(1).max(255),
}).strict()

const admissionStepSchema = z.object({
  title: z.string().min(1).max(255),
  text: z.string().min(1).max(5000),
  order: z.number().int().min(0).default(0),
}).strict()

const requiredDocumentSchema = z.object({
  title: z.string().min(1).max(255),
}).strict()

const feeStructureSchema = z.object({
  grade: z.string().min(1).max(100),
  annualFee: z.string().min(1).max(100),
}).strict()

const admissionDateSchema = z.object({
  title: z.string().min(1).max(255),
  date: z.string().min(1).max(100),
}).strict()

const faqSchema = z.object({
  question: z.string().min(1).max(500),
  answer: z.string().min(1).max(5000),
  order: z.number().int().min(0).default(0),
}).strict()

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

  updateStep: [
    validate({ params: idParamSchema, body: admissionStepSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.admissionStep.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Admission step not found" }); return }

      const updated = await prisma.admissionStep.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteStep: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.admissionStep.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Admission step not found" }); return }

      await prisma.admissionStep.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  reorderSteps: [
    validate(reorderSchema),
    async (req: Request, res: Response) => {
      const items = req.body.items as { id: string; order: number }[]

      await Promise.all(items.map((item) =>
        prisma.admissionStep.update({ where: { id: item.id }, data: { order: item.order } })
      ))
      res.json({ success: true })
    },
  ],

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

  updateDocument: [
    validate({ params: idParamSchema, body: requiredDocumentSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.requiredDocument.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Document not found" }); return }

      const updated = await prisma.requiredDocument.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteDocument: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.requiredDocument.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Document not found" }); return }

      await prisma.requiredDocument.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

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

  updateFee: [
    validate({ params: idParamSchema, body: feeStructureSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.feeStructure.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Fee structure not found" }); return }

      const updated = await prisma.feeStructure.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteFee: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.feeStructure.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Fee structure not found" }); return }

      await prisma.feeStructure.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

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

  updateDate: [
    validate({ params: idParamSchema, body: admissionDateSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.admissionDate.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Admission date not found" }); return }

      const updated = await prisma.admissionDate.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteDate: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.admissionDate.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Admission date not found" }); return }

      await prisma.admissionDate.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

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

  updateFaq: [
    validate({ params: idParamSchema, body: faqSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.fAQ.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "FAQ not found" }); return }

      const updated = await prisma.fAQ.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteFaq: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.fAQ.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "FAQ not found" }); return }

      await prisma.fAQ.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  reorderFaqs: [
    validate(reorderSchema),
    async (req: Request, res: Response) => {
      const items = req.body.items as { id: string; order: number }[]

      await Promise.all(items.map((item) =>
        prisma.fAQ.update({ where: { id: item.id }, data: { order: item.order } })
      ))
      res.json({ success: true })
    },
  ],
}