import { Image } from "../models/Image.js";
import { ProcessingHistory } from "../models/ProcessingHistory.js";
import { uploadBufferToCloudinary, deleteFromCloudinary } from "../services/cloudinaryService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, "No image file provided", "NO_FILE");

  const result = await uploadBufferToCloudinary(req.file.buffer, "repix/originals");
  const image = await Image.create({
    userId: req.user.id,
    originalFilename: req.file.originalname,
    cloudinaryPublicId: result.public_id,
    originalUrl: result.secure_url,
    inputFormat: result.format || req.file.mimetype.split("/")[1],
    fileSizeBytes: req.file.size,
    processingType: "upload",
    processingStatus: "uploaded",
  });

  res.status(201).json({ success: true, image });
});

export const getHistory = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    ProcessingHistory.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("imageId", "originalFilename originalUrl processedUrl inputFormat outputFormat"),
    ProcessingHistory.countDocuments({ userId: req.user.id }),
  ]);

  res.json({
    success: true,
    page,
    totalPages: Math.ceil(total / limit),
    total,
    items,
  });
});

export const deleteImage = asyncHandler(async (req, res) => {
  const image = await Image.findById(req.params.id);
  if (!image) throw new ApiError(404, "Image not found", "NOT_FOUND");
  if (image.userId.toString() !== req.user.id) {
    throw new ApiError(403, "You do not have permission to delete this image", "FORBIDDEN");
  }

  await deleteFromCloudinary(image.cloudinaryPublicId).catch(() => {});
  await image.deleteOne();

  res.json({ success: true, message: "Image deleted" });
});
