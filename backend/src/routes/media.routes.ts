import { Router } from "express"
import { mediaController } from "../controllers/media.controller.js"
import { authenticate, authorize } from "../middleware/auth.js"
import { upload } from "../middleware/upload.js"
import { authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()
router.post("/", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, upload.single("file"), mediaController.upload)
router.get("/", authenticate, authenticatedLimiter, mediaController.findAll)
router.delete("/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, mediaController.remove)
export default router