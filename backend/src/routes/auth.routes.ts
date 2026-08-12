import { Router } from "express"
import rateLimit from "express-rate-limit"
import { authController } from "../controllers/auth.controller"
import { authenticate, authorize } from "../middleware/auth"

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many login attempts. Please try again later.",
  },
  statusCode: 429,
})

const router = Router()

router.post("/login", loginLimiter, authController.login)
router.post("/register", authenticate, authorize("ADMIN"), authController.createUser)
router.get("/me", authenticate, authController.me)

export default router