import { Router } from "express"
import { experienceController } from "../controllers/experience.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()

// Public route
router.get("/", experienceController.getPublic)

// Admin/Editor routes
router.get("/admin", authenticate, authorize("ADMIN", "EDITOR"), experienceController.getAdmin)

// Stage CRUD
router.post("/stages", authenticate, authorize("ADMIN", "EDITOR"), experienceController.createStage)
router.patch("/stages/:id", authenticate, authorize("ADMIN", "EDITOR"), experienceController.updateStage)
router.delete("/stages/:id", authenticate, authorize("ADMIN", "EDITOR"), experienceController.deleteStage)

// Interest CRUD
router.post("/interests", authenticate, authorize("ADMIN", "EDITOR"), experienceController.createInterest)
router.patch("/interests/:id", authenticate, authorize("ADMIN", "EDITOR"), experienceController.updateInterest)
router.delete("/interests/:id", authenticate, authorize("ADMIN", "EDITOR"), experienceController.deleteInterest)

export default router
