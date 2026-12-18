import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import { standardUpload } from "../middleware/uploadMiddleware.js";
import { uploadImage, getHistory, deleteImage } from "../controllers/imageController.js";

const router = Router();

router.use(protect);
router.post("/upload", standardUpload.single("image"), uploadImage);
router.get("/history", getHistory);
router.delete("/:id", deleteImage);

export default router;
