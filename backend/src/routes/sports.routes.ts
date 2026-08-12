import { Router } from "express"
import { sportsController } from "../controllers/sports.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()

// Public route
router.get("/", sportsController.getPublic)

// Admin/Editor routes
router.get("/admin", authenticate, authorize("ADMIN", "EDITOR"), sportsController.getAdmin)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), ...sportsController.update)

// Disciplines CRUD
router.post("/disciplines", authenticate, authorize("ADMIN", "EDITOR"), ...sportsController.createDiscipline)
router.patch("/disciplines/:id", authenticate, authorize("ADMIN", "EDITOR"), sportsController.updateDiscipline)
router.delete("/disciplines/:id", authenticate, authorize("ADMIN", "EDITOR"), sportsController.deleteDiscipline)
router.patch("/disciplines-reorder", authenticate, authorize("ADMIN", "EDITOR"), sportsController.reorderDisciplines)

// Achievements CRUD
router.post("/achievements", authenticate, authorize("ADMIN", "EDITOR"), ...sportsController.createAchievement)
router.patch("/achievements/:id", authenticate, authorize("ADMIN", "EDITOR"), sportsController.updateAchievement)
router.delete("/achievements/:id", authenticate, authorize("ADMIN", "EDITOR"), sportsController.deleteAchievement)
router.patch("/achievements-reorder", authenticate, authorize("ADMIN", "EDITOR"), sportsController.reorderAchievements)

// Philosophy Pillars CRUD
router.post("/pillars", authenticate, authorize("ADMIN", "EDITOR"), ...sportsController.createPillar)
router.patch("/pillars/:id", authenticate, authorize("ADMIN", "EDITOR"), sportsController.updatePillar)
router.delete("/pillars/:id", authenticate, authorize("ADMIN", "EDITOR"), sportsController.deletePillar)
router.patch("/pillars-reorder", authenticate, authorize("ADMIN", "EDITOR"), sportsController.reorderPillars)

export default router
