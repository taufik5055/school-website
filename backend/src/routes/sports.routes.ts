import { Router } from "express"
import { sportsController } from "../controllers/sports.controller.js"
import { authenticate, authorize } from "../middleware/auth.js"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()

// Public route
router.get("/", publicLimiter, sportsController.getPublic)

// Admin/Editor routes
router.get("/admin", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, sportsController.getAdmin)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...sportsController.update)

// Disciplines CRUD
router.post("/disciplines", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...sportsController.createDiscipline)
router.patch("/disciplines/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, sportsController.updateDiscipline)
router.delete("/disciplines/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, sportsController.deleteDiscipline)
router.patch("/disciplines-reorder", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, sportsController.reorderDisciplines)

// Achievements CRUD
router.post("/achievements", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...sportsController.createAchievement)
router.patch("/achievements/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, sportsController.updateAchievement)
router.delete("/achievements/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, sportsController.deleteAchievement)
router.patch("/achievements-reorder", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, sportsController.reorderAchievements)

// Philosophy Pillars CRUD
router.post("/pillars", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...sportsController.createPillar)
router.patch("/pillars/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, sportsController.updatePillar)
router.delete("/pillars/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, sportsController.deletePillar)
router.patch("/pillars-reorder", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, sportsController.reorderPillars)

export default router

