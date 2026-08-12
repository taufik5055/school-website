import dotenv from "dotenv"

dotenv.config()

function required(name: string): string {
  const value = process.env[name]

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }

  return value
}

export const env = {
  PORT: Number(process.env.PORT) || 5000,

  DATABASE_URL: required("DATABASE_URL"),

  JWT_SECRET: required("JWT_SECRET"),
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",

  CLOUDINARY_CLOUD_NAME: required("CLOUDINARY_CLOUD_NAME"),
  CLOUDINARY_API_KEY: required("CLOUDINARY_API_KEY"),
  CLOUDINARY_API_SECRET: required("CLOUDINARY_API_SECRET"),

  CLOUDINARY_FOLDER:
    process.env.CLOUDINARY_FOLDER || "school-website",

  FRONTEND_URL:
    process.env.FRONTEND_URL || "http://localhost:3000",
} as const