import { Router } from "express"
import { settingsController } from "../controllers/settings.controller.js"
import { authenticate, authorize } from "../middleware/auth.js"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()

router.get("/", publicLimiter, settingsController.get)
router.patch("/", authenticate, authorize("ADMIN"), authenticatedLimiter, ...settingsController.update)

export default router