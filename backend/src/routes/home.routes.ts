import { Router } from "express"
import { homeController } from "../controllers/home.controller"
import { authenticate, authorize } from "../middleware/auth"

const router = Router()

router.get("/", homeController.get)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), ...homeController.update)

// Why Choose Us
router.post("/why-choose-us", authenticate, authorize("ADMIN", "EDITOR"), ...homeController.createWhyChooseUs)
router.patch("/why-choose-us/:id", authenticate, authorize("ADMIN", "EDITOR"), homeController.updateWhyChooseUs)
router.delete("/why-choose-us/:id", authenticate, authorize("ADMIN", "EDITOR"), homeController.deleteWhyChooseUs)
router.patch("/why-choose-us-reorder", authenticate, authorize("ADMIN", "EDITOR"), homeController.reorderWhyChooseUs)

// Testimonials
router.post("/testimonials", authenticate, authorize("ADMIN", "EDITOR"), ...homeController.createTestimonial)
router.patch("/testimonials/:id", authenticate, authorize("ADMIN", "EDITOR"), homeController.updateTestimonial)
router.delete("/testimonials/:id", authenticate, authorize("ADMIN", "EDITOR"), homeController.deleteTestimonial)
router.patch("/testimonials-reorder", authenticate, authorize("ADMIN", "EDITOR"), homeController.reorderTestimonials)

export default router