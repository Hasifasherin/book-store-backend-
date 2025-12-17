import { Router } from "express";
import { getDashboardStats, getAllUsers, getAllOrders } from "../controllers/adminController.js";
import { protect } from "../middleware/auth.js";
import { adminOnly } from "../middleware/admin.js";
const router = Router();
router.get("/dashboard", protect, adminOnly, getDashboardStats);
router.get("/users", protect, adminOnly, getAllUsers);
router.get("/orders", protect, adminOnly, getAllOrders);
export default router;
//# sourceMappingURL=admin.js.map