import { User } from "../models/User.js";
import { CreditTransaction } from "../models/CreditTransaction.js";
import { ApiError } from "../utils/ApiError.js";

export async function deductCreditsAtomic(userId, amount, reason, referenceId = "") {
  const updated = await User.findOneAndUpdate(
    { _id: userId, availableCredits: { $gte: amount } },
    { $inc: { availableCredits: -amount } },
    { new: true }
  );

  if (!updated) {
    throw new ApiError(403, "Insufficient AI credits. Please upgrade your plan.", "INSUFFICIENT_CREDITS");
  }

  await CreditTransaction.create({
    userId,
    transactionType: "credit_deduct",
    creditsConsumed: amount,
    reason,
    referenceId,
  });

  return updated.availableCredits;
}

export async function addCreditsAtomic(userId, amount, reason, referenceId = "") {
  const updated = await User.findByIdAndUpdate(
    userId,
    { $inc: { availableCredits: amount } },
    { new: true }
  );

  await CreditTransaction.create({
    userId,
    transactionType: "credit_add",
    creditsAdded: amount,
    reason,
    referenceId,
  });

  return updated?.availableCredits ?? 0;
}
