import { Router } from "express"
import { galleryController } from "../controllers/gallery.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()
router.get("/", galleryController.findAllAlbums)
router.get("/:id", galleryController.findAlbumById)
router.post("/", authenticate, authorize("ADMIN", "EDITOR"), ...galleryController.createAlbum)
router.patch("/:id", authenticate, authorize("ADMIN", "EDITOR"), ...galleryController.updateAlbum)
router.delete("/:id", authenticate, authorize("ADMIN", "EDITOR"), galleryController.deleteAlbum)
router.post("/:albumId/images", authenticate, authorize("ADMIN", "EDITOR"), ...galleryController.addImage)
router.delete("/:albumId/images/:imageId", authenticate, authorize("ADMIN", "EDITOR"), galleryController.removeImage)
export default router