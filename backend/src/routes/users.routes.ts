import { Router } from "express"
import { usersController } from "../controllers/users.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()
router.get("/", authenticate, authorize("ADMIN"), usersController.findAll)
router.post("/", authenticate, authorize("ADMIN"), ...usersController.create)
router.delete("/:id", authenticate, authorize("ADMIN"), usersController.remove)
export default router