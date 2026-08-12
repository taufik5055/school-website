import multer from "multer"
import { cloudinary } from "../config/cloudinary"
import { env } from "../config/env"
import type { Request, Response, NextFunction } from "express"

const storage = multer.memoryStorage()
export const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } })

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
        }
       else if (result) {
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