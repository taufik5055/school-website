import { Router } from "express"
import { experienceController } from "../controllers/experience.controller"
import { authenticate, authorize } from "../middleware/auth"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter"

const router = Router()

// Public route
router.get("/", publicLimiter, experienceController.getPublic)

// Admin/Editor routes
router.get("/admin", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, experienceController.getAdmin)

// Stage CRUD
router.post("/stages", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, experienceController.createStage)
router.patch("/stages/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, experienceController.updateStage)
router.delete("/stages/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, experienceController.deleteStage)

// Interest CRUD
router.post("/interests", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, experienceController.createInterest)
router.patch("/interests/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, experienceController.updateInterest)
router.delete("/interests/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, experienceController.deleteInterest)

export default router

