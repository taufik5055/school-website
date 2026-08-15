import { Router } from "express"
import { eventsController } from "../controllers/events.controller"
import { authenticate, authorize } from "../middleware/auth"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter"

const router = Router()

router.get("/", publicLimiter, eventsController.findAll)
router.get("/:id", publicLimiter, eventsController.findById)
router.post("/", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...eventsController.create)
router.patch("/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...eventsController.update)
router.delete("/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, eventsController.remove)

export default router

