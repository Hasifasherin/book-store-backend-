import { Router } from "express";
import multer from "multer";
import { protect } from "../middleware/auth";
import {adminOnly} from "../middleware/admin"; // default export
import { getSliders, addSlider, updateSlider, deleteSlider } from "../controllers/sliderController";

const router = Router();
const upload = multer({ dest: "uploads/" });

router.get("/", getSliders);
router.post("/", protect, adminOnly, upload.single("image"), addSlider);
router.put("/:id", protect, adminOnly, upload.single("image"), updateSlider);
router.delete("/:id", protect, adminOnly, deleteSlider);

export default router;
