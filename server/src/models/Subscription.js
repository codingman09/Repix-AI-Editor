import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
    plan: { type: String, enum: ["free", "starter", "pro", "premium"], default: "free" },
    billingCycle: { type: String, enum: ["monthly", "yearly"], default: "monthly" },
    razorpayPaymentId: { type: String, default: "" },
    startDate: { type: Date, default: Date.now },
    expiryDate: { type: Date, default: null },
    status: { type: String, enum: ["active", "expired", "cancelled"], default: "active" },
  },
  { timestamps: true }
);

export const Subscription = mongoose.model("Subscription", subscriptionSchema);
