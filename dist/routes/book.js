import { Router } from "express";
import { createBook, getAllBooks, getBookById, addBookReview } from "../controllers/bookController.js";
import { protect } from "../middleware/auth.js";
import { adminOnly } from "../middleware/admin.js";
const router = Router();
router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.post("/:id/review", protect, addBookReview);
router.post("/", protect, adminOnly, createBook);
export default router;
//# sourceMappingURL=book.js.map