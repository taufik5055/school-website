import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database"
import { z } from "zod"
import { validate } from "../middleware/validate"

const aboutSchema = z.object({
  overviewTitle: z.string().min(1),
  overviewText: z.string().min(1),
  historyTitle: z.string().min(1),
  historyText: z.string().min(1),
  foundedYear: z.number(),
  visionTitle: z.string().min(1),
  visionText: z.string().min(1),
  missionTitle: z.string().min(1),
  missionText: z.string().min(1),
  principalName: z.string().min(1),
  principalTitle: z.string().min(1),
  principalMessage: z.string().min(1),
  principalImage: z.string().optional(),
})

const coreValueSchema = z.object({
  title: z.string().min(1),
  text: z.string().min(1),
  icon: z.string().min(1),
  order: z.number().default(0),
})

const infrastructureSchema = z.object({
  title: z.string().min(1),
  text: z.string().min(1),
  icon: z.string().min(1),
  image: z.string().default(""),
})

const achievementSchema = z.object({
  title: z.string().min(1),
  text: z.string().min(1),
  year: z.string().min(1),
})

const aboutIncludes = {
  CoreValue: { orderBy: { order: "asc" as const } },
  Achievement: true,
  InfrastructureItem: true,
}

function formatAboutData(about: any) {
  if (!about) return null
  return {
    ...about,
    coreValues: about.CoreValue || about.coreValues || [],
    achievements: about.Achievement || about.achievements || [],
    infrastructure: about.InfrastructureItem || about.infrastructure || [],
  }
}

async function getAboutId(): Promise<string | null> {
  const about = await prisma.aboutContent.findFirst({ select: { id: true } })
  return about?.id || null
}

export const aboutController = {
  get: async (_req: Request, res: Response) => {
    const about = await prisma.aboutContent.findFirst({ include: aboutIncludes })

    if (!about) {
      res.status(404).json({ success: false, error: "About content not found" })
      return
    }

    res.json({ success: true, data: formatAboutData(about) })
  },

  update: [
    validate(aboutSchema.partial()),
    async (req: Request, res: Response) => {
      const about = await prisma.aboutContent.findFirst()

      if (!about) {
        res.status(404).json({ success: false, error: "About content not found" })
        return
      }

      const { coreValues, achievements, infrastructure, ...content } = req.body

      const updated = await prisma.aboutContent.update({
        where: { id: about.id },
        data: content,
        include: aboutIncludes,
      })

      res.json({ success: true, data: formatAboutData(updated) })
    },
  ],

  // --- Core Values CRUD ---
  createCoreValue: [
    validate(coreValueSchema),
    async (req: Request, res: Response) => {
      const aboutId = await getAboutId()
      if (!aboutId) { res.status(404).json({ success: false, error: "About content not found" }); return }

      const item = await prisma.coreValue.create({
        data: { id: randomUUID(), ...req.body, aboutId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateCoreValue: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.coreValue.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Core value not found" }); return }

    const updated = await prisma.coreValue.update({ where: { id }, data: req.body })
    res.json({ success: true, data: updated })
  },

  deleteCoreValue: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.coreValue.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Core value not found" }); return }

    await prisma.coreValue.delete({ where: { id } })
    res.json({ success: true, data: { id } })
  },

  reorderCoreValues: async (req: Request, res: Response) => {
    const { items } = req.body as { items: { id: string; order: number }[] }
    if (!items || !Array.isArray(items)) { res.status(400).json({ success: false, error: "items array required" }); return }

    await Promise.all(items.map((item) =>
      prisma.coreValue.update({ where: { id: item.id }, data: { order: item.order } })
    ))
    res.json({ success: true })
  },

  // --- Infrastructure CRUD ---
  createInfrastructure: [
    validate(infrastructureSchema),
    async (req: Request, res: Response) => {
      const aboutId = await getAboutId()
      if (!aboutId) { res.status(404).json({ success: false, error: "About content not found" }); return }

      const item = await prisma.infrastructureItem.create({
        data: { id: randomUUID(), ...req.body, aboutId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateInfrastructure: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.infrastructureItem.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Infrastructure item not found" }); return }

    const updated = await prisma.infrastructureItem.update({ where: { id }, data: req.body })
    res.json({ success: true, data: updated })
  },

  deleteInfrastructure: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.infrastructureItem.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Infrastructure item not found" }); return }

    await prisma.infrastructureItem.delete({ where: { id } })
    res.json({ success: true, data: { id } })
  },

  // --- Achievements CRUD ---
  createAchievement: [
    validate(achievementSchema),
    async (req: Request, res: Response) => {
      const aboutId = await getAboutId()
      if (!aboutId) { res.status(404).json({ success: false, error: "About content not found" }); return }

      const item = await prisma.achievement.create({
        data: { id: randomUUID(), ...req.body, aboutId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateAchievement: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.achievement.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Achievement not found" }); return }

    const updated = await prisma.achievement.update({ where: { id }, data: req.body })
    res.json({ success: true, data: updated })
  },

  deleteAchievement: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.achievement.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Achievement not found" }); return }

    await prisma.achievement.delete({ where: { id } })
    res.json({ success: true, data: { id } })
  },
}