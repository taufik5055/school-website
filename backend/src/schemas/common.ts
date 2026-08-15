import { z } from "zod"

export const idParamSchema = z.object({
  id: z.string().uuid("Invalid UUID format"),
}).strict()

export const albumIdSchema = z.string()
  .min(1, "Album ID is required")
  .max(100, "Album ID is too long")
  .regex(/^[a-zA-Z0-9_-]+$/, "Invalid album ID format")

export const albumIdParamSchema = z.object({
  albumId: albumIdSchema,
}).strict()

export const albumRouteIdParamSchema = z.object({
  id: albumIdSchema,
}).strict()

export const imageIdParamSchema = z.object({
  albumId: albumIdSchema.optional(),
  imageId: z.string().uuid("Invalid image UUID format"),
}).strict()

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1, "Page must be at least 1").default(1),
  limit: z.coerce.number().int().min(1, "Limit must be at least 1").max(100, "Limit cannot exceed 100").default(20),
}).passthrough()

export const noticesQuerySchema = paginationQuerySchema.extend({
  category: z.enum(["GENERAL", "ACADEMIC", "ADMISSION", "EVENT", "URGENT"]).optional(),
}).passthrough()

export const inquiriesQuerySchema = paginationQuerySchema.extend({
  status: z.enum(["NEW", "CONTACTED", "CLOSED"]).optional(),
}).passthrough()

export const safeUrlSchema = z.string()
  .max(2048, "URL exceeds maximum length of 2048 characters")
  .refine(
    (val) => {
      if (!val) return true
      try {
        const parsed = new URL(val)
        return parsed.protocol === "https:" || parsed.protocol === "http:"
      } catch {
        return val.startsWith("/") || val.startsWith("data:image/")
      }
    },
    "URL must use http, https, or valid relative path"
  )

export const reorderSchema = z.object({
  items: z.array(
    z.object({
      id: z.string().uuid("Item ID must be a valid UUID"),
      order: z.number().int().min(0, "Order must be non-negative"),
    }).strict()
  ).min(1, "At least one item is required").max(100, "Cannot reorder more than 100 items at once"),
}).strict()
