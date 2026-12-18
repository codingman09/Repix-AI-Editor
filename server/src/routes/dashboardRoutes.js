import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getDashboard, getCreditsHistory } from "../controllers/dashboardController.js";

const router = Router();
router.use(protect);
router.get("/", getDashboard);
router.get("/credits", getCreditsHistory);

export default router;
