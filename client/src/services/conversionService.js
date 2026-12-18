import { apiRequest } from "./api";

export const conversionService = {
  async convertBatch(files, targetFormat, quality = 90) {
    const formData = new FormData();
    files.forEach((file) => formData.append("images", file));
    formData.append("targetFormat", targetFormat);
    formData.append("quality", String(quality));

    const res = await apiRequest("/process/universal-convert", {
      method: "POST",
      body: formData,
    });

    return (res.results || []).map((r, idx) => ({
      id: `conv_${Date.now()}_${idx}`,
      originalName: r.originalName,
      convertedName: r.convertedName,
      originalSize: r.originalSize,
      convertedSize: r.convertedSize,
      targetFormat: r.targetFormat,
      previewUrl: r.processedUrl,
      status: "completed",
    }));
  },

  async convertDocument(file, fromFormat, toFormat) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("fromFormat", fromFormat);
    formData.append("toFormat", toFormat);

    return apiRequest("/process/document-convert", {
      method: "POST",
      body: formData,
    });
  },
};
