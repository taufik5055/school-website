import { Router } from "express"
import { academicsController } from "../controllers/academics.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()

router.get("/", academicsController.get)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), ...academicsController.update)

// Programmes
router.post("/programmes", authenticate, authorize("ADMIN", "EDITOR"), ...academicsController.createProgramme)
router.patch("/programmes/:id", authenticate, authorize("ADMIN", "EDITOR"), academicsController.updateProgramme)
router.delete("/programmes/:id", authenticate, authorize("ADMIN", "EDITOR"), academicsController.deleteProgramme)
router.patch("/programmes-reorder", authenticate, authorize("ADMIN", "EDITOR"), academicsController.reorderProgrammes)

// Departments
router.post("/departments", authenticate, authorize("ADMIN", "EDITOR"), ...academicsController.createDepartment)
router.patch("/departments/:id", authenticate, authorize("ADMIN", "EDITOR"), academicsController.updateDepartment)
router.delete("/departments/:id", authenticate, authorize("ADMIN", "EDITOR"), academicsController.deleteDepartment)

// Facilities
router.post("/facilities", authenticate, authorize("ADMIN", "EDITOR"), ...academicsController.createFacility)
router.patch("/facilities/:id", authenticate, authorize("ADMIN", "EDITOR"), academicsController.updateFacility)
router.delete("/facilities/:id", authenticate, authorize("ADMIN", "EDITOR"), academicsController.deleteFacility)

// Curriculum Highlights
router.post("/curriculum-highlights", authenticate, authorize("ADMIN", "EDITOR"), ...academicsController.createCurriculumHighlight)
router.patch("/curriculum-highlights/:id", authenticate, authorize("ADMIN", "EDITOR"), academicsController.updateCurriculumHighlight)
router.delete("/curriculum-highlights/:id", authenticate, authorize("ADMIN", "EDITOR"), academicsController.deleteCurriculumHighlight)

export default router