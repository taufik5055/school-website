import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database"
import { z } from "zod"
import { validate } from "../middleware/validate"

const albumSchema = z.object({ title: z.string().min(1), category: z.string().min(1), coverImage: z.string().optional(), order: z.number().optional() })
const imageSchema = z.object({ url: z.string().min(1), alt: z.string().optional(), order: z.number().optional() })

export const galleryController = {
  findAllAlbums: async (_req: Request, res: Response) => {
    const albums = await prisma.galleryAlbum.findMany({ orderBy: { order: "asc" }, include: { _count: { select: { images: true } } } })
    res.json({ success: true, data: albums })
  },

  findAlbumById: async (req: Request, res: Response) => {
    const album = await prisma.galleryAlbum.findUnique({ where: { id: req.params.id }, include: { images: { orderBy: { order: "asc" } } } })
    if (!album) { res.status(404).json({ error: "Not found" }); return }
    res.json({ success: true, data: album })
  },

  createAlbum: [validate(albumSchema), async (req: Request, res: Response) => {
    const album = await prisma.galleryAlbum.create({
      data: {
        id: randomUUID(),
        ...req.body,
        updatedAt: new Date(),
      },
    })
    res.status(201).json({ success: true, data: album })
  }],

  updateAlbum: [validate(albumSchema.partial()), async (req: Request, res: Response) => {
    const album = await prisma.galleryAlbum.update({
      where: { id: req.params.id },
      data: {
        ...req.body,
        updatedAt: new Date(),
      },
    })
    res.json({ success: true, data: album })
  }],

  deleteAlbum: async (req: Request, res: Response) => {
    await prisma.galleryAlbum.delete({ where: { id: req.params.id } })
    res.json({ success: true })
  },

  addImage: [validate(imageSchema), async (req: Request, res: Response) => {
    const image = await prisma.galleryImage.create({
      data: {
        id: randomUUID(),
        ...req.body,
        albumId: req.params.albumId,
      },
    })
    res.status(201).json({ success: true, data: image })
  }],

  removeImage: async (req: Request, res: Response) => {
    await prisma.galleryImage.delete({ where: { id: req.params.imageId } })
    res.json({ success: true })
  },
}