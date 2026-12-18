import multer from "multer";
import { ApiError } from "../utils/ApiError.js";

const ALLOWED_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "image/bmp",
  "image/tiff",
  "image/heic",
  "image/heif",
]);

export function createUploadMiddleware(maxMB = 25) {
  return multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: maxMB * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      if (!ALLOWED_MIMES.has(file.mimetype)) {
        return cb(new ApiError(400, `Unsupported file type: ${file.mimetype}`, "INVALID_FILE_TYPE"));
      }
      cb(null, true);
    },
  });
}

export const standardUpload = createUploadMiddleware(25);
export const universalUpload = createUploadMiddleware(100);
