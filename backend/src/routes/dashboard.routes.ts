import { Router } from "express"
import { dashboardController } from "../controllers/dashboard.controller"
import { authenticate } from "../middleware/auth"
import { authenticatedLimiter } from "../middleware/rateLimiter"

const router = Router()
router.get("/stats", authenticate, authenticatedLimiter, dashboardController.getStats)
export default router