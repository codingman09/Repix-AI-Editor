import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  createOrder,
  verifyPayment,
  getTransactions,
  getSubscriptionStatus,
} from "../controllers/paymentController.js";

const router = Router();
router.use(protect);
router.post("/create-order", createOrder);
router.post("/verify", verifyPayment);
router.get("/history", getTransactions);
router.get("/subscription", getSubscriptionStatus);

export default router;
