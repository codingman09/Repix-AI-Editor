import { User } from "../models/User.js";
import { Image } from "../models/Image.js";
import { ProcessingHistory } from "../models/ProcessingHistory.js";
import { CreditTransaction } from "../models/CreditTransaction.js";
import { Subscription } from "../models/Subscription.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDashboard = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const [user, imageCount, recentHistory, subscription] = await Promise.all([
    User.findById(userId),
    Image.countDocuments({ userId }),
    ProcessingHistory.find({ userId }).sort({ createdAt: -1 }).limit(8),
    Subscription.findOne({ userId }),
  ]);

  res.json({
    success: true,
    user: {
      id: user?._id,
      name: user?.name,
      email: user?.email,
      avatar: user?.avatar,
      plan: user?.plan,
      availableCredits: user?.availableCredits,
    },
    stats: {
      totalImages: imageCount,
      recentEditsCount: recentHistory.length,
    },
    recentHistory,
    subscription,
  });
});

export const getCreditsHistory = asyncHandler(async (req, res) => {
  const transactions = await CreditTransaction.find({ userId: req.user.id })
    .sort({ createdAt: -1 })
    .limit(30);
  res.json({ success: true, transactions });
});
