import { Router } from "express";
import {
  getDashboardStats,
  getAllUsers,
  getAllOrders
} from "../controllers/adminController";
import { protect } from "../middleware/auth";
import { adminOnly } from "../middleware/admin";

const router = Router();

router.get("/dashboard", protect, adminOnly, getDashboardStats);
router.get("/users", protect, adminOnly, getAllUsers);
router.get("/orders", protect, adminOnly, getAllOrders);

export default router;
