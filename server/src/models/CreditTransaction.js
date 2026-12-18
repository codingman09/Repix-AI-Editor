import mongoose from "mongoose";

const creditTransactionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    transactionType: { type: String, enum: ["credit_add", "credit_deduct"], required: true },
    creditsAdded: { type: Number, default: 0 },
    creditsConsumed: { type: Number, default: 0 },
    reason: { type: String, required: true },
    referenceId: { type: String, default: "" },
  },
  { timestamps: true }
);

creditTransactionSchema.index({ userId: 1, createdAt: -1 });

export const CreditTransaction = mongoose.model("CreditTransaction", creditTransactionSchema);
