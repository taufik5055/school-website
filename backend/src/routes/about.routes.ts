import { Router } from "express"
import { aboutController } from "../controllers/about.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()

router.get("/", aboutController.get)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), ...aboutController.update)

// Core Values
router.post("/core-values", authenticate, authorize("ADMIN", "EDITOR"), ...aboutController.createCoreValue)
router.patch("/core-values/:id", authenticate, authorize("ADMIN", "EDITOR"), aboutController.updateCoreValue)
router.delete("/core-values/:id", authenticate, authorize("ADMIN", "EDITOR"), aboutController.deleteCoreValue)
router.patch("/core-values-reorder", authenticate, authorize("ADMIN", "EDITOR"), aboutController.reorderCoreValues)

// Infrastructure
router.post("/infrastructure", authenticate, authorize("ADMIN", "EDITOR"), ...aboutController.createInfrastructure)
router.patch("/infrastructure/:id", authenticate, authorize("ADMIN", "EDITOR"), aboutController.updateInfrastructure)
router.delete("/infrastructure/:id", authenticate, authorize("ADMIN", "EDITOR"), aboutController.deleteInfrastructure)

// Achievements
router.post("/achievements", authenticate, authorize("ADMIN", "EDITOR"), ...aboutController.createAchievement)
router.patch("/achievements/:id", authenticate, authorize("ADMIN", "EDITOR"), aboutController.updateAchievement)
router.delete("/achievements/:id", authenticate, authorize("ADMIN", "EDITOR"), aboutController.deleteAchievement)

export default router