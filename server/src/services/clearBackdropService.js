import { ApiError } from "../utils/ApiError.js";

const CLEARBACKDROP_ENDPOINT = "https://clearbackdrop.com/api/v1/remove-background";
const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 MB documented limit

const ERROR_MESSAGES = {
  400: "Missing image file.",
  401: "Invalid or missing ClearBackdrop API key.",
  403: "ClearBackdrop API key has been revoked.",
  413: "Image exceeds ClearBackdrop's 15 MB maximum file size.",
  415: "Unsupported image format for background removal.",
  422: "Invalid or corrupted image file.",
  429: "ClearBackdrop API rate limit exceeded. Please try again shortly.",
  500: "ClearBackdrop processing failure. Please try again.",
};

export async function removeBackgroundWithClearBackdrop(imageBuffer, filename = "image.png") {
  const apiKey = process.env.CLEARBACKDROP_API_KEY;
  if (!apiKey) {
    throw new ApiError(503, "ClearBackdrop API key is not configured on the server.", "SERVICE_UNCONFIGURED");
  }

  if (!imageBuffer || imageBuffer.length === 0) {
    throw new ApiError(400, "Missing image file.", "NO_FILE");
  }

  if (imageBuffer.length > MAX_FILE_BYTES) {
    throw new ApiError(413, "Image exceeds the 15 MB limit for AI background removal.", "FILE_TOO_LARGE");
  }

  const formData = new FormData();
  formData.append("image", new Blob([imageBuffer]), filename);

  let response;
  try {
    response = await fetch(CLEARBACKDROP_ENDPOINT, {
      method: "POST",
      headers: {
        "X-API-Key": apiKey,
      },
      body: formData,
    });
  } catch (err) {
    throw new ApiError(
      502,
      `ClearBackdrop network error (${err.cause?.code || err.message}).`,
      "CLEARBACKDROP_NETWORK_ERROR"
    );
  }

  if (!response.ok) {
    const mappedMsg = ERROR_MESSAGES[response.status];
    const bodyText = await response.text().catch(() => "");
    throw new ApiError(
      response.status >= 400 && response.status < 500 ? response.status : 502,
      mappedMsg || `ClearBackdrop API error (${response.status}): ${bodyText}`,
      `CLEARBACKDROP_${response.status}`
    );
  }

  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer);
}
