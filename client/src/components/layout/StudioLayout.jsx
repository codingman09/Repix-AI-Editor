import { useState } from "react";
import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Scissors,
  Maximize2,
  Minimize2,
  Sliders,
  RefreshCw,
  FileStack,
  Eraser,
  Sparkles,
  Wand2,
  LayoutTemplate,
  FolderKanban,
  CreditCard,
  Settings,
  User,
  LogOut,
  Bell,
  Menu,
  X,
  ChevronDown,
  Zap,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const NAV_GROUPS = [
  {
    label: "Workspace",
    items: [
      { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
      { to: "/projects", icon: FolderKanban, label: "My Projects" },
    ],
  },
  {
    label: "AI Studio",
    items: [
      { to: "/tools/remove-bg", icon: Scissors, label: "BG Remover" },
      { to: "/tools/object-remover", icon: Eraser, label: "Object Remover" },
      { to: "/tools/enhancer", icon: Sparkles, label: "AI Enhancer" },
      { to: "/tools/bg-generator", icon: Wand2, label: "BG Generator" },
      { to: "/studio", icon: LayoutTemplate, label: "Design Studio" },
    ],
  },
  {
    label: "Utilities",
    items: [
      { to: "/tools/universal-converter", icon: FileStack, label: "Universal Converter" },
      { to: "/tools/resizer", icon: Maximize2, label: "Image Resizer" },
      { to: "/tools/compressor", icon: Minimize2, label: "Compressor" },
      { to: "/tools/filters", icon: Sliders, label: "Filters Editor" },
      { to: "/tools/converter", icon: RefreshCw, label: "Quick Converter" },
    ],
  },
  {
    label: "Account",
    items: [
      { to: "/billing", icon: CreditCard, label: "Billing & Plans" },
      { to: "/profile", icon: User, label: "Profile" },
      { to: "/settings", icon: Settings, label: "Settings" },
    ],
  },
];

export default function StudioLayout() {
  const { user, logout, notifications } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-text">
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-5">
        <Link to="/dashboard" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-display font-bold text-sm">
            R
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-white">REPIX</span>
        </Link>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden text-sidebar-muted hover:text-white"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-sidebar-muted">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-primary text-white"
                        : "text-sidebar-muted hover:bg-sidebar-surface hover:text-white"
                    }`
                  }
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-4">
        <div className="rounded-lg bg-sidebar-surface p-3 border border-sidebar-border">
          <div className="flex items-center justify-between text-xs">
            <span className="text-sidebar-muted">AI Credits</span>
            <span className="font-mono font-semibold text-white tabular-nums">
              {user?.aiCreditsRemaining ?? 0} / {user?.aiCreditsTotal ?? 50}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-sidebar-border overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{
                width: `${Math.min(
                  100,
                  ((user?.aiCreditsRemaining ?? 0) / (user?.aiCreditsTotal || 1)) * 100
                )}%`,
              }}
            />
          </div>
          <Link
            to="/billing"
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-md bg-primary/90 hover:bg-primary py-1.5 text-xs font-semibold text-white transition"
          >
            <Zap className="h-3.5 w-3.5" />
            Upgrade Plan
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-canvas">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-sidebar-border">
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-64 max-w-[80vw] h-full">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Area */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-ink-border bg-canvas-surface px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-lg p-2 text-ink-muted hover:bg-canvas-low hover:text-ink"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-2.5 py-1 text-xs font-mono font-semibold text-secondary-onContainer uppercase">
              {user?.plan || "free"} Plan
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-ink-border bg-canvas-low px-3 py-1.5 text-xs font-mono tabular-nums">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>{user?.aiCreditsRemaining ?? 0} credits</span>
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setProfileOpen(false);
                }}
                className="relative rounded-lg p-2 text-ink-muted hover:bg-canvas-low hover:text-ink"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl border border-ink-border bg-canvas-surface p-3 shadow-lg z-40">
                  <p className="text-xs font-semibold text-ink mb-2">Notifications</p>
                  <div className="space-y-2 text-xs text-ink-muted max-h-60 overflow-y-auto">
                    {notifications.map((n) => (
                      <div key={n.id} className="rounded-lg bg-canvas-low p-2.5">
                        <p className="font-medium text-ink">{n.title}</p>
                        <p className="mt-0.5">{n.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 rounded-lg border border-ink-border bg-canvas-surface px-2.5 py-1.5 text-sm hover:bg-canvas-low"
              >
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="h-6 w-6 rounded-full object-cover"
                />
                <span className="hidden md:inline font-medium text-ink">{user?.name}</span>
                <ChevronDown className="h-4 w-4 text-ink-muted" />
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-ink-border bg-canvas-surface py-1.5 shadow-lg z-40">
                  <Link
                    to="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-ink hover:bg-canvas-low"
                  >
                    <User className="h-4 w-4 text-ink-muted" /> Profile
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-ink hover:bg-canvas-low"
                  >
                    <Settings className="h-4 w-4 text-ink-muted" /> Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-danger hover:bg-danger-container/40"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
