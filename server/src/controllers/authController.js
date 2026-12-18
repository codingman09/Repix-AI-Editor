import crypto from "crypto";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import { User } from "../models/User.js";
import { Subscription } from "../models/Subscription.js";
import { sendWelcomeEmail } from "../services/emailService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

function signAccessToken(user) {
  return jwt.sign(
    { id: user._id.toString(), email: user.email, role: user.role },
    process.env.JWT_ACCESS_SECRET || "dev_access_secret",
    { expiresIn: "1095d" }
  );
}

function signRefreshToken(user) {
  return jwt.sign(
    { id: user._id.toString() },
    process.env.JWT_REFRESH_SECRET || "dev_refresh_secret",
    { expiresIn: "1095d" }
  );
}

function hashPassword(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

function setRefreshCookie(res, token) {
  res.cookie("repix_refresh", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1095 * 24 * 60 * 60 * 1000,
  });
}

export const googleAuth = asyncHandler(async (req, res) => {
  const { idToken } = req.body;
  if (!idToken) throw new ApiError(400, "Google ID token is required", "MISSING_TOKEN");

  const ticket = await googleClient.verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID,
  });
  const payload = ticket.getPayload();
  if (!payload?.email) throw new ApiError(401, "Invalid Google token", "INVALID_GOOGLE_TOKEN");

  let user = await User.findOne({ email: payload.email });
  let isNew = false;
  if (!user) {
    isNew = true;
    user = await User.create({
      name: payload.name || payload.email.split("@")[0],
      email: payload.email,
      googleId: payload.sub,
      avatar: payload.picture || "",
      authProvider: "google",
      availableCredits: 30,
    });
    await Subscription.create({ userId: user._id, plan: "free", status: "active" });
    sendWelcomeEmail({ to: user.email, name: user.name }).catch(() => {});
  }

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  user.refreshTokenHash = hashPassword(refreshToken);
  await user.save();
  setRefreshCookie(res, refreshToken);

  res.status(isNew ? 201 : 200).json({
    success: true,
    accessToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      plan: user.plan,
      availableCredits: user.availableCredits,
    },
  });
});

export const registerEmail = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 8) {
    throw new ApiError(400, "Name, email, and password (min 8 chars) are required", "VALIDATION_ERROR");
  }

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) throw new ApiError(409, "Email already registered", "EMAIL_EXISTS");

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    passwordHash: hashPassword(password),
    authProvider: "email",
    availableCredits: 30,
  });
  await Subscription.create({ userId: user._id, plan: "free", status: "active" });
  sendWelcomeEmail({ to: user.email, name: user.name }).catch(() => {});

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  user.refreshTokenHash = hashPassword(refreshToken);
  await user.save();
  setRefreshCookie(res, refreshToken);

  res.status(201).json({
    success: true,
    accessToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      plan: user.plan,
      availableCredits: user.availableCredits,
    },
  });
});

export const loginEmail = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) throw new ApiError(400, "Email and password are required", "VALIDATION_ERROR");

  const user = await User.findOne({ email: email.toLowerCase() }).select("+passwordHash");
  if (!user || user.passwordHash !== hashPassword(password)) {
    throw new ApiError(401, "Invalid email or password", "INVALID_CREDENTIALS");
  }

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);
  user.refreshTokenHash = hashPassword(refreshToken);
  await user.save();
  setRefreshCookie(res, refreshToken);

  res.json({
    success: true,
    accessToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      plan: user.plan,
      availableCredits: user.availableCredits,
    },
  });
});

export const refreshAccessToken = asyncHandler(async (req, res) => {
  const token = req.cookies?.repix_refresh;
  if (!token) throw new ApiError(401, "Refresh token missing", "NO_REFRESH_TOKEN");

  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET || "dev_refresh_secret");
  const user = await User.findById(decoded.id).select("+refreshTokenHash");
  if (!user || user.refreshTokenHash !== hashPassword(token)) {
    throw new ApiError(401, "Refresh token revoked", "REFRESH_REVOKED");
  }

  const accessToken = signAccessToken(user);
  res.json({ success: true, accessToken });
});

export const logout = asyncHandler(async (req, res) => {
  if (req.user?.id) {
    await User.findByIdAndUpdate(req.user.id, { refreshTokenHash: "" });
  }
  res.clearCookie("repix_refresh");
  res.json({ success: true, message: "Logged out" });
});

export const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) throw new ApiError(404, "User not found", "USER_NOT_FOUND");
  res.json({ success: true, user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name } = req.body;
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { ...(name ? { name: name.trim() } : {}) },
    { new: true }
  );
  res.json({ success: true, user });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email) throw new ApiError(400, "Email is required", "VALIDATION_ERROR");

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) throw new ApiError(404, "No account found with that email", "USER_NOT_FOUND");

  const otp = String(Math.floor(100000 + Math.random() * 900000));
  user.resetOtp = otp;
  user.resetOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();

  res.json({
    success: true,
    message: "6-digit reset code generated",
    ...(process.env.NODE_ENV !== "production" ? { devOtp: otp } : {}),
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { email, otp, newPassword } = req.body;
  if (!email || !otp || !newPassword || newPassword.length < 8) {
    throw new ApiError(400, "Email, 6-digit code, and new password (min 8 chars) are required", "VALIDATION_ERROR");
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select("+resetOtp +resetOtpExpires");
  if (!user || user.resetOtp !== otp || !user.resetOtpExpires || user.resetOtpExpires < new Date()) {
    throw new ApiError(400, "Invalid or expired reset code", "INVALID_OTP");
  }

  user.passwordHash = hashPassword(newPassword);
  user.resetOtp = undefined;
  user.resetOtpExpires = undefined;
  await user.save();

  res.json({ success: true, message: "Password updated successfully. You can now sign in." });
});
