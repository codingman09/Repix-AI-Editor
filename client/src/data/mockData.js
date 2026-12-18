export const MOCK_USER = {
  id: "usr_demo_001",
  name: "Aarav Mehta",
  email: "aarav.mehta@repix.studio",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80",
  plan: "pro", // "free" | "pro" | "premium"
  aiCreditsRemaining: 42,
  aiCreditsTotal: 50,
  monthlyEditsUsed: 18,
  monthlyEditsTotal: 100,
  joinedAt: "2026-10-12",
};

export const MOCK_PROJECTS = [
  {
    id: "prj_1",
    name: "Sneaker_Hero_Product.png",
    tool: "AI Background Remover",
    dimensions: "1200 × 1200",
    size: "420 KB",
    updatedAt: "2 hours ago",
    thumbnail: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: "prj_2",
    name: "Summer_Drop_IG_Post.jpg",
    tool: "Social Media Studio",
    dimensions: "1080 × 1080",
    size: "680 KB",
    updatedAt: "Yesterday",
    thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: "prj_3",
    name: "Studio_Headshot_4x.webp",
    tool: "AI Image Enhancer",
    dimensions: "2400 × 3000",
    size: "1.1 MB",
    updatedAt: "3 days ago",
    thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80",
  },
  {
    id: "prj_4",
    name: "Minimal_Watch_Banner.png",
    tool: "Image Resizer",
    dimensions: "1920 × 1080",
    size: "510 KB",
    updatedAt: "5 days ago",
    thumbnail: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&auto=format&fit=crop&q=80",
  },
];

export const MOCK_TRANSACTIONS = [
  {
    id: "pay_RZP_99281",
    date: "2026-12-01",
    plan: "Pro Monthly",
    amount: "₹499",
    status: "Paid",
  },
  {
    id: "pay_RZP_88104",
    date: "2026-11-01",
    plan: "Pro Monthly",
    amount: "₹499",
    status: "Paid",
  },
];

export const PRICING_PLANS = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    period: "/month",
    description: "Essential tools for quick, everyday image edits.",
    cta: "Current Plan",
    highlighted: false,
    features: [
      "30 Free AI & Editing Credits on sign-up",
      "Basic image editing tools",
      "Max 5 MB upload size",
      "Standard JPG / PNG / WebP export",
      "Last 10 projects in history",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "₹499",
    period: "/month",
    description: "Built for creators, sellers, and growing brands.",
    cta: "Upgrade to Pro",
    highlighted: true,
    features: [
      "+150 AI Credits added to your balance",
      "Unlimited Standard Image Edits",
      "Max 25 MB upload size",
      "Universal Converter (up to 100 MB/file)",
      "Social Media Design Studio access",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: "₹1,299",
    period: "/month",
    description: "Maximum AI power and batch workflows for teams.",
    cta: "Upgrade to Premium",
    highlighted: false,
    features: [
      "+300 AI Credits added to your balance",
      "Full access to all studio & AI tools",
      "Max 100 MB upload size across all tools",
      "4x AI Upscaling & AI Background Generator",
      "Unlimited Project History",
    ],
  },
];
