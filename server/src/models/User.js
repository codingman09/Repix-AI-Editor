import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    googleId: { type: String, unique: true, sparse: true, index: true },
    passwordHash: { type: String, select: false },
    avatar: { type: String, default: "" },
    authProvider: { type: String, enum: ["google", "email"], default: "google" },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    plan: { type: String, enum: ["free", "starter", "pro", "premium"], default: "free" },
    availableCredits: { type: Number, default: 30, min: 0 },
    accountStatus: { type: String, enum: ["active", "suspended"], default: "active" },
    refreshTokenHash: { type: String, select: false },
    resetOtp: { type: String, select: false },
    resetOtpExpires: { type: Date, select: false },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
