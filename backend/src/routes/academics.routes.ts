import { Router } from "express"
import { academicsController } from "../controllers/academics.controller.js"
import { authenticate, authorize } from "../middleware/auth.js"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()

router.get("/", publicLimiter, academicsController.get)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...academicsController.update)

// Programmes
router.post("/programmes", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...academicsController.createProgramme)
router.patch("/programmes/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, academicsController.updateProgramme)
router.delete("/programmes/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, academicsController.deleteProgramme)
router.patch("/programmes-reorder", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, academicsController.reorderProgrammes)

// Departments
router.post("/departments", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...academicsController.createDepartment)
router.patch("/departments/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, academicsController.updateDepartment)
router.delete("/departments/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, academicsController.deleteDepartment)

// Facilities
router.post("/facilities", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...academicsController.createFacility)
router.patch("/facilities/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, academicsController.updateFacility)
router.delete("/facilities/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, academicsController.deleteFacility)

// Curriculum Highlights
router.post("/curriculum-highlights", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...academicsController.createCurriculumHighlight)
router.patch("/curriculum-highlights/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, academicsController.updateCurriculumHighlight)
router.delete("/curriculum-highlights/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, academicsController.deleteCurriculumHighlight)

export default router