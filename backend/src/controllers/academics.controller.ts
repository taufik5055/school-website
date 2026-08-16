import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database.js"
import { z } from "zod"
import { validate } from "../middleware/validate.js"
import { idParamSchema, reorderSchema, safeUrlSchema } from "../schemas/common.js"

const academicsSchema = z.object({
  methodologyTitle: z.string().min(1, "Methodology title is required").max(255),
  methodologyText: z.string().min(1, "Methodology text is required").max(10000),
}).strict()

const programmeSchema = z.object({
  title: z.string().min(1).max(255),
  text: z.string().min(1).max(2000),
  ageRange: z.string().min(1).max(100),
  icon: z.string().min(1).max(100),
  order: z.number().int().min(0).default(0),
}).strict()

const departmentSchema = z.object({
  title: z.string().min(1).max(255),
  headName: z.string().min(1).max(255),
  headImage: safeUrlSchema.default(""),
}).strict()

const facilitySchema = z.object({
  title: z.string().min(1).max(255),
  text: z.string().min(1).max(2000),
  icon: z.string().min(1).max(100),
  image: safeUrlSchema.default(""),
}).strict()

const curriculumHighlightSchema = z.object({
  title: z.string().min(1).max(255),
  text: z.string().min(1).max(2000),
  icon: z.string().min(1).max(100),
}).strict()

const academicsIncludes = {
  Programme: { orderBy: { order: "asc" as const } },
  Department: true,
  Facility: true,
  CurriculumHighlight: true,
}

function formatAcademicsData(academics: any) {
  if (!academics) return null
  return {
    ...academics,
    programmes: academics.Programme || academics.programmes || [],
    departments: academics.Department || academics.departments || [],
    facilities: academics.Facility || academics.facilities || [],
    curriculumHighlights: academics.CurriculumHighlight || academics.curriculumHighlights || [],
  }
}

async function getAcademicsId(): Promise<string | null> {
  const academics = await prisma.academicsContent.findFirst({ select: { id: true } })
  return academics?.id || null
}

export const academicsController = {
  get: async (_req: Request, res: Response) => {
    const academics = await prisma.academicsContent.findFirst({ include: academicsIncludes })

    if (!academics) {
      res.status(404).json({ success: false, error: "Academics content not found" })
      return
    }

    res.json({ success: true, data: formatAcademicsData(academics) })
  },

  update: [
    validate(academicsSchema.partial()),
    async (req: Request, res: Response) => {
      const academics = await prisma.academicsContent.findFirst()

      if (!academics) {
        res.status(404).json({ success: false, error: "Academics content not found" })
        return
      }

      const { programmes, departments, facilities, curriculumHighlights, ...content } = req.body

      const updated = await prisma.academicsContent.update({
        where: { id: academics.id },
        data: content,
        include: academicsIncludes,
      })

      res.json({ success: true, data: formatAcademicsData(updated) })
    },
  ],

  // --- Programmes CRUD ---
  createProgramme: [
    validate(programmeSchema),
    async (req: Request, res: Response) => {
      const academicsId = await getAcademicsId()
      if (!academicsId) { res.status(404).json({ success: false, error: "Academics content not found" }); return }

      const item = await prisma.programme.create({
        data: { id: randomUUID(), ...req.body, academicsId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateProgramme: [
    validate({ params: idParamSchema, body: programmeSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.programme.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Programme not found" }); return }

      const updated = await prisma.programme.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteProgramme: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.programme.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Programme not found" }); return }

      await prisma.programme.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  reorderProgrammes: [
    validate(reorderSchema),
    async (req: Request, res: Response) => {
      const items = req.body.items as { id: string; order: number }[]

      await Promise.all(items.map((item) =>
        prisma.programme.update({ where: { id: item.id }, data: { order: item.order } })
      ))
      res.json({ success: true })
    },
  ],

  // --- Departments CRUD ---
  createDepartment: [
    validate(departmentSchema),
    async (req: Request, res: Response) => {
      const academicsId = await getAcademicsId()
      if (!academicsId) { res.status(404).json({ success: false, error: "Academics content not found" }); return }

      const item = await prisma.department.create({
        data: { id: randomUUID(), ...req.body, academicsId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateDepartment: [
    validate({ params: idParamSchema, body: departmentSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.department.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Department not found" }); return }

      const updated = await prisma.department.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteDepartment: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.department.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Department not found" }); return }

      await prisma.department.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  // --- Facilities CRUD ---
  createFacility: [
    validate(facilitySchema),
    async (req: Request, res: Response) => {
      const academicsId = await getAcademicsId()
      if (!academicsId) { res.status(404).json({ success: false, error: "Academics content not found" }); return }

      const item = await prisma.facility.create({
        data: { id: randomUUID(), ...req.body, academicsId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateFacility: [
    validate({ params: idParamSchema, body: facilitySchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.facility.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Facility not found" }); return }

      const updated = await prisma.facility.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteFacility: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.facility.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Facility not found" }); return }

      await prisma.facility.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  // --- Curriculum Highlights CRUD ---
  createCurriculumHighlight: [
    validate(curriculumHighlightSchema),
    async (req: Request, res: Response) => {
      const academicsId = await getAcademicsId()
      if (!academicsId) { res.status(404).json({ success: false, error: "Academics content not found" }); return }

      const item = await prisma.curriculumHighlight.create({
        data: { id: randomUUID(), ...req.body, academicsId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateCurriculumHighlight: [
    validate({ params: idParamSchema, body: curriculumHighlightSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.curriculumHighlight.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Curriculum highlight not found" }); return }

      const updated = await prisma.curriculumHighlight.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteCurriculumHighlight: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.curriculumHighlight.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Curriculum highlight not found" }); return }

      await prisma.curriculumHighlight.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],
}