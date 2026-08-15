import { Router } from "express"
import { authController, loginSchema } from "../controllers/auth.controller.js"
import { authenticate, authorize } from "../middleware/auth.js"
import { authIpLimiter, authAccountBackoffMiddleware, authenticatedLimiter } from "../middleware/rateLimiter.js"
import { validate } from "../middleware/validate.js"

const router = Router()

router.post("/login", validate(loginSchema), authIpLimiter, authAccountBackoffMiddleware, authController.login)
router.post("/register", authenticate, authorize("ADMIN"), authenticatedLimiter, authController.createUser)
router.get("/me", authenticate, authenticatedLimiter, authController.me)

export default router