import { Router } from "express"
import { homeController } from "../controllers/home.controller.js"
import { authenticate, authorize } from "../middleware/auth.js"
import { publicLimiter, authenticatedLimiter } from "../middleware/rateLimiter.js"

const router = Router()

router.get("/", publicLimiter, homeController.get)
router.patch("/", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...homeController.update)

// Why Choose Us
router.post("/why-choose-us", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...homeController.createWhyChooseUs)
router.patch("/why-choose-us/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, homeController.updateWhyChooseUs)
router.delete("/why-choose-us/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, homeController.deleteWhyChooseUs)
router.patch("/why-choose-us-reorder", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, homeController.reorderWhyChooseUs)

// Testimonials
router.post("/testimonials", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, ...homeController.createTestimonial)
router.patch("/testimonials/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, homeController.updateTestimonial)
router.delete("/testimonials/:id", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, homeController.deleteTestimonial)
router.patch("/testimonials-reorder", authenticate, authorize("ADMIN", "EDITOR"), authenticatedLimiter, homeController.reorderTestimonials)

export default router