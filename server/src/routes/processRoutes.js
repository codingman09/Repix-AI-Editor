import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { standardUpload, universalUpload } from "../middleware/uploadMiddleware.js";
import {
  removeBackground,
  resizeImage,
  compressImage,
  applyFilters,
  universalConvert,
  documentConvert,
  advancedAiPending,
} from "../controllers/processController.js";
import multer from "multer";

const docUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 100 * 1024 * 1024 } });

const router = Router();

router.use(protect);
router.post("/remove-bg", standardUpload.single("image"), removeBackground);
router.post("/resize", resizeImage);
router.post("/compress", compressImage);
router.post("/filter", applyFilters);
router.post("/universal-convert", universalUpload.array("images", 20), universalConvert);

// Advanced AI abstractions (Phase 10)
router.post("/object-remove", advancedAiPending("AI Object Remover"));
router.post("/enhance", advancedAiPending("AI Image Enhancer & Upscaler"));
router.post("/generate-bg", advancedAiPending("AI Background Generator"));

export default router;
