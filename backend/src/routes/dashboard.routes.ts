import { Router } from "express"
import { dashboardController } from "../controllers/dashboard.controller.js"
import { authenticate } from "../middleware/auth.js"
import { authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()
router.get("/stats", authenticate, authenticatedLimiter, dashboardController.getStats)
export default router