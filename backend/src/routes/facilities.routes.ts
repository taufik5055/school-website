import { Router } from "express"
import { facilitiesController } from "../controllers/facilities.controller.js"
import { authenticate, authorize } from "../middleware/auth.js"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()

// Public route
router.get("/", publicLimiter, facilitiesController.getPublic)

// Admin/Editor routes
router.get("/admin", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, facilitiesController.getAdmin)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...facilitiesController.update)

// Facility Items CRUD
router.post("/items", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...facilitiesController.createFacilityItem)
router.patch("/items/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, facilitiesController.updateFacilityItem)
router.delete("/items/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, facilitiesController.deleteFacilityItem)
router.patch("/items-reorder", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, facilitiesController.reorderFacilityItems)

// Environment Highlights CRUD
router.post("/highlights", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...facilitiesController.createEnvironmentHighlight)
router.patch("/highlights/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, facilitiesController.updateEnvironmentHighlight)
router.delete("/highlights/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, facilitiesController.deleteEnvironmentHighlight)
router.patch("/highlights-reorder", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, facilitiesController.reorderEnvironmentHighlights)

export default router

