import { Router } from "express"
import { eventsController } from "../controllers/events.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()

router.get("/", eventsController.findAll)
router.get("/:id", eventsController.findById)
router.post("/", authenticate, authorize("ADMIN", "EDITOR"), ...eventsController.create)
router.patch("/:id", authenticate, authorize("ADMIN", "EDITOR"), ...eventsController.update)
router.delete("/:id", authenticate, authorize("ADMIN", "EDITOR"), eventsController.remove)

export default router
