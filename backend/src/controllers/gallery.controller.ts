import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database.js"
import { z } from "zod"
import { validate } from "../middleware/validate.js"
import { albumRouteIdParamSchema, albumIdParamSchema, imageIdParamSchema, safeUrlSchema } from "../schemas/common.js"

const albumSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  category: z.string().min(1, "Category is required").max(100, "Category is too long"),
  coverImage: safeUrlSchema.optional().default(""),
  order: z.number().int().min(0).optional().default(0),
}).strict()

const imageSchema = z.object({
  url: safeUrlSchema,
  alt: z.string().max(255, "Alt text is too long").optional().default(""),
  order: z.number().int().min(0).optional().default(0),
}).strict()

export const galleryController = {
  findAllAlbums: async (_req: Request, res: Response) => {
    const albums = await prisma.galleryAlbum.findMany({ orderBy: { order: "asc" }, include: { _count: { select: { images: true } } } })
    res.json({ success: true, data: albums })
  },

  findAlbumById: [
    validate({ params: albumRouteIdParamSchema }),
    async (req: Request, res: Response) => {
      const album = await prisma.galleryAlbum.findUnique({ where: { id: req.params.id }, include: { images: { orderBy: { order: "asc" } } } })
      if (!album) { res.status(404).json({ error: "Not found" }); return }
      res.json({ success: true, data: album })
    },
  ],

  createAlbum: [
    validate(albumSchema),
    async (req: Request, res: Response) => {
      const album = await prisma.galleryAlbum.create({
        data: {
          id: randomUUID(),
          ...req.body,
          updatedAt: new Date(),
        },
      })
      res.status(201).json({ success: true, data: album })
    },
  ],

  updateAlbum: [
    validate({ params: albumRouteIdParamSchema, body: albumSchema.partial() }),
    async (req: Request, res: Response) => {
      const album = await prisma.galleryAlbum.update({
        where: { id: req.params.id },
        data: {
          ...req.body,
          updatedAt: new Date(),
        },
      })
      res.json({ success: true, data: album })
    },
  ],

  deleteAlbum: [
    validate({ params: albumRouteIdParamSchema }),
    async (req: Request, res: Response) => {
      await prisma.galleryAlbum.delete({ where: { id: req.params.id } })
      res.json({ success: true })
    },
  ],

  addImage: [
    validate({ params: albumIdParamSchema, body: imageSchema }),
    async (req: Request, res: Response) => {
      const image = await prisma.galleryImage.create({
        data: {
          id: randomUUID(),
          ...req.body,
          albumId: req.params.albumId,
        },
      })
      res.status(201).json({ success: true, data: image })
    },
  ],

  removeImage: [
    validate({ params: imageIdParamSchema }),
    async (req: Request, res: Response) => {
      await prisma.galleryImage.delete({ where: { id: req.params.imageId } })
      res.json({ success: true })
    },
  ],
}