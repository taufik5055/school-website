import { Router } from "express"
import { noticesController } from "../controllers/notices.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()
router.get("/", noticesController.findAll)
router.get("/:id", noticesController.findById)
router.post("/", authenticate, authorize("ADMIN", "EDITOR"), ...noticesController.create)
router.patch("/:id", authenticate, authorize("ADMIN", "EDITOR"), ...noticesController.update)
router.delete("/:id", authenticate, authorize("ADMIN", "EDITOR"), noticesController.remove)
export default router