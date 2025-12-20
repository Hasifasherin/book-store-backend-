import { Router } from "express";
import multer from "multer";
import { protect } from "../middleware/auth";
import {adminOnly} from "../middleware/admin"; // default export
import {
  addSlider,
  getSliders,
  updateSlider,
  deleteSlider
} from "../controllers/sliderController";

// Multer setup for file uploads
const upload = multer({ dest: "uploads/" });

const router = Router();

// GET sliders (public)
router.get("/slider", getSliders);

// ADMIN routes
router.post("/slider", protect, adminOnly, upload.single("image"), addSlider);
router.put("/slider/:id", protect, adminOnly, upload.single("image"), updateSlider);
router.delete("/slider/:id", protect, adminOnly, deleteSlider);

export default router;
