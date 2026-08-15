import { Router } from "express"
import { authController, loginSchema } from "../controllers/auth.controller"
import { authenticate, authorize } from "../middleware/auth"
import { authIpLimiter, authAccountBackoffMiddleware, authenticatedLimiter } from "../middleware/rateLimiter"
import { validate } from "../middleware/validate"

const router = Router()

router.post("/login", validate(loginSchema), authIpLimiter, authAccountBackoffMiddleware, authController.login)
router.post("/register", authenticate, authorize("ADMIN"), authenticatedLimiter, authController.createUser)
router.get("/me", authenticate, authenticatedLimiter, authController.me)

export default router