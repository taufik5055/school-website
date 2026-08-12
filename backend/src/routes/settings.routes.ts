import { Router } from "express"
import { settingsController } from "../controllers/settings.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()

router.get("/", settingsController.get)
router.patch("/", authenticate, authorize("ADMIN"), ...settingsController.update)

export default router