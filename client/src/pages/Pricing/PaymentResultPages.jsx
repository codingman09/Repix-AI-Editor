import { Link } from "react-router-dom";
import { CheckCircle2, XCircle } from "lucide-react";

export function PaymentSuccessPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl border border-ink-border bg-canvas-surface p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-success" />
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">Payment Successful</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Your REPIX subscription has been upgraded and your AI credits are ready.
        </p>
        <Link
          to="/dashboard"
          className="mt-6 inline-block rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}

export function PaymentFailurePage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl border border-ink-border bg-canvas-surface p-8 text-center">
        <XCircle className="mx-auto h-12 w-12 text-danger" />
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">Payment Failed</h1>
        <p className="mt-2 text-sm text-ink-muted">
          We couldn&apos;t complete your payment. No charges were made.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/pricing"
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
          >
            Try Again
          </Link>
          <Link
            to="/dashboard"
            className="rounded-lg border border-ink-border px-5 py-2.5 text-sm font-semibold text-ink hover:bg-canvas-low"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
