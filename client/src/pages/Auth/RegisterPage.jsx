import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, CheckCircle2, ShoppingBag, Share2, Code2, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

const USE_CASES = [
  { id: "ecommerce", label: "E-Commerce", icon: ShoppingBag },
  { id: "social", label: "Social Media", icon: Share2 },
  { id: "webdev", label: "Web & Dev", icon: Code2 },
  { id: "personal", label: "Personal", icon: User },
];

export default function RegisterPage() {
  const { register, loginWithGoogle, loading } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [workspace, setWorkspace] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [useCase, setUseCase] = useState("ecommerce");
  const [agreed, setAgreed] = useState(true);
  const [welcomeEmail, setWelcomeEmail] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || password.length < 8) {
      addToast("Please fill all required fields (password min 8 chars)", "error");
      return;
    }
    if (!agreed) {
      addToast("Please agree to the Terms of Service", "error");
      return;
    }
    try {
      await register(name, email, password);
      addToast("Account created! 30 Free Credits added.", "success");
      navigate("/dashboard");
    } catch (err) {
      addToast(err.message || "Registration failed", "error");
    }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      addToast("Account created via Google!", "success");
      navigate("/dashboard");
    } catch (err) {
      addToast(err.message || "Google sign-up failed", "error");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-canvas px-4 py-10">
      <div className="w-full max-w-lg">
        <div className="flex items-center justify-between mb-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-display font-bold text-sm">
              R
            </div>
            <span className="font-display text-lg font-bold text-ink">REPIX</span>
          </Link>
          <span className="rounded-full bg-secondary-container px-3 py-1 text-xs font-mono font-semibold text-secondary-onContainer">
            30 Free Credits
          </span>
        </div>

        <div className="rounded-2xl border border-ink-border bg-canvas-surface p-7 shadow-sm">
          <h1 className="font-display text-2xl font-bold text-ink">Create your REPIX account</h1>
          <p className="mt-1 text-xs text-ink-muted">
            Fill in your details below to claim 30 free credits and open your workspace.
          </p>

          <button
            onClick={handleGoogle}
            disabled={loading}
            className="mt-5 flex w-full items-center justify-center gap-3 rounded-lg border border-ink-border bg-canvas-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-canvas-low transition"
          >
            <span className="font-bold text-primary">G</span>
            Sign up with Google
          </button>

          <div className="my-5 flex items-center gap-3 text-[10px] font-mono uppercase tracking-wider text-ink-muted">
            <div className="h-px flex-1 bg-ink-border" />
            <span>or register with email</span>
            <div className="h-px flex-1 bg-ink-border" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-ink mb-1">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink mb-1">Workspace / Brand (Optional)</label>
                <input
                  type="text"
                  value={workspace}
                  onChange={(e) => setWorkspace(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-ink mb-1">Work or Personal Email *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 text-sm focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-ink mb-1">Password *</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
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
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1 flex-1 rounded-full bg-canvas-container overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      password.length >= 8 ? "w-full bg-success" : password.length > 0 ? "w-1/2 bg-warning" : "w-0"
                    }`}
                  />
                </div>
                <span className="text-[10px] text-ink-muted">At least 8 characters</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-ink mb-2">What will you use REPIX for? *</label>
              <div className="grid grid-cols-2 gap-2">
                {USE_CASES.map((u) => (
                  <button
                    type="button"
                    key={u.id}
                    onClick={() => setUseCase(u.id)}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                      useCase === u.id
                        ? "border-primary bg-primary-container text-primary-onContainer"
                        : "border-ink-border bg-canvas text-ink"
                    }`}
                  >
                    <u.icon className="h-3.5 w-3.5" /> {u.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-ink-muted cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="accent-primary rounded"
              />
              <span>
                I agree to the <span className="text-primary underline">Terms of Service</span> and{" "}
                <span className="text-primary underline">Privacy Policy</span>.
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account · Claim 30 Free Credits"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-ink-muted">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>

      {/* Welcome Email Preview Modal */}
      {welcomeEmail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-ink-border bg-canvas-surface p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-success">
              <CheckCircle2 className="h-5 w-5" />
              <h2 className="font-display text-base font-bold text-ink">Welcome Email Sent!</h2>
            </div>
            <div className="rounded-xl border border-ink-border bg-canvas p-4 text-xs space-y-2">
              <div className="flex items-center gap-2 text-ink-muted border-b border-ink-border pb-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>To: <strong className="text-ink">{welcomeEmail.email}</strong></span>
              </div>
              <p className="font-semibold text-ink">Welcome to REPIX Studio, {welcomeEmail.name}!</p>
              <p className="text-ink-muted">
                Your account is active with <strong>30 Free AI Credits</strong>. Here are your sign-in details:
              </p>
              <div className="rounded-lg bg-canvas-surface border border-ink-border p-2.5 font-mono text-[11px] space-y-1">
                <p>Name: {welcomeEmail.name}</p>
                <p>Email ID: {welcomeEmail.email}</p>
                <p>Password: {welcomeEmail.password}</p>
                <p>Workspace: {welcomeEmail.workspace}</p>
              </div>
            </div>
            <button
              onClick={() => navigate("/dashboard")}
              className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              Continue to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
