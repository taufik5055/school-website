import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database.js"
import { z } from "zod"
import { validate } from "../middleware/validate.js"
import { idParamSchema, reorderSchema, safeUrlSchema } from "../schemas/common.js"

// --- Zod Schemas ---

const sportsPageSchema = z.object({
  pageTitle: z.string().max(255).optional(),
  heroEyebrow: z.string().max(255).optional(),
  heroHeading: z.string().max(255).optional(),
  heroDescription: z.string().max(5000).optional(),
  heroImage: safeUrlSchema.optional(),
  heroImageAlt: z.string().max(255).optional(),
  isPublished: z.boolean().optional(),
  philosophyTitle: z.string().max(255).optional(),
  philosophyHeading: z.string().max(255).optional(),
  philosophyDescription: z.string().max(5000).optional(),
  coachingTitle: z.string().max(255).optional(),
  coachingDescription: z.string().max(5000).optional(),
  coachingImage: safeUrlSchema.optional(),
  coachingHighlights: z.array(z.string().max(255)).max(20).optional(),
  ctaHeading: z.string().max(255).optional(),
  ctaDescription: z.string().max(5000).optional(),
  ctaButtonLabel: z.string().max(100).optional(),
  ctaDestination: safeUrlSchema.optional(),
  ctaEnabled: z.boolean().optional(),
  seoTitle: z.string().max(255).optional(),
  seoDescription: z.string().max(1000).optional(),
  seoOgImage: safeUrlSchema.optional(),
}).strict()

const disciplineSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  description: z.string().max(5000).default(""),
  image: safeUrlSchema.default(""),
  icon: z.string().max(100).default("Activity"),
  category: z.string().max(100).default(""),
  order: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
}).strict()

const achievementSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  description: z.string().max(5000).default(""),
  image: safeUrlSchema.default(""),
  year: z.string().max(50).default(""),
  order: z.number().int().min(0).default(0),
  isVisible: z.boolean().default(true),
}).strict()

const pillarSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  description: z.string().max(5000).default(""),
  icon: z.string().max(100).default("CheckCircle2"),
  order: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
}).strict()

// --- Includes & Formatting ---

const sportsIncludes = {
  SportDiscipline: { orderBy: { order: "asc" as const } },
  SportsAchievement: { orderBy: { order: "asc" as const } },
  PhilosophyPillar: { orderBy: { order: "asc" as const } },
}

function formatSportsData(data: any) {
  if (!data) return null
  return {
    ...data,
    disciplines: data.SportDiscipline || [],
    achievements: data.SportsAchievement || [],
    philosophyPillars: data.PhilosophyPillar || [],
  }
}

// --- Auto-Seed ---

const DEFAULT_SPORTS_CONTENT = {
  pageTitle: "Sports & Athletics",
  heroEyebrow: "Athletic Excellence",
  heroHeading: "Sports & Athletics",
  heroDescription: "Fostering physical excellence, teamwork, and athletic achievement across state-of-the-art facilities.",
  heroImage: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1600",
  heroImageAlt: "Students playing sports",
  isPublished: true,
  philosophyTitle: "Athletic Philosophy",
  philosophyHeading: "Building Champions in Sports & Life",
  philosophyDescription: "Our sports program balances professional athletic training with character development, ensuring every student develops physical strength, mental grit, and collaborative leadership.",
  coachingTitle: "Coaching & Training",
  coachingDescription: "Our certified coaches bring professional-level expertise across every discipline, combining modern training methodologies with individualized athlete development programs.",
  coachingImage: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&q=80&w=800",
  coachingHighlights: ["Certified Professional Coaches", "Individualized Training Plans", "Sports Science & Nutrition", "Mental Performance Coaching"],
  ctaHeading: "Discover Your Child's Potential in Sports",
  ctaDescription: "Schedule a campus tour to explore our athletic fields, swimming pools, and indoor sports complexes in person.",
  ctaButtonLabel: "Apply for Admissions",
  ctaDestination: "/admissions",
  ctaEnabled: true,
  seoTitle: "Sports & Athletics | School Website Framework",
  seoDescription: "Explore our state-of-the-art sports facilities, athletic programs, professional coaching, and physical education philosophy.",
  seoOgImage: "",
}

const DEFAULT_DISCIPLINES = [
  { title: "Football & Soccer", description: "Full-sized FIFA-standard grass pitch, professional coaching, and inter-school league participation.", icon: "Activity", category: "Outdoor", order: 0, isActive: true },
  { title: "Basketball Arena", description: "FIBA-standard maple wood indoor court and floodlit outdoor courts with specialized training.", icon: "Trophy", category: "Indoor & Outdoor", order: 1, isActive: true },
  { title: "Track & Field Athletics", description: "Synthetic 400m running track, long jump pits, and certified athletics coaches.", icon: "Award", category: "Athletics", order: 2, isActive: true },
  { title: "Swimming & Aquatics", description: "Temperature-controlled 25m semi-Olympic pool with certified lifeguards and swimming lessons.", icon: "Sparkles", category: "Aquatics", order: 3, isActive: true },
  { title: "Lawn Tennis & Badminton", description: "Synthetic tennis courts and multi-court indoor badminton stadium for all skill levels.", icon: "Shield", category: "Racquet Sports", order: 4, isActive: true },
  { title: "Martial Arts & Fitness", description: "Taekwondo, Karate, Yoga, and core physical fitness conditioning programs.", icon: "Users", category: "Mind & Body", order: 5, isActive: true },
]

const DEFAULT_PILLARS = [
  { title: "Discipline & Grit", description: "Building character, mental resilience, and dedication through structured physical training and team sports.", icon: "CheckCircle2", order: 0, isActive: true },
  { title: "Teamwork & Respect", description: "Learning sportsmanship, peer collaboration, communication, and mutual respect on and off the field.", icon: "CheckCircle2", order: 1, isActive: true },
  { title: "Health & Vitality", description: "Fostering lifelong fitness habits, healthy lifestyle awareness, and physical well-being for every student.", icon: "CheckCircle2", order: 2, isActive: true },
  { title: "Competitive Spirit", description: "Empowering athletes to strive for personal excellence, compete at regional levels, and celebrate team victories.", icon: "CheckCircle2", order: 3, isActive: true },
]

const DEFAULT_SPORTS_ACHIEVEMENTS = [
  { title: "Inter-School Football Championship", description: "Regional champions for three consecutive years in the U-16 football league.", year: "2024", order: 0, isVisible: true },
  { title: "National Swimming Meet Finalists", description: "Five students qualified for national-level aquatics championship.", year: "2023", order: 1, isVisible: true },
  { title: "State Athletics Gold Medalists", description: "Record-breaking performances in 100m, 200m and relay events at the state level.", year: "2024", order: 2, isVisible: true },
]

async function ensureSportsSeedData() {
  const count = await prisma.sportsContent.count()
  if (count > 0) return

  const sportsId = randomUUID()

  await prisma.sportsContent.create({
    data: {
      id: sportsId,
      ...DEFAULT_SPORTS_CONTENT,
      updatedAt: new Date(),
    },
  })

  for (const disc of DEFAULT_DISCIPLINES) {
    await prisma.sportDiscipline.create({
      data: { id: randomUUID(), ...disc, sportsId, },
    })
  }

  for (const pillar of DEFAULT_PILLARS) {
    await prisma.philosophyPillar.create({
      data: { id: randomUUID(), ...pillar, sportsId, },
    })
  }

  for (const achievement of DEFAULT_SPORTS_ACHIEVEMENTS) {
    await prisma.sportsAchievement.create({
      data: { id: randomUUID(), ...achievement, sportsId, },
    })
  }
}

async function getSportsId(): Promise<string | null> {
  const sports = await prisma.sportsContent.findFirst({ select: { id: true } })
  return sports?.id || null
}

// --- Controller ---

export const sportsController = {
  getPublic: async (_req: Request, res: Response) => {
    await ensureSportsSeedData()
    const sports = await prisma.sportsContent.findFirst({
      where: { isPublished: true },
      include: {
        SportDiscipline: { where: { isActive: true }, orderBy: { order: "asc" } },
        SportsAchievement: { where: { isVisible: true }, orderBy: { order: "asc" } },
        PhilosophyPillar: { where: { isActive: true }, orderBy: { order: "asc" } },
      },
    })
    if (!sports) { res.status(404).json({ success: false, error: "Sports content not found" }); return }
    res.json({ success: true, data: formatSportsData(sports) })
  },

  getAdmin: async (_req: Request, res: Response) => {
    await ensureSportsSeedData()
    const sports = await prisma.sportsContent.findFirst({ include: sportsIncludes })
    if (!sports) { res.status(404).json({ success: false, error: "Sports content not found" }); return }
    res.json({ success: true, data: formatSportsData(sports) })
  },

  update: [
    validate(sportsPageSchema.partial()),
    async (req: Request, res: Response) => {
      const sports = await prisma.sportsContent.findFirst()
      if (!sports) { res.status(404).json({ success: false, error: "Sports content not found" }); return }

      const { disciplines, achievements, philosophyPillars, ...content } = req.body

      const updated = await prisma.sportsContent.update({
        where: { id: sports.id },
        data: { ...content, updatedAt: new Date() },
        include: sportsIncludes,
      })
      res.json({ success: true, data: formatSportsData(updated) })
    },
  ],

  // --- Disciplines CRUD ---
  createDiscipline: [
    validate(disciplineSchema),
    async (req: Request, res: Response) => {
      const sportsId = await getSportsId()
      if (!sportsId) { res.status(404).json({ success: false, error: "Sports content not found" }); return }
      const item = await prisma.sportDiscipline.create({ data: { id: randomUUID(), ...req.body, sportsId } })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateDiscipline: [
    validate({ params: idParamSchema, body: disciplineSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.sportDiscipline.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Sport discipline not found" }); return }
      const updated = await prisma.sportDiscipline.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteDiscipline: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.sportDiscipline.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Sport discipline not found" }); return }
      await prisma.sportDiscipline.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  reorderDisciplines: [
    validate(reorderSchema),
    async (req: Request, res: Response) => {
      const items = req.body.items as { id: string; order: number }[]
      await Promise.all(items.map((item) => prisma.sportDiscipline.update({ where: { id: item.id }, data: { order: item.order } })))
      res.json({ success: true })
    },
  ],

  // --- Achievements CRUD ---
  createAchievement: [
    validate(achievementSchema),
    async (req: Request, res: Response) => {
      const sportsId = await getSportsId()
      if (!sportsId) { res.status(404).json({ success: false, error: "Sports content not found" }); return }
      const item = await prisma.sportsAchievement.create({ data: { id: randomUUID(), ...req.body, sportsId } })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateAchievement: [
    validate({ params: idParamSchema, body: achievementSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.sportsAchievement.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Sports achievement not found" }); return }
      const updated = await prisma.sportsAchievement.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteAchievement: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.sportsAchievement.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Sports achievement not found" }); return }
      await prisma.sportsAchievement.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  reorderAchievements: [
    validate(reorderSchema),
    async (req: Request, res: Response) => {
      const items = req.body.items as { id: string; order: number }[]
      await Promise.all(items.map((item) => prisma.sportsAchievement.update({ where: { id: item.id }, data: { order: item.order } })))
      res.json({ success: true })
    },
  ],

  // --- Philosophy Pillars CRUD ---
  createPillar: [
    validate(pillarSchema),
    async (req: Request, res: Response) => {
      const sportsId = await getSportsId()
      if (!sportsId) { res.status(404).json({ success: false, error: "Sports content not found" }); return }
      const item = await prisma.philosophyPillar.create({ data: { id: randomUUID(), ...req.body, sportsId } })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updatePillar: [
    validate({ params: idParamSchema, body: pillarSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.philosophyPillar.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Philosophy pillar not found" }); return }
      const updated = await prisma.philosophyPillar.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deletePillar: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.philosophyPillar.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Philosophy pillar not found" }); return }
      await prisma.philosophyPillar.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  reorderPillars: [
    validate(reorderSchema),
    async (req: Request, res: Response) => {
      const items = req.body.items as { id: string; order: number }[]
      await Promise.all(items.map((item) => prisma.philosophyPillar.update({ where: { id: item.id }, data: { order: item.order } })))
      res.json({ success: true })
    },
  ],
}
