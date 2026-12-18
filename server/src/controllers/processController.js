import { Image } from "../models/Image.js";
import { ProcessingHistory } from "../models/ProcessingHistory.js";
import { TOOL_CREDITS } from "../config/plans.js";
import { deductCreditsAtomic } from "../services/creditService.js";
import { uploadBufferToCloudinary, buildTransformedUrl } from "../services/cloudinaryService.js";
import { removeBackgroundWithClearBackdrop } from "../services/clearBackdropService.js";
import { convertDocumentWithConvertApi } from "../services/documentConvertService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const UNIVERSAL_FORMATS = new Set(["jpg", "jpeg", "png", "webp", "avif", "gif", "bmp", "tiff", "heic", "heif"]);

export const removeBackground = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, "Image file is required", "NO_FILE");

  const processedBuffer = await removeBackgroundWithClearBackdrop(req.file.buffer, req.file.originalname);
  const uploaded = await uploadBufferToCloudinary(processedBuffer, "repix/bg-removed", { format: "png" });
  const creditsLeft = await deductCreditsAtomic(req.user.id, TOOL_CREDITS.bg_remove, "AI Background Removal");

  const image = await Image.create({
    userId: req.user.id,
    originalFilename: req.file.originalname,
    cloudinaryPublicId: uploaded.public_id,
    originalUrl: uploaded.secure_url,
    processedUrl: uploaded.secure_url,
    inputFormat: req.file.mimetype.split("/")[1],
    outputFormat: "png",
    fileSizeBytes: uploaded.bytes || req.file.size,
    processingType: "bg_remove",
    processingStatus: "completed",
  });

  await ProcessingHistory.create({
    userId: req.user.id,
    imageId: image._id,
    operationType: "bg_remove",
    creditsConsumed: TOOL_CREDITS.bg_remove,
    details: { processedUrl: uploaded.secure_url },
  });

  res.json({ success: true, processedUrl: uploaded.secure_url, creditsRemaining: creditsLeft, image });
});

export const resizeImage = asyncHandler(async (req, res) => {
  const { publicId, width, height, maintainAspect = true } = req.body;
  if (!publicId || !width || !height) {
    throw new ApiError(400, "publicId, width, and height are required", "VALIDATION_ERROR");
  }

  const creditsLeft = await deductCreditsAtomic(req.user.id, TOOL_CREDITS.resize, "Image Resize");
  const processedUrl = buildTransformedUrl(publicId, [
    { width: Number(width), height: Number(height), crop: maintainAspect ? "fit" : "scale" },
  ]);

  await ProcessingHistory.create({
    userId: req.user.id,
    operationType: "resize",
    creditsConsumed: TOOL_CREDITS.resize,
    details: { publicId, width, height, maintainAspect, processedUrl },
  });

  res.json({ success: true, processedUrl, creditsRemaining: creditsLeft });
});

export const compressImage = asyncHandler(async (req, res) => {
  const { publicId, quality = 75 } = req.body;
  if (!publicId) throw new ApiError(400, "publicId is required", "VALIDATION_ERROR");

  const creditsLeft = await deductCreditsAtomic(req.user.id, TOOL_CREDITS.compress, "Image Compression");
  const processedUrl = buildTransformedUrl(publicId, [{ quality: Number(quality), fetch_format: "auto" }]);

  await ProcessingHistory.create({
    userId: req.user.id,
    operationType: "compress",
    creditsConsumed: TOOL_CREDITS.compress,
    details: { publicId, quality, processedUrl },
  });

  res.json({ success: true, processedUrl, creditsRemaining: creditsLeft });
});

export const applyFilters = asyncHandler(async (req, res) => {
  const { publicId, brightness = 0, contrast = 0, saturation = 0, grayscale = false, blur = 0, sharpen = 0 } = req.body;
  if (!publicId) throw new ApiError(400, "publicId is required", "VALIDATION_ERROR");

  const creditsLeft = await deductCreditsAtomic(req.user.id, TOOL_CREDITS.filter, "Image Filters");
  const effects = [];
  if (brightness) effects.push({ effect: `brightness:${brightness}` });
  if (contrast) effects.push({ effect: `contrast:${contrast}` });
  if (saturation) effects.push({ effect: `saturation:${saturation}` });
  if (grayscale) effects.push({ effect: "grayscale" });
  if (blur > 0) effects.push({ effect: `blur:${blur}` });
  if (sharpen > 0) effects.push({ effect: `sharpen:${sharpen}` });

  const processedUrl = buildTransformedUrl(publicId, effects);

  await ProcessingHistory.create({
    userId: req.user.id,
    operationType: "filter",
    creditsConsumed: TOOL_CREDITS.filter,
    details: { publicId, processedUrl },
  });

  res.json({ success: true, processedUrl, creditsRemaining: creditsLeft });
});

export const universalConvert = asyncHandler(async (req, res) => {
  const files = req.files || [];
  const targetFormat = (req.body.targetFormat || "webp").toLowerCase();
  const quality = Number(req.body.quality || 90);

  if (!files.length) throw new ApiError(400, "At least one image file is required", "NO_FILES");
  if (!UNIVERSAL_FORMATS.has(targetFormat)) {
    throw new ApiError(400, `Unsupported target format: ${targetFormat}`, "INVALID_FORMAT");
  }

  const creditsLeft = await deductCreditsAtomic(req.user.id, TOOL_CREDITS.universal_convert, "Universal Image Converter");

  const results = await Promise.all(
    files.map(async (file) => {
      const uploaded = await uploadBufferToCloudinary(file.buffer, "repix/universal-convert", {
        format: targetFormat,
        quality,
      });
      return {
        originalName: file.originalname,
        convertedName: `${file.originalname.replace(/\.[^/.]+$/, "")}.${targetFormat}`,
        originalSize: file.size,
        convertedSize: uploaded.bytes || file.size,
        processedUrl: uploaded.secure_url,
        targetFormat: targetFormat.toUpperCase(),
      };
    })
  );

  await ProcessingHistory.create({
    userId: req.user.id,
    operationType: "universal_convert",
    creditsConsumed: TOOL_CREDITS.universal_convert,
    details: { count: results.length, targetFormat },
  });

  res.json({ success: true, results, creditsRemaining: creditsLeft });
});

export const documentConvert = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, "Document file is required", "NO_FILE");
  const { fromFormat, toFormat } = req.body;
  if (!fromFormat || !toFormat) {
    throw new ApiError(400, "fromFormat and toFormat are required", "VALIDATION_ERROR");
  }

  const converted = await convertDocumentWithConvertApi(
    req.file.buffer,
    req.file.originalname,
    fromFormat.toLowerCase(),
    toFormat.toLowerCase()
  );

  const creditsLeft = await deductCreditsAtomic(req.user.id, TOOL_CREDITS.universal_convert, `Document Convert (${fromFormat} → ${toFormat})`);
  res.json({ success: true, converted, creditsRemaining: creditsLeft });
});

// Phase 10: Advanced AI Provider Abstractions (Pending external AI provider approval)
export const advancedAiPending = (featureName) =>
  asyncHandler(async (_req, _res) => {
    throw new ApiError(
      501,
      `${featureName} requires an approved external AI provider (Object Removal / Upscaling / Generative Background).`,
      "AI_PROVIDER_PENDING"
    );
  });
