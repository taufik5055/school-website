import { Router } from "express"
import { noticesController } from "../controllers/notices.controller.js"
import { authenticate, authorize } from "../middleware/auth.js"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()
router.get("/", publicLimiter, noticesController.findAll)
router.get("/:id", publicLimiter, noticesController.findById)
router.post("/", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...noticesController.create)
router.patch("/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...noticesController.update)
router.delete("/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, noticesController.remove)
export default router