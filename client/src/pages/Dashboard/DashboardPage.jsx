import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Scissors,
  FileStack,
  Maximize2,
  Sparkles,
  Eraser,
  Wand2,
  LayoutTemplate,
  ArrowUpRight,
  Download,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../services/api";
import { downloadFile } from "../../utils/formatters";

const QUICK_TOOLS = [
  { to: "/tools/remove-bg", icon: Scissors, title: "AI Background Remover", desc: "Instant transparent cutouts" },
  { to: "/tools/universal-converter", icon: FileStack, title: "Universal Converter", desc: "8+ formats, up to 100 MB" },
  { to: "/tools/enhancer", icon: Sparkles, title: "AI Image Enhancer", desc: "2x & 4x crisp upscaling" },
  { to: "/tools/object-remover", icon: Eraser, title: "AI Object Remover", desc: "Brush away distractions" },
  { to: "/tools/bg-generator", icon: Wand2, title: "AI BG Generator", desc: "Generate studio scenes" },
  { to: "/studio", icon: LayoutTemplate, title: "Social Design Studio", desc: "Templates & text overlays" },
  { to: "/tools/resizer", icon: Maximize2, title: "Image Resizer", desc: "Custom & preset sizes" },
];

const OP_LABELS = {
  bg_remove: "AI Background Remover",
  resize: "Image Resizer",
  compress: "Image Compressor",
  filter: "Image Filters",
  convert: "Format Converter",
  universal_convert: "Universal Converter",
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [dashData, setDashData] = useState(null);

  useEffect(() => {
    apiRequest("/dashboard")
      .then((res) => setDashData(res))
      .catch(() => {});
  }, []);

  const creditsLeft = dashData?.user?.availableCredits ?? user?.aiCreditsRemaining ?? 30;
  const totalImages = dashData?.stats?.totalImages ?? 0;
  const history = dashData?.recentHistory || [];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Welcome back, {user?.name?.split(" ")[0] || "Creator"}
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Ready to edit? Choose an AI tool or resume a recent project.
          </p>
        </div>
        <Link
          to="/tools/remove-bg"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition self-start"
        >
          <Scissors className="h-4 w-4" /> New BG Removal
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-ink-border bg-canvas-surface p-5">
          <p className="text-xs font-medium text-ink-muted">AI Credits Remaining</p>
          <p className="mt-2 font-mono text-2xl font-bold text-ink tabular-nums">
            {creditsLeft} <span className="text-sm font-normal text-ink-muted">/ {user?.aiCreditsTotal ?? 30}</span>
          </p>
        </div>
        <div className="rounded-xl border border-ink-border bg-canvas-surface p-5">
          <p className="text-xs font-medium text-ink-muted">Images Created</p>
          <p className="mt-2 font-mono text-2xl font-bold text-ink tabular-nums">
            {totalImages}
          </p>
        </div>
        <div className="rounded-xl border border-ink-border bg-canvas-surface p-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-ink-muted">Current Plan</p>
            <p className="mt-2 font-display text-xl font-bold text-ink uppercase">{user?.plan || "free"}</p>
          </div>
          <Link
            to="/billing"
            className="rounded-lg border border-ink-border bg-canvas-low px-3 py-1.5 text-xs font-semibold text-ink hover:bg-canvas-container"
          >
            Manage
          </Link>
        </div>
      </div>

      {/* Quick Tools */}
      <div>
        <h2 className="font-display text-lg font-semibold text-ink mb-4">AI &amp; Editing Tools</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_TOOLS.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              className="group rounded-xl border border-ink-border bg-canvas-surface p-5 hover:border-primary/60 transition"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-container text-primary">
                  <t.icon className="h-5 w-5" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-muted group-hover:text-primary transition" />
              </div>
              <h3 className="mt-4 font-display text-sm font-semibold text-ink">{t.title}</h3>
              <p className="mt-1 text-xs text-ink-muted">{t.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Image History */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold text-ink">Recent Image History</h2>
          <Link to="/projects" className="text-xs font-semibold text-primary hover:underline">
            View all
          </Link>
        </div>

        {history.length === 0 ? (
          <div className="rounded-xl border border-ink-border bg-canvas-surface p-8 text-center text-sm text-ink-muted">
            No processed images yet. Try removing a background or resizing an image!
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {history.map((item) => {
              const imgUrl = item.details?.processedUrl;
              return (
                <div key={item._id} className="overflow-hidden rounded-xl border border-ink-border bg-canvas-surface flex flex-col">
                  {imgUrl ? (
                    <img src={imgUrl} alt={item.operationType} className="h-40 w-full object-cover checkerboard-bg" />
                  ) : (
                    <div className="h-40 w-full bg-canvas-low flex items-center justify-center text-xs text-ink-muted">
                      Processed Asset
                    </div>
                  )}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="truncate text-sm font-semibold text-ink">
                        {OP_LABELS[item.operationType] || item.operationType}
                      </p>
                      <p className="mt-1 text-[11px] text-ink-muted">
                        {new Date(item.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-ink-border flex items-center justify-between text-xs">
                      <span className="rounded-full bg-primary-container px-2 py-0.5 font-mono text-[11px] font-semibold text-primary-onContainer">
                        -{item.creditsConsumed} Credit{item.creditsConsumed !== 1 ? "s" : ""}
                      </span>
                      {imgUrl && (
                        <button
                          onClick={() => downloadFile(imgUrl, `repix-${item.operationType}.png`)}
                          className="inline-flex items-center gap-1 font-semibold text-secondary hover:underline"
                        >
                          <Download className="h-3.5 w-3.5" /> Save
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
