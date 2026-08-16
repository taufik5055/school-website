import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database.js"
import { z } from "zod"
import { validate } from "../middleware/validate.js"
import { safeUrlSchema } from "../schemas/common.js"

const settingsSchema = z.object({
  schoolName: z.string().min(1, "School name is required").max(255, "School name is too long"),
  tagline: z.string().min(1, "Tagline is required").max(500, "Tagline is too long"),
  logo: safeUrlSchema.optional(),
  phone: z.string().min(1, "Phone is required").max(50, "Phone is too long"),
  email: z.string().email("Invalid email address").max(255).optional().or(z.literal("")),
  address: z.string().min(1, "Address is required").max(1000, "Address is too long"),
  googleMapsUrl: safeUrlSchema.optional(),
  facebookUrl: safeUrlSchema.optional(),
  instagramUrl: safeUrlSchema.optional(),
  twitterUrl: safeUrlSchema.optional(),
  youtubeUrl: safeUrlSchema.optional(),
  linkedinUrl: safeUrlSchema.optional(),
}).strict()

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