import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { paymentService } from "../../services/paymentService";

export default function SettingsPage() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    paymentService
      .getTransactions()
      .then((txs) => setTransactions(txs))
      .catch(() => setTransactions([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Settings &amp; Billing</h1>
        <p className="mt-1 text-sm text-ink-muted">View your subscription status and Razorpay transaction history.</p>
      </div>

      <div className="rounded-xl border border-ink-border bg-canvas-surface p-6 flex items-center justify-between">
        <div>
          <p className="text-xs text-ink-muted">Active Plan</p>
          <p className="font-display text-xl font-bold text-ink uppercase">{user?.plan || "free"}</p>
        </div>
        <Link
          to="/billing"
          className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
        >
          Change Plan
        </Link>
      </div>

      <div className="rounded-xl border border-ink-border bg-canvas-surface p-6">
        <h2 className="font-display text-base font-semibold text-ink mb-4">Transaction History</h2>
        {loading ? (
          <p className="text-xs text-ink-muted">Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p className="text-xs text-ink-muted">No transactions yet. You are currently on the Free plan.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-ink-border text-ink-muted">
                <tr>
                  <th className="py-2">Order ID</th>
                  <th className="py-2">Date</th>
                  <th className="py-2">Plan</th>
                  <th className="py-2">Amount</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-border">
                {transactions.map((tx) => (
                  <tr key={tx._id || tx.razorpayOrderId}>
                    <td className="py-3 font-mono">{tx.razorpayOrderId}</td>
                    <td className="py-3">{new Date(tx.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 uppercase">{tx.planPurchased}</td>
                    <td className="py-3 font-mono">₹{(tx.amount / 100).toFixed(0)}</td>
                    <td className="py-3 text-success font-semibold uppercase">{tx.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
