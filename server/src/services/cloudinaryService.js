import cloudinary from "../config/cloudinary.js";

export function uploadBufferToCloudinary(buffer, folder = "repix/uploads", options = {}) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image", ...options },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

export function buildTransformedUrl(publicId, transformation) {
  return cloudinary.url(publicId, {
    secure: true,
    transformation,
  });
}

export async function deleteFromCloudinary(publicId) {
  return cloudinary.uploader.destroy(publicId, { resource_type: "image" });
}
