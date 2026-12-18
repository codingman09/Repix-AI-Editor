import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { PRICING_PLANS } from "../../data/mockData";
import { useAuth } from "../../context/AuthContext";
import { paymentService } from "../../services/paymentService";
import { useToast } from "../../context/ToastContext";

export default function PricingPage() {
  const { user, isAuthenticated, upgradePlan } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSelectPlan = async (planId) => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (planId === "free") return;
    try {
      const order = await paymentService.createOrder(planId);
      if (!window.Razorpay) {
        addToast("Razorpay SDK failed to load. Please refresh.", "error");
        return;
      }
      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "REPIX Studio",
        description: `Upgrade to ${planId.toUpperCase()} Plan`,
        order_id: order.orderId,
        handler: async (response) => {
          try {
            const verified = await paymentService.verifyPayment(response);
            upgradePlan(verified.plan || planId);
            addToast(`Upgraded to ${planId.toUpperCase()}!`, "success");
            navigate("/payment/success");
          } catch (err) {
            addToast(err.message || "Payment verification failed", "error");
            navigate("/payment/failure");
          }
        },
        prefill: { name: user?.name, email: user?.email },
        theme: { color: "#96092C" },
        modal: {
          backdropclose: false,
          escape: true,
          confirm_close: true,
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", () => navigate("/payment/failure"));
      rzp.open();
    } catch (err) {
      addToast(err.message || "Could not initiate payment", "error");
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">Simple, transparent pricing</h1>
        <p className="mt-2 text-sm sm:text-base text-ink-muted">
          Start free and upgrade when you need more AI credits and higher upload limits.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {PRICING_PLANS.map((plan) => {
          const isCurrent = user?.plan === plan.id;
          return (
            <div
              key={plan.id}
              className={`rounded-2xl border p-6 flex flex-col justify-between bg-canvas-surface ${
                plan.highlighted ? "border-primary ring-1 ring-primary" : "border-ink-border"
              }`}
            >
              <div>
                <h2 className="font-display text-xl font-bold text-ink">{plan.name}</h2>
                <p className="mt-1 text-xs text-ink-muted">{plan.description}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-3xl font-bold text-ink">{plan.price}</span>
                  <span className="text-xs text-ink-muted">{plan.period}</span>
                </div>
                <ul className="mt-6 space-y-2.5 text-sm text-ink">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleSelectPlan(plan.id)}
                disabled={isCurrent}
                className={`mt-8 w-full rounded-lg py-2.5 text-sm font-semibold transition ${
                  isCurrent
                    ? "bg-canvas-low text-ink-muted cursor-default"
                    : plan.highlighted
                    ? "bg-primary text-white hover:bg-primary-hover"
                    : "border border-ink-border text-ink hover:bg-canvas-low"
                }`}
              >
                {isCurrent ? "Current Plan" : plan.cta}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
