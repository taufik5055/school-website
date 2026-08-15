import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database.js"
import { z } from "zod"
import { validate } from "../middleware/validate.js"
import { idParamSchema, reorderSchema, safeUrlSchema } from "../schemas/common.js"

const heroImageItemSchema = z.object({
  id: z.string().optional(),
  url: safeUrlSchema,
  alt: z.string().max(255).optional(),
  order: z.number().int().min(0).optional(),
}).passthrough()

const homeSchema = z.object({
  heroTitle: z.string().min(1).max(255),
  heroSubtitle: z.string().min(1).max(1000),
  heroCtaText: z.string().min(1).max(100),
  heroImage: safeUrlSchema.optional(),
  heroImages: z.array(heroImageItemSchema).max(10).optional(),

  introTitle: z.string().min(1).max(255),
  introText: z.string().min(1).max(5000),

  principalName: z.string().min(1).max(255),
  principalTitle: z.string().min(1).max(255),
  principalMessage: z.string().min(1).max(10000),
  principalImage: safeUrlSchema.optional(),

  statStudents: z.number().int().min(0).max(100000),
  statFaculty: z.number().int().min(0).max(10000),
  statYears: z.number().int().min(0).max(500),
  statPassRate: z.string().max(50),

  ctaTitle: z.string().min(1).max(255),
  ctaSubtitle: z.string().min(1).max(1000),
}).strict()

const whyChooseUsSchema = z.object({
  title: z.string().min(1).max(255),
  text: z.string().min(1).max(2000),
  icon: z.string().min(1).max(100),
  order: z.number().int().min(0).default(0),
}).strict()

const testimonialSchema = z.object({
  name: z.string().min(1).max(255),
  role: z.string().min(1).max(255),
  text: z.string().min(1).max(5000),
  image: safeUrlSchema.default(""),
  order: z.number().int().min(0).default(0),
  rating: z.number().int().min(1).max(5).optional().default(5),
}).strict()

function formatHomeData(home: any) {
  if (!home) return null
  return {
    ...home,
    heroImage: home.heroImage || "",
    heroImages: home.HeroImage && home.HeroImage.length > 0 ? home.HeroImage : (home.heroImage ? [{ id: "1", url: home.heroImage, alt: "Hero Image", order: 0 }] : []),
    whyChooseItems: home.WhyChooseUsItem || home.whyChooseItems || [],
    testimonials: home.Testimonial || home.testimonials || [],
  }
}

const homeIncludes = {
  HeroImage: { orderBy: { order: "asc" as const } },
  WhyChooseUsItem: { orderBy: { order: "asc" as const } },
  Testimonial: { orderBy: { order: "asc" as const } },
}

async function getHomeId(): Promise<string | null> {
  const home = await prisma.homeContent.findFirst({ select: { id: true } })
  return home?.id || null
}

export const homeController = {
  get: async (_req: Request, res: Response) => {
    const home = await prisma.homeContent.findFirst({ include: homeIncludes })

    if (!home) {
      res.status(404).json({ success: false, error: "Home content not found" })
      return
    }

    res.json({ success: true, data: formatHomeData(home) })
  },

  update: [
    validate(homeSchema.partial()),
    async (req: Request, res: Response) => {
      const home = await prisma.homeContent.findFirst()

      if (!home) {
        res.status(404).json({ success: false, error: "Home content not found" })
        return
      }

      const { heroImages, whyChooseItems, testimonials, ...content } = req.body

      if (heroImages && Array.isArray(heroImages)) {
        await prisma.heroImage.deleteMany({ where: { homeId: home.id } })
        if (heroImages.length > 0) {
          await prisma.heroImage.createMany({
            data: heroImages.slice(0, 3).map((item: any, idx: number) => ({
              id: item.id || randomUUID(),
              url: typeof item === "string" ? item : item.url,
              alt: typeof item === "string" ? "" : (item.alt || ""),
              order: idx,
              homeId: home.id,
            })),
          })
        }
      }

      const updated = await prisma.homeContent.update({
        where: { id: home.id },
        data: content,
        include: homeIncludes,
      })

      res.json({ success: true, data: formatHomeData(updated) })
    },
  ],

  // --- WhyChooseUs CRUD ---
  createWhyChooseUs: [
    validate(whyChooseUsSchema),
    async (req: Request, res: Response) => {
      const homeId = await getHomeId()
      if (!homeId) { res.status(404).json({ success: false, error: "Home content not found" }); return }

      const item = await prisma.whyChooseUsItem.create({
        data: { id: randomUUID(), ...req.body, homeId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateWhyChooseUs: [
    validate({ params: idParamSchema, body: whyChooseUsSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.whyChooseUsItem.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Item not found" }); return }

      const updated = await prisma.whyChooseUsItem.update({
        where: { id },
        data: req.body,
      })
      res.json({ success: true, data: updated })
    },
  ],

  deleteWhyChooseUs: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.whyChooseUsItem.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Item not found" }); return }

      await prisma.whyChooseUsItem.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  reorderWhyChooseUs: [
    validate(reorderSchema),
    async (req: Request, res: Response) => {
      const items = req.body.items as { id: string; order: number }[]

      await Promise.all(items.map((item) =>
        prisma.whyChooseUsItem.update({ where: { id: item.id }, data: { order: item.order } })
      ))
      res.json({ success: true })
    },
  ],

  // --- Testimonials CRUD ---
  createTestimonial: [
    validate(testimonialSchema),
    async (req: Request, res: Response) => {
      const homeId = await getHomeId()
      if (!homeId) { res.status(404).json({ success: false, error: "Home content not found" }); return }

      const item = await prisma.testimonial.create({
        data: { id: randomUUID(), ...req.body, homeId },
      })
      res.status(201).json({ success: true, data: item })
    },
  ],

  updateTestimonial: [
    validate({ params: idParamSchema, body: testimonialSchema.partial() }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.testimonial.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Testimonial not found" }); return }

      const updated = await prisma.testimonial.update({
        where: { id },
        data: req.body,
      })
      res.json({ success: true, data: updated })
    },
  ],

  deleteTestimonial: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const { id } = req.params
      const item = await prisma.testimonial.findUnique({ where: { id } })
      if (!item) { res.status(404).json({ success: false, error: "Testimonial not found" }); return }

      await prisma.testimonial.delete({ where: { id } })
      res.json({ success: true, data: { id } })
    },
  ],

  reorderTestimonials: [
    validate(reorderSchema),
    async (req: Request, res: Response) => {
      const items = req.body.items as { id: string; order: number }[]

      await Promise.all(items.map((item) =>
        prisma.testimonial.update({ where: { id: item.id }, data: { order: item.order } })
      ))
      res.json({ success: true })
    },
  ],
}