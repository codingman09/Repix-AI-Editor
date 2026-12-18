import crypto from "crypto";
import Razorpay from "razorpay";
import { PLANS } from "../config/plans.js";
import { Payment } from "../models/Payment.js";
import { Subscription } from "../models/Subscription.js";
import { User } from "../models/User.js";
import { addCreditsAtomic } from "../services/creditService.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

function getRazorpayInstance() {
  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    throw new ApiError(503, "Razorpay credentials not configured", "RAZORPAY_UNCONFIGURED");
  }
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
}

export const createOrder = asyncHandler(async (req, res) => {
  const { planId } = req.body;
  const plan = PLANS[planId];
  if (!plan || plan.priceInPaise <= 0) {
    throw new ApiError(400, "Invalid paid plan selected", "INVALID_PLAN");
  }

  const razorpay = getRazorpayInstance();
  let order;
  try {
    order = await razorpay.orders.create({
      amount: plan.priceInPaise,
      currency: "INR",
      receipt: `repix_${req.user.id.slice(-6)}_${Date.now()}`,
    });
  } catch (err) {
    const msg = err?.error?.description || err?.message || "Razorpay order creation failed";
    throw new ApiError(502, `Razorpay error: ${msg}`, "RAZORPAY_ORDER_ERROR");
  }

  await Payment.create({
    userId: req.user.id,
    razorpayOrderId: order.id,
    planPurchased: plan.id,
    amount: plan.priceInPaise,
    currency: "INR",
    status: "created",
  });

  res.status(201).json({
    success: true,
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId: process.env.RAZORPAY_KEY_ID,
    planId: plan.id,
  });
});

export const verifyPayment = asyncHandler(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    throw new ApiError(400, "Missing Razorpay payment verification fields", "MISSING_FIELDS");
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) throw new ApiError(503, "Razorpay secret not configured", "RAZORPAY_UNCONFIGURED");

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (expected !== razorpay_signature) {
    await Payment.findOneAndUpdate({ razorpayOrderId: razorpay_order_id }, { status: "failed" });
    throw new ApiError(400, "Invalid payment signature", "INVALID_SIGNATURE");
  }

  const payment = await Payment.findOne({ razorpayOrderId: razorpay_order_id, userId: req.user.id });
  if (!payment) throw new ApiError(404, "Payment order not found", "ORDER_NOT_FOUND");
  if (payment.status === "paid") {
    return res.json({ success: true, message: "Payment already verified", payment });
  }

  payment.razorpayPaymentId = razorpay_payment_id;
  payment.razorpaySignature = razorpay_signature;
  payment.status = "paid";
  payment.signatureVerified = true;
  await payment.save();

  const plan = PLANS[payment.planPurchased];
  const expiryDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  await Subscription.findOneAndUpdate(
    { userId: req.user.id },
    { plan: plan.id, status: "active", startDate: new Date(), expiryDate, razorpayPaymentId: razorpay_payment_id },
    { upsert: true, new: true }
  );

  await User.findByIdAndUpdate(req.user.id, { plan: plan.id });
  const newCredits = await addCreditsAtomic(req.user.id, plan.monthlyCredits, `Plan Upgrade: ${plan.name}`, razorpay_payment_id);

  res.json({ success: true, plan: plan.id, availableCredits: newCredits, payment });
});

export const getTransactions = asyncHandler(async (req, res) => {
  const transactions = await Payment.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json({ success: true, transactions });
});

export const getSubscriptionStatus = asyncHandler(async (req, res) => {
  const subscription = await Subscription.findOne({ userId: req.user.id });
  res.json({ success: true, subscription, plans: PLANS });
});
