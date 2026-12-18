import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    originalFilename: { type: String, required: true },
    cloudinaryPublicId: { type: String, required: true },
    originalUrl: { type: String, required: true },
    processedUrl: { type: String, default: "" },
    inputFormat: { type: String, required: true },
    outputFormat: { type: String, default: "" },
    fileSizeBytes: { type: Number, required: true },
    processingType: { type: String, default: "upload" },
    processingStatus: { type: String, enum: ["uploaded", "processing", "completed", "failed"], default: "uploaded" },
  },
  { timestamps: true }
);

imageSchema.index({ userId: 1, createdAt: -1 });

export const Image = mongoose.model("Image", imageSchema);
