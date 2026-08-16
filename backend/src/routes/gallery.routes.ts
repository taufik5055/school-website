import { Router } from "express"
import { galleryController } from "../controllers/gallery.controller.js"
import { authenticate, authorize } from "../middleware/auth.js"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()
router.get("/", publicLimiter, galleryController.findAllAlbums)
router.get("/:id", publicLimiter, galleryController.findAlbumById)
router.post("/", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...galleryController.createAlbum)
router.patch("/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...galleryController.updateAlbum)
router.delete("/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, galleryController.deleteAlbum)
router.post("/:albumId/images", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...galleryController.addImage)
router.delete("/:albumId/images/:imageId", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, galleryController.removeImage)
export default router