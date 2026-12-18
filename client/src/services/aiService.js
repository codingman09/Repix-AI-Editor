import { apiRequest } from "./api";

export const aiService = {
  async removeBackground(file) {
    const formData = new FormData();
    formData.append("image", file);
    return apiRequest("/process/remove-bg", {
      method: "POST",
      body: formData,
    });
  },

  async removeObject(imageUrl, maskData) {
    return apiRequest("/process/object-remove", {
      method: "POST",
      body: JSON.stringify({ imageUrl, maskData }),
    });
  },

  async enhanceImage(imageUrl, options) {
    return apiRequest("/process/enhance", {
      method: "POST",
      body: JSON.stringify({ imageUrl, ...options }),
    });
  },

  async generateBackground(prompt, style) {
    return apiRequest("/process/generate-bg", {
      method: "POST",
      body: JSON.stringify({ prompt, style }),
    });
  },
};
