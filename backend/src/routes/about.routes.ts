import { Router } from "express"
import { aboutController } from "../controllers/about.controller.js"
import { authenticate, authorize } from "../middleware/auth.js"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()

router.get("/", publicLimiter, aboutController.get)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...aboutController.update)

// Core Values
router.post("/core-values", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...aboutController.createCoreValue)
router.patch("/core-values/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, aboutController.updateCoreValue)
router.delete("/core-values/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, aboutController.deleteCoreValue)
router.patch("/core-values-reorder", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, aboutController.reorderCoreValues)

// Infrastructure
router.post("/infrastructure", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...aboutController.createInfrastructure)
router.patch("/infrastructure/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, aboutController.updateInfrastructure)
router.delete("/infrastructure/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, aboutController.deleteInfrastructure)

// Achievements
router.post("/achievements", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...aboutController.createAchievement)
router.patch("/achievements/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, aboutController.updateAchievement)
router.delete("/achievements/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, aboutController.deleteAchievement)

export default router