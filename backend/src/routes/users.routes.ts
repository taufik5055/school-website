import { Router } from "express"
import { usersController } from "../controllers/users.controller"
import { authenticate, authorize } from "../middleware/auth"
import { authenticatedLimiter } from "../middleware/rateLimiter"

const router = Router()
router.get("/", authenticate, authorize("ADMIN"), authenticatedLimiter, usersController.findAll)
router.post("/", authenticate, authorize("ADMIN"), authenticatedLimiter, ...usersController.create)
router.delete("/:id", authenticate, authorize("ADMIN"), authenticatedLimiter, usersController.remove)
export default router