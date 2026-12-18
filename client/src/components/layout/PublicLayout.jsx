import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import RepixAssistant from "../common/RepixAssistant";

export default function PublicLayout() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <header className="sticky top-0 z-30 border-b border-ink-border bg-canvas-surface/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-display font-bold text-sm">
              R
            </div>
            <span className="font-display text-lg font-bold tracking-tight">REPIX</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted">
            <a href="/#features" className="hover:text-ink transition">Features</a>
            <a href="/#how-it-works" className="hover:text-ink transition">How It Works</a>
            <a href="/#pricing" className="hover:text-ink transition">Pricing</a>
            <a href="/#faq" className="hover:text-ink transition">FAQ</a>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition"
              >
                Open Studio
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg border border-ink-border bg-canvas-surface px-4 py-2 text-sm font-medium text-ink hover:bg-canvas-low transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover transition"
                >
                  Start Free · 30 Credits
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <RepixAssistant />

      <footer className="bg-sidebar text-sidebar-muted py-6 border-t border-sidebar-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="font-medium text-white">
            REPIX <span className="text-sidebar-muted font-normal">· AI Image Editor SaaS</span>
          </p>
          <p>© {new Date().getFullYear()} REPIX. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
