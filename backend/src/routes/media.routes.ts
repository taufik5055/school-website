import { Router } from "express"
import { mediaController } from "../controllers/media.controller"
import { authenticate, authorize } from "../middleware/auth"
import { upload } from "../middleware/upload"
import { authenticatedLimiter } from "../middleware/rateLimiter"

const router = Router()
router.post("/", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, upload.single("file"), mediaController.upload)
router.get("/", authenticate, authenticatedLimiter, mediaController.findAll)
router.delete("/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, mediaController.remove)
export default router