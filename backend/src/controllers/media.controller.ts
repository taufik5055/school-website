import { randomUUID } from "crypto"
import type { Request, Response } from "express"
import { prisma } from "../config/database.js"
import { uploadToCloudinary, deleteFromCloudinary, validateImageBuffer } from "../middleware/upload.js"
import { validate } from "../middleware/validate.js"
import { idParamSchema, paginationQuerySchema } from "../schemas/common.js"
import { z } from "zod"

const mediaBodySchema = z.object({
  alt: z.string().max(255, "Alt text is too long").optional().default(""),
}).passthrough()

export const mediaController = {
  upload: [
    validate(mediaBodySchema),
    async (req: Request, res: Response) => {
      if (!req.file) {
        res.status(400).json({ success: false, error: "No file provided" })
        return
      }

      if (!validateImageBuffer(req.file.buffer)) {
        res.status(400).json({ success: false, error: "Invalid image file format or corrupted buffer signature." })
        return
      }

      const result = await uploadToCloudinary(req.file.buffer)
      const asset = await prisma.mediaAsset.create({
        data: {
          id: randomUUID(),
          url: result.url,
          publicId: result.publicId,
          alt: req.body.alt || "",
          width: result.width,
          height: result.height,
          format: result.format,
        },
      })
      res.status(201).json({ success: true, data: asset })
    },
  ],

  findAll: [
    validate({ query: paginationQuerySchema }),
    async (req: Request, res: Response) => {
      const page = Number(req.query.page) || 1
      const limit = Number(req.query.limit) || 30
      const [items, total] = await Promise.all([
        prisma.mediaAsset.findMany({ orderBy: { createdAt: "desc" }, skip: (page - 1) * limit, take: limit }),
        prisma.mediaAsset.count(),
      ])
      res.json({ success: true, data: { items, total, page, limit } })
    },
  ],

  remove: [
    validate({ params: idParamSchema }),
    async (req: Request, res: Response) => {
      const asset = await prisma.mediaAsset.findUnique({ where: { id: req.params.id } })
      if (!asset) {
        res.status(404).json({ success: false, error: "Not found" })
        return
      }
      await deleteFromCloudinary(asset.publicId)
      await prisma.mediaAsset.delete({ where: { id: req.params.id } })
      res.json({ success: true })
    },
  ],
}