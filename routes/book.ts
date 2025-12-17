import { Router } from "express";
import {
  createBook,
  getAllBooks,
  getBookById,
  addBookReview
} from "../controllers/bookController";
import { protect } from "../middleware/auth";
import { adminOnly } from "../middleware/admin";

const router = Router();

router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.post("/:id/review", protect, addBookReview);
router.post("/", protect, adminOnly, createBook);

export default router;
