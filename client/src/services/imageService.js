import { apiRequest } from "./api";

export const imageService = {
  async getProjects() {
    const res = await apiRequest("/images/history");
    return res.items || [];
  },

  async uploadImage(file) {
    const formData = new FormData();
    formData.append("image", file);
    const res = await apiRequest("/images/upload", {
      method: "POST",
      body: formData,
    });
    return {
      id: res.image._id,
      publicId: res.image.cloudinaryPublicId,
      url: res.image.originalUrl,
      fileName: res.image.originalFilename,
      sizeBytes: res.image.fileSizeBytes,
      mimeType: res.image.inputFormat,
    };
  },

  async resizeImage(publicId, { width, height, maintainAspect }) {
    return apiRequest("/process/resize", {
      method: "POST",
      body: JSON.stringify({ publicId, width, height, maintainAspect }),
    });
  },

  async compressImage(publicId, { quality }) {
    return apiRequest("/process/compress", {
      method: "POST",
      body: JSON.stringify({ publicId, quality }),
    });
  },

  async applyFilters(publicId, filters) {
    return apiRequest("/process/filter", {
      method: "POST",
      body: JSON.stringify({ publicId, ...filters }),
    });
  },
};
