import mongoose from "mongoose";

const processingHistorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    imageId: { type: mongoose.Schema.Types.ObjectId, ref: "Image" },
    operationType: {
      type: String,
      required: true,
      enum: [
        "bg_remove",
        "resize",
        "compress",
        "filter",
        "convert",
        "universal_convert",
        "object_remove",
        "enhance",
        "bg_generate",
        "studio_export",
      ],
    },
    processingStatus: { type: String, enum: ["success", "failed"], default: "success" },
    creditsConsumed: { type: Number, default: 0 },
    details: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

processingHistorySchema.index({ userId: 1, createdAt: -1 });

export const ProcessingHistory = mongoose.model("ProcessingHistory", processingHistorySchema);
