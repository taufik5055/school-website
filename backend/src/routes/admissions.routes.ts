import { Router } from "express"
import { admissionsController } from "../controllers/admissions.controller.js"
import { authenticate, authorize } from "../middleware/auth.js"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()

router.get("/", publicLimiter, admissionsController.get)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...admissionsController.update)

// Admission Steps
router.post("/steps", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...admissionsController.createStep)
router.patch("/steps/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.updateStep)
router.delete("/steps/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.deleteStep)
router.patch("/steps-reorder", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.reorderSteps)

// Required Documents
router.post("/documents", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...admissionsController.createDocument)
router.patch("/documents/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.updateDocument)
router.delete("/documents/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.deleteDocument)

// Fee Structures
router.post("/fees", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...admissionsController.createFee)
router.patch("/fees/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.updateFee)
router.delete("/fees/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.deleteFee)

// Admission Dates
router.post("/dates", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...admissionsController.createDate)
router.patch("/dates/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.updateDate)
router.delete("/dates/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.deleteDate)

// FAQs
router.post("/faqs", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...admissionsController.createFaq)
router.patch("/faqs/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.updateFaq)
router.delete("/faqs/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.deleteFaq)
router.patch("/faqs-reorder", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, admissionsController.reorderFaqs)

export default router