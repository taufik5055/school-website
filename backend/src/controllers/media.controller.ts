import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database"
import { uploadToCloudinary, deleteFromCloudinary } from "../middleware/upload"

export const mediaController = {
  upload: async (req: Request, res: Response) => {
    if (!req.file) { res.status(400).json({ error: "No file provided" }); return }
    const result = await uploadToCloudinary(req.file.buffer)
   const asset = await prisma.mediaAsset.create({
  data: {
    id: randomUUID(),
    url: result.url,
    publicId: result.publicId,
    alt: req.body.alt || "",
    width: result.width,
    height: result.height,
    format: result.format
  }
})
    res.status(201).json({ success: true, data: asset })
  },

  findAll: async (req: Request, res: Response) => {
    const page = parseInt(req.query.page as string) || 1
    const limit = parseInt(req.query.limit as string) || 30
    const [items, total] = await Promise.all([
      prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" }, skip: (page - 1) * limit, take: limit }),
      prisma.mediaAsset.count(),
    ])
    res.json({ success: true, data: { items, total, page, limit } })
  },

  remove: async (req: Request, res: Response) => {
    const asset = await prisma.mediaAsset.findUnique({ where: { id: req.params.id } })
    if (!asset) { res.status(404).json({ error: "Not found" }); return }
    await deleteFromCloudinary(asset.publicId)
    await prisma.mediaAsset.delete({ where: { id: req.params.id } })
    res.json({ success: true })
  },
}