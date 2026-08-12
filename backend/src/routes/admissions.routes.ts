import { Router } from "express"
import { admissionsController } from "../controllers/admissions.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()

router.get("/", admissionsController.get)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), ...admissionsController.update)

// Admission Steps
router.post("/steps", authenticate, authorize("ADMIN", "EDITOR"), ...admissionsController.createStep)
router.patch("/steps/:id", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.updateStep)
router.delete("/steps/:id", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.deleteStep)
router.patch("/steps-reorder", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.reorderSteps)

// Required Documents
router.post("/documents", authenticate, authorize("ADMIN", "EDITOR"), ...admissionsController.createDocument)
router.patch("/documents/:id", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.updateDocument)
router.delete("/documents/:id", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.deleteDocument)

// Fee Structures
router.post("/fees", authenticate, authorize("ADMIN", "EDITOR"), ...admissionsController.createFee)
router.patch("/fees/:id", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.updateFee)
router.delete("/fees/:id", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.deleteFee)

// Admission Dates
router.post("/dates", authenticate, authorize("ADMIN", "EDITOR"), ...admissionsController.createDate)
router.patch("/dates/:id", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.updateDate)
router.delete("/dates/:id", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.deleteDate)

// FAQs
router.post("/faqs", authenticate, authorize("ADMIN", "EDITOR"), ...admissionsController.createFaq)
router.patch("/faqs/:id", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.updateFaq)
router.delete("/faqs/:id", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.deleteFaq)
router.patch("/faqs-reorder", authenticate, authorize("ADMIN", "EDITOR"), admissionsController.reorderFaqs)

export default router