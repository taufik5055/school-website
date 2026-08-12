import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database"
import { z } from "zod"
import { validate } from "../middleware/validate"

const homeSchema = z.object({
  heroTitle: z.string().min(1),
  heroSubtitle: z.string().min(1),
  heroCtaText: z.string().min(1),
  heroImage: z.string().optional(),
  heroImages: z.array(z.any()).optional(),

  introTitle: z.string().min(1),
  introText: z.string().min(1),

  principalName: z.string().min(1),
  principalTitle: z.string().min(1),
  principalMessage: z.string().min(1),
  principalImage: z.string().optional(),

  statStudents: z.number(),
  statFaculty: z.number(),
  statYears: z.number(),
  statPassRate: z.string(),

  ctaTitle: z.string().min(1),
  ctaSubtitle: z.string().min(1),
})

const whyChooseUsSchema = z.object({
  title: z.string().min(1),
  text: z.string().min(1),
  icon: z.string().min(1),
  order: z.number().default(0),
})

const testimonialSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  text: z.string().min(1),
  image: z.string().default(""),
  order: z.number().default(0),
  rating: z.number().min(1).max(5).default(5),
})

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

  updateWhyChooseUs: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.whyChooseUsItem.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Item not found" }); return }

    const updated = await prisma.whyChooseUsItem.update({
      where: { id },
      data: req.body,
    })
    res.json({ success: true, data: updated })
  },

  deleteWhyChooseUs: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.whyChooseUsItem.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Item not found" }); return }

    await prisma.whyChooseUsItem.delete({ where: { id } })
    res.json({ success: true, data: { id } })
  },

  reorderWhyChooseUs: async (req: Request, res: Response) => {
    const { items } = req.body as { items: { id: string; order: number }[] }
    if (!items || !Array.isArray(items)) { res.status(400).json({ success: false, error: "items array required" }); return }

    await Promise.all(items.map((item) =>
      prisma.whyChooseUsItem.update({ where: { id: item.id }, data: { order: item.order } })
    ))
    res.json({ success: true })
  },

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

  updateTestimonial: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.testimonial.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Testimonial not found" }); return }

    const updated = await prisma.testimonial.update({
      where: { id },
      data: req.body,
    })
    res.json({ success: true, data: updated })
  },

  deleteTestimonial: async (req: Request, res: Response) => {
    const { id } = req.params
    const item = await prisma.testimonial.findUnique({ where: { id } })
    if (!item) { res.status(404).json({ success: false, error: "Testimonial not found" }); return }

    await prisma.testimonial.delete({ where: { id } })
    res.json({ success: true, data: { id } })
  },

  reorderTestimonials: async (req: Request, res: Response) => {
    const { items } = req.body as { items: { id: string; order: number }[] }
    if (!items || !Array.isArray(items)) { res.status(400).json({ success: false, error: "items array required" }); return }

    await Promise.all(items.map((item) =>
      prisma.testimonial.update({ where: { id: item.id }, data: { order: item.order } })
    ))
    res.json({ success: true })
  },
}