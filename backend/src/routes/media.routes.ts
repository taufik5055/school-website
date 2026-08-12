import { Router } from "express"
import { mediaController } from "../controllers/media.controller"
import { authenticate, authorize } from "../middleware/auth"
import { upload } from "../middleware/upload"

const router = Router()
router.post("/", authenticate, authorize("ADMIN", "EDITOR"), upload.single("file"), mediaController.upload)
router.get("/", authenticate, mediaController.findAll)
router.delete("/:id", authenticate, authorize("ADMIN", "EDITOR"), mediaController.remove)
export default router