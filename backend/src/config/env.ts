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

  // Rate Limiting Configuration
  RATE_LIMIT_AUTH_WINDOW_MS: Number(process.env.RATE_LIMIT_AUTH_WINDOW_MS) || 15 * 60 * 1000,
  RATE_LIMIT_AUTH_IP_MAX: Number(process.env.RATE_LIMIT_AUTH_IP_MAX) || 10,
  RATE_LIMIT_AUTH_ACCOUNT_MAX: Number(process.env.RATE_LIMIT_AUTH_ACCOUNT_MAX) || 5,
  RATE_LIMIT_AUTH_BACKOFF_BASE_MS: Number(process.env.RATE_LIMIT_AUTH_BACKOFF_BASE_MS) || 1000,
  RATE_LIMIT_AUTH_BACKOFF_MAX_MS: Number(process.env.RATE_LIMIT_AUTH_BACKOFF_MAX_MS) || 60000,

  RATE_LIMIT_PUBLIC_WINDOW_MS: Number(process.env.RATE_LIMIT_PUBLIC_WINDOW_MS) || 15 * 60 * 1000,
  RATE_LIMIT_PUBLIC_MAX: Number(process.env.RATE_LIMIT_PUBLIC_MAX) || 300,

  RATE_LIMIT_INQUIRY_WINDOW_MS: Number(process.env.RATE_LIMIT_INQUIRY_WINDOW_MS) || 60 * 60 * 1000,
  RATE_LIMIT_INQUIRY_MAX: Number(process.env.RATE_LIMIT_INQUIRY_MAX) || 5,

  RATE_LIMIT_AUTHENTICATED_WINDOW_MS: Number(process.env.RATE_LIMIT_AUTHENTICATED_WINDOW_MS) || 15 * 60 * 1000,
  RATE_LIMIT_AUTHENTICATED_MAX: Number(process.env.RATE_LIMIT_AUTHENTICATED_MAX) || 1000,

  TRUST_PROXY: process.env.TRUST_PROXY || "1",
} as const