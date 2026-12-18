import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { apiRequest } from "../../services/api";

export default function LoginPage() {
  const { loginWithGoogle, loginWithEmail, loading } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetOtp, setResetOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [devOtpHint, setDevOtpHint] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await apiRequest("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email: resetEmail }),
      });
      setOtpSent(true);
      if (res.devOtp) setDevOtpHint(res.devOtp);
      addToast("6-digit reset code generated", "success");
    } catch (err) {
      addToast(err.message || "Could not send reset code", "error");
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      await apiRequest("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ email: resetEmail, otp: resetOtp, newPassword }),
      });
      addToast("Password updated! You can now sign in.", "success");
      setForgotOpen(false);
      setOtpSent(false);
      setDevOtpHint("");
    } catch (err) {
      addToast(err.message || "Reset failed", "error");
    }
  };

  const handleGoogleLogin = async () => {
    await loginWithGoogle();
    addToast("Signed in to REPIX Studio", "success");
    navigate("/dashboard");
  };

  const handleEmailSignIn = async (e) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      addToast("Enter a valid email and password", "error");
      return;
    }
    try {
      await loginWithEmail(email, password);
      addToast(`Welcome back! Signed in as ${email}`, "success");
      navigate("/dashboard");
    } catch (err) {
      addToast(err.message || "Sign in failed", "error");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-canvas px-4 py-10">
      <Link to="/" className="flex items-center gap-2.5 mb-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-display font-bold text-sm">
          R
        </div>
        <span className="font-display text-lg font-bold text-ink">REPIX</span>
      </Link>
      <p className="text-xs text-ink-muted mb-6">Start with 30 free AI &amp; editing credits</p>

      <div className="w-full max-w-md rounded-2xl border border-ink-border bg-canvas-surface p-6 shadow-sm">
        {/* Tabs */}
        <div className="grid grid-cols-2 rounded-lg bg-canvas-low p-1 mb-5">
          <div className="rounded-md bg-canvas-surface py-1.5 text-center text-xs font-semibold text-ink shadow-sm">
            Sign In
          </div>
          <Link
            to="/register"
            className="rounded-md py-1.5 text-center text-xs font-medium text-ink-muted hover:text-ink"
          >
            Create Account
          </Link>
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-ink-border bg-canvas-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-canvas-low transition disabled:opacity-60"
        >
          <span className="font-bold text-primary">G</span>
          {loading ? "Signing in..." : "Continue with Google"}
        </button>

        <div className="my-5 flex items-center gap-3 text-[10px] font-mono uppercase tracking-wider text-ink-muted">
          <div className="h-px flex-1 bg-ink-border" />
          <span>or with email</span>
          <div className="h-px flex-1 bg-ink-border" />
        </div>

        <form onSubmit={handleEmailSignIn} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-ink mb-1">Email address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 text-sm focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-medium text-ink">Password</label>
              <button
                type="button"
                onClick={() => { setResetEmail(email); setForgotOpen(true); }}
                className="text-xs font-medium text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 pr-10 text-sm focus:border-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3 top-2.5 text-ink-muted hover:text-ink"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition disabled:opacity-60"
          >
            Sign in REPIX
          </button>
        </form>
      </div>

      {forgotOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-ink-border bg-canvas-surface p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-ink">Reset Password</h2>
              <button onClick={() => setForgotOpen(false)} className="text-ink-muted hover:text-ink">
                <X className="h-4 w-4" />
              </button>
            </div>
            {!otpSent ? (
              <form onSubmit={handleRequestOtp} className="space-y-3">
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Enter your registered email"
                  className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 text-sm"
                />
                <button type="submit" className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white">
                  Send Reset Code
                </button>
              </form>
            ) : (
              <form onSubmit={handleResetPassword} className="space-y-3">
                {devOtpHint && (
                  <p className="rounded-lg bg-secondary-container px-3 py-2 text-xs font-mono text-secondary-onContainer">
                    Dev Reset Code: <strong>{devOtpHint}</strong>
                  </p>
                )}
                <input
                  type="text"
                  required
                  value={resetOtp}
                  onChange={(e) => setResetOtp(e.target.value)}
                  placeholder="6-digit reset code"
                  className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 text-sm font-mono"
                />
                <input
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password (min 8 chars)"
                  className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 text-sm"
                />
                <button type="submit" className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white">
                  Update Password
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
