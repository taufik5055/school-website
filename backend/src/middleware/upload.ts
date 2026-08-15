import multer from "multer"
import { cloudinary } from "../config/cloudinary.js"
import { env } from "../config/env.js"
import type { Request, Response, NextFunction } from "express"

const storage = multer.memoryStorage()

const ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]

export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error("Unsupported file type. Allowed formats: JPEG, PNG, WEBP, GIF, SVG."))
    }
  },
})

export const validateImageBuffer = (buffer: Buffer): boolean => {
  if (!buffer || buffer.length < 4) return false

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return true

  // PNG: 89 50 4E 47
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) return true

  // GIF: 47 49 46 ("GIF")
  if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46) return true

  // WEBP: RIFF....WEBP (first 4 bytes RIFF = 52 49 46 46)
  if (buffer[0] === 0x52 && buffer[1] === 0x49 && buffer[2] === 0x46 && buffer[3] === 0x46) return true

  // SVG: Check for '<svg' text signature
  const head = buffer.slice(0, 100).toString("utf8").toLowerCase()
  if (head.includes("<svg")) return true

  return false
}

export const uploadToCloudinary = async (buffer: Buffer, folder?: string): Promise<{ url: string; publicId: string; width: number; height: number; format: string }> => {
  console.log("📤 Starting Cloudinary upload")
  console.log("📦 Buffer size:", buffer.length)
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: folder || env.CLOUDINARY_FOLDER, resource_type: "image" },
      (error, result) => {
        console.log("☁️ Cloudinary response received")
        if (error) {
          console.error("❌ Cloudinary error:", error)
          reject(error)
        } else if (result) {
          console.log("✅ Cloudinary upload successful")

          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            width: result.width,
            height: result.height,
            format: result.format,
          })
        }
      }
    )
    console.log("📡 Sending image to Cloudinary")
    stream.end(buffer)
  })
}

export const deleteFromCloudinary = async (publicId: string): Promise<void> => {
  await cloudinary.uploader.destroy(publicId)
}