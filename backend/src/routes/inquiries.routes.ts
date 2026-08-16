import { Router } from "express"
import { inquiriesController } from "../controllers/inquiries.controller.js"
import { authenticate } from "../middleware/auth.js"
import { inquiryLimiter, authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()
router.post("/", inquiryLimiter, ...inquiriesController.create)
router.get("/", authenticate, authenticatedLimiter, inquiriesController.findAll)
router.get("/:id", authenticate, authenticatedLimiter, inquiriesController.findById)
router.patch("/:id/status", authenticate, authenticatedLimiter, ...inquiriesController.updateStatus)
export default router