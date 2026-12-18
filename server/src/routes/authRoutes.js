import { Router } from "express";
import {
  googleAuth,
  registerEmail,
  loginEmail,
  refreshAccessToken,
  logout,
  getProfile,
  updateProfile,
  forgotPassword,
  resetPassword,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/google", googleAuth);
router.post("/register", registerEmail);
router.post("/login", loginEmail);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/refresh", refreshAccessToken);
router.post("/logout", protect, logout);
router.get("/me", protect, getProfile);
router.put("/me", protect, updateProfile);

export default router;
