import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database"
import { z } from "zod"
import { validate } from "../middleware/validate"

const settingsSchema = z.object({
  schoolName: z.string().min(1),
  tagline: z.string().min(1),
  logo: z.string().optional(),
  phone: z.string().min(1),
  email: z.string().email().optional().or(z.literal("")),
  address: z.string().min(1),
  googleMapsUrl: z.string().optional(),
  facebookUrl: z.string().optional(),
  instagramUrl: z.string().optional(),
  twitterUrl: z.string().optional(),
  youtubeUrl: z.string().optional(),
  linkedinUrl: z.string().optional(),
})

async function getOrCreateSettings() {
  let settings = await prisma.websiteSettings.findFirst()
  if (!settings) {
    settings = await prisma.websiteSettings.create({
      data: {
        id: randomUUID(),
        schoolName: "Greenwood International Academy",
        tagline: "Empowering Minds, Shaping Futures",
        logo: "/logo.png",
        phone: "+1 (555) 123-4567",
        email: "info@springfield.edu",
        address: "742 Evergreen Terrace, Springfield",
        googleMapsUrl: "https://maps.google.com",
        updatedAt: new Date(),
      },
    })
  }
  return settings
}

export const settingsController = {
  get: async (_req: Request, res: Response) => {
    const settings = await getOrCreateSettings()
    res.json({
      success: true,
      data: settings,
    })
  },

  update: [
    validate(settingsSchema.partial()),
    async (req: Request, res: Response) => {
      const settings = await getOrCreateSettings()

      const updated = await prisma.websiteSettings.update({
        where: {
          id: settings.id,
        },
        data: {
          ...req.body,
          updatedAt: new Date(),
        },
      })

      res.json({
        success: true,
        data: updated,
      })
    },
  ],
}