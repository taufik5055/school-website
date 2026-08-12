import { Router } from "express"
import { inquiriesController } from "../controllers/inquiries.controller"
import { authenticate } from "../middleware/auth"

const router = Router()
router.post("/", ...inquiriesController.create)
router.get("/", authenticate, inquiriesController.findAll)
router.get("/:id", authenticate, inquiriesController.findById)
router.patch("/:id/status", authenticate, ...inquiriesController.updateStatus)
export default router