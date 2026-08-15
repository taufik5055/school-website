import { Router } from "express"
import { inquiriesController } from "../controllers/inquiries.controller"
import { authenticate } from "../middleware/auth"
import { inquiryLimiter, authenticatedLimiter } from "../middleware/rateLimiter"

const router = Router()
router.post("/", inquiryLimiter, ...inquiriesController.create)
router.get("/", authenticate, authenticatedLimiter, inquiriesController.findAll)
router.get("/:id", authenticate, authenticatedLimiter, inquiriesController.findById)
router.patch("/:id/status", authenticate, authenticatedLimiter, ...inquiriesController.updateStatus)
export default router