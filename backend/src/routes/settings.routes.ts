import { Router } from "express"
import { settingsController } from "../controllers/settings.controller"
import { authenticate, authorize } from "../middleware/auth"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter"

const router = Router()

router.get("/", publicLimiter, settingsController.get)
router.patch("/", authenticate, authorize("ADMIN"), authenticatedLimiter, ...settingsController.update)

export default router