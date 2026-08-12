import { Router } from "express"
import { facilitiesController } from "../controllers/facilities.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()

// Public route
router.get("/", facilitiesController.getPublic)

// Admin/Editor routes
router.get("/admin", authenticate, authorize("ADMIN", "EDITOR"), facilitiesController.getAdmin)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), ...facilitiesController.update)

// Facility Items CRUD
router.post("/items", authenticate, authorize("ADMIN", "EDITOR"), ...facilitiesController.createFacilityItem)
router.patch("/items/:id", authenticate, authorize("ADMIN", "EDITOR"), facilitiesController.updateFacilityItem)
router.delete("/items/:id", authenticate, authorize("ADMIN", "EDITOR"), facilitiesController.deleteFacilityItem)
router.patch("/items-reorder", authenticate, authorize("ADMIN", "EDITOR"), facilitiesController.reorderFacilityItems)

// Environment Highlights CRUD
router.post("/highlights", authenticate, authorize("ADMIN", "EDITOR"), ...facilitiesController.createEnvironmentHighlight)
router.patch("/highlights/:id", authenticate, authorize("ADMIN", "EDITOR"), facilitiesController.updateEnvironmentHighlight)
router.delete("/highlights/:id", authenticate, authorize("ADMIN", "EDITOR"), facilitiesController.deleteEnvironmentHighlight)
router.patch("/highlights-reorder", authenticate, authorize("ADMIN", "EDITOR"), facilitiesController.reorderEnvironmentHighlights)

export default router
