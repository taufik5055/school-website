import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database.js"
import { z } from "zod"
import { validate } from "../middleware/validate.js"
import { idParamSchema, reorderSchema, safeUrlSchema } from "../schemas/common.js"

// --- Zod Schemas ---

const facilitiesPageSchema = z.object({
  pageTitle: z.string().max(255).optional(),
  heroEyebrow: z.string().max(255).optional(),
  heroHeading: z.string().max(255).optional(),
  heroDescription: z.string().max(5000).optional(),
  heroImage: safeUrlSchema.optional(),
  heroImageAlt: z.string().max(255).optional(),
  isPublished: z.boolean().optional(),
  overviewTitle: z.string().max(255).optional(),
  overviewHeading: z.string().max(255).optional(),
  overviewDescription: z.string().max(5000).optional(),
  sustainabilityTitle: z.string().max(255).optional(),
  sustainabilityDescription: z.string().max(5000).optional(),
  ctaHeading: z.string().max(255).optional(),
  ctaDescription: z.string().max(5000).optional(),
  ctaButtonLabel: z.string().max(100).optional(),
  ctaDestination: safeUrlSchema.optional(),
  ctaEnabled: z.boolean().optional(),
  seoTitle: z.string().max(255).optional(),
  seoDescription: z.string().max(1000).optional(),
  seoOgImage: safeUrlSchema.optional(),
}).strict()

const facilityItemSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  description: z.string().max(5000).default(""),
  image: safeUrlSchema.default(""),
  icon: z.string().max(100).default("Building2"),
  category: z.string().max(100).default(""),
  order: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
}).strict()

const environmentHighlightSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  description: z.string().max(5000).default(""),
  icon: z.string().max(100).default("CheckCircle2"),
  order: z.number().int().min(0).default(0),
  isVisible: z.boolean().default(true),
}).strict()

// --- Includes & Formatting ---

const facilitiesIncludes = {
  FacilityItem: { orderBy: { order: "asc" as const } },
  EnvironmentHighlight: { orderBy: { order: "asc" as const } },
}

function formatFacilitiesData(data: any) {
  if (!data) return null
  return {
    ...data,
    facilityItems: data.FacilityItem || [],
    environmentHighlights: data.EnvironmentHighlight || [],
  }
}

// --- Auto-Seed ---

const DEFAULT_FACILITIES_CONTENT = {
  pageTitle: "Campus & Facilities",
  heroEyebrow: "Infrastructure Excellence",
  heroHeading: "Campus & Facilities",
  heroDescription: "World-class infrastructure designed to foster intellectual growth, creativity, safety, and physical well-being.",
  heroImage: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1600",
  heroImageAlt: "Modern school campus aerial view",
  isPublished: true,
  overviewTitle: "Infrastructure Excellence",
  overviewHeading: "Designed for Inspiring Learning",
  overviewDescription: "Our campus spans modern architectural spaces, sustainable green quadrangles, cutting-edge laboratories, and secure facilities built to nurture future leaders.",
  sustainabilityTitle: "Sustainability & Environment",
  sustainabilityDescription: "Our commitment to environmental stewardship integrates solar energy, rainwater harvesting, zero-waste recycling, and green campus design into every aspect of school life.",
  ctaHeading: "Experience Our Campus In Person",
  ctaDescription: "Book an exclusive guided tour to explore our smart classrooms, laboratories, athletic fields, and art studios.",
  ctaButtonLabel: "Book Campus Visit",
  ctaDestination: "/admissions",
  ctaEnabled: true,
  seoTitle: "Campus & Facilities | School Website Framework",
  seoDescription: "Explore our modern campus infrastructure, smart classrooms, STEM laboratories, digital library, athletic arenas, and campus safety systems.",
  seoOgImage: "",
}

const DEFAULT_FACILITY_ITEMS = [
  { title: "Smart Classrooms", description: "Interactive digital displays, ergonomic seating, climate control, and high-speed fiber internet for immersive learning.", icon: "Building2", category: "Academic Space", order: 0, isActive: true },
  { title: "STEM & Robotics Labs", description: "State-of-the-art Physics, Chemistry, Biology, Robotics, and 3D-printing innovation labs.", icon: "Cpu", category: "Innovation Hub", order: 1, isActive: true },
  { title: "Digital Library & Learning Center", description: "Over 15,000 physical volumes, digital journal access, quiet study pods, and multimedia research zones.", icon: "BookOpen", category: "Research", order: 2, isActive: true },
  { title: "Athletic Complexes", description: "Synthetic running track, football stadium, maple-wood basketball arena, and indoor swimming pool.", icon: "Activity", category: "Sports & Fitness", order: 3, isActive: true },
  { title: "Performing Arts & Fine Arts Studio", description: "Acoustically tuned 500-seat auditorium, dance studios, choir rooms, and fine arts exhibition spaces.", icon: "Sparkles", category: "Arts & Culture", order: 4, isActive: true },
  { title: "24/7 Campus Security & Health", description: "Comprehensive CCTV coverage, biometric entry gates, qualified medical staff, and emergency infirmary.", icon: "ShieldCheck", category: "Safety & Care", order: 5, isActive: true },
]

const DEFAULT_ENVIRONMENT_HIGHLIGHTS = [
  { title: "Eco-Friendly Green Campus", description: "Solar panel energy systems, rainwater harvesting, zero-waste recycling, and lush green garden quadrangles.", icon: "CheckCircle2", order: 0, isVisible: true },
  { title: "Clean Air Filtration", description: "HEPA air filtration across all enclosed classrooms and common halls for optimal health and student focus.", icon: "CheckCircle2", order: 1, isVisible: true },
  { title: "Secure Transport Fleet", description: "GPS-tracked air-conditioned school buses with trained drivers, attendants, and real-time parent tracking app.", icon: "CheckCircle2", order: 2, isVisible: true },
  { title: "Nutritional Dining Hall", description: "Hygienically prepared, dietitian-planned balanced meals served in a spacious, modern cafeteria environment.", icon: "CheckCircle2", order: 3, isVisible: true },
]

async function ensureFacilitiesSeedData() {
  const count = await prisma.facilitiesContent.count()
  if (count > 0) return

  const facilitiesId = randomUUID()

  await prisma.facilitiesContent.create({
    data: {
      id: facilitiesId,
      ...DEFAULT_FACILITIES_CONTENT,
      updatedAt: new Date(),
    },
  })

  for (const item of DEFAULT_FACILITY_ITEMS) {
    await prisma.facilityItem.create({
      data: { id: randomUUID(), ...item, facilitiesId },
    })
  }

  for (const highlight of DEFAULT_ENVIRONMENT_HIGHLIGHTS) {
    await prisma.environmentHighlight.create({
      data: { id: randomUUID(), ...highlight, facilitiesId },
    })
  }
}

async function getFacilitiesId(): Promise<string | null> {
  const facilities = await prisma.facilitiesContent.findFirst({ select: { id: true } })
  return facilities?.id || null
}

// --- Controller ---

export const facilitiesController = {
  getPublic: async (_req: Request, res: Response) => {
    await ensureFacilitiesSeedData()
    const facilities = await prisma.facilitiesContent.findFirst({
      where: { isPublished: true },
      include: {
        FacilityItem: { where: { isActive: true }, orderBy: { order: "asc" } },
        EnvironmentHighlight: { where: { isVisible: true }, orderBy: { order: "asc" } },
      },
    })
    if (!facilities) { res.status(404).json({ success: false, error: "Facilities content not found" }); return }
    res.json({ success: true, data: formatFacilitiesData(facilities) })
  },

  getAdmin: async (_req: Request, res: Response) => {
    await ensureFacilitiesSeedData()
    const facilities = await prisma.facilitiesContent.findFirst({ include: facilitiesIncludes })
    if (!facilities) { res.status(404).json({ success: false, error: "Facilities content not found" }); return }
    res.json({ success: true, data: formatFacilitiesData(facilities) })
  },

  update: [
    validate(facilitiesPageSchema.partial()),
    async (req: Request, res: Response) => {
      const facilities = await prisma.facilitiesContent.findFirst()
      if (!facilities) { res.status(404).json({ success: false, error: "Facilities content not found" }); return }

      const { facilityItems, environmentHighlights, ...content } = req.body

      const updated = await prisma.facilitiesContent.update({
        where: { id: facilities.id },
        data: { ...content, updatedAt: new Date() },
        include: facilitiesIncludes,
      })
      res.json({ success: true, data: formatFacilitiesData(updated) })
    },
  ],

  // --- Facility Items CRUD ---
  createFacilityItem: [
    validate(facilityItemSchema),
    async (req: Request, res: Response) => {
      const facilitiesId = await getFacilitiesId()
      if (!facilitiesId) { res.status(404).json({ success: false, error: "Facilities content not found" }); return }
      const item = await prisma.facilityItem.create({ data: { id: randomUUID(), ...req.body, facilitiesId } })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateFacilityItem: [
    validate({ params: idParamSchema, body: facilityItemSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.facilityItem.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Facility item not found" }); return }
      const updated = await prisma.facilityItem.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteFacilityItem: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.facilityItem.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Facility item not found" }); return }
      await prisma.facilityItem.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  reorderFacilityItems: [
    validate(reorderSchema),
    async (req: Request, res: Response) => {
      const items = req.body.items as { id: string; order: number }[]
      await Promise.all(items.map((item) => prisma.facilityItem.update({ where: { id: item.id }, data: { order: item.order } })))
      res.json({ success: true })
    },
  ],

  // --- Environment Highlights CRUD ---
  createEnvironmentHighlight: [
    validate(environmentHighlightSchema),
    async (req: Request, res: Response) => {
      const facilitiesId = await getFacilitiesId()
      if (!facilitiesId) { res.status(404).json({ success: false, error: "Facilities content not found" }); return }
      const item = await prisma.environmentHighlight.create({ data: { id: randomUUID(), ...req.body, facilitiesId } })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateEnvironmentHighlight: [
    validate({ params: idParamSchema, body: environmentHighlightSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.environmentHighlight.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Environment highlight not found" }); return }
      const updated = await prisma.environmentHighlight.update({ where: { id }, data: req.body })
      res.json({ success: true, data: updated })
    },
  ],

  deleteEnvironmentHighlight: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.environmentHighlight.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Environment highlight not found" }); return }
      await prisma.environmentHighlight.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  reorderEnvironmentHighlights: [
    validate(reorderSchema),
    async (req: Request, res: Response) => {
      const items = req.body.items as { id: string; order: number }[]
      await Promise.all(items.map((item) => prisma.environmentHighlight.update({ where: { id: item.id }, data: { order: item.order } })))
      res.json({ success: true })
    },
  ],
}
