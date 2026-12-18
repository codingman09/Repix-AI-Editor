import { useState } from "react";
import { Maximize2, Download, Lock, Unlock, RotateCcw, Loader2 } from "lucide-react";
import Dropzone from "../../components/common/Dropzone";
import { imageService } from "../../services/imageService";
import { downloadFile } from "../../utils/formatters";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

const PRESETS = [
  { label: "Instagram Post", w: 1080, h: 1080 },
  { label: "Instagram Story", w: 1080, h: 1920 },
  { label: "YouTube Thumbnail", w: 1280, h: 720 },
  { label: "HD Banner", w: 1920, h: 1080 },
];

export default function ImageResizerPage() {
  const { syncCredits } = useAuth();
  const { addToast } = useToast();
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [publicId, setPublicId] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [width, setWidth] = useState(1080);
  const [height, setHeight] = useState(1080);
  const [lockAspect, setLockAspect] = useState(true);
  const [processing, setProcessing] = useState(false);

  const handleFile = (f) => {
    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));
    setPublicId("");
    setResultUrl("");
  };

  const handleWidthChange = (val) => {
    setWidth(val);
    if (lockAspect) setHeight(val);
  };

  const handleResize = async () => {
    if (!file) return;
    const w = Number(width);
    const h = Number(height);
    if (!w || w <= 0 || !h || h <= 0) {
      addToast("Please enter valid width and height greater than 0", "error");
      return;
    }
    setProcessing(true);
    try {
      let id = publicId;
      if (!id) {
        const uploaded = await imageService.uploadImage(file);
        id = uploaded.publicId;
        setPublicId(id);
      }
      const res = await imageService.resizeImage(id, { width: w, height: h, maintainAspect: lockAspect });
      setResultUrl(res.processedUrl);
      syncCredits(res.creditsRemaining, `2 credits deducted for Image Resizer (${w}×${h}px)`);
      addToast(`Resized to ${w} × ${h}px`, "success");
    } catch (err) {
      addToast(err.message || "Resize failed", "error");
    } finally {
      setProcessing(false);
    }
  };

  const handleDownload = async () => {
    try {
      await downloadFile(resultUrl || previewUrl, `repix-resized-${width}x${height}.png`);
      addToast("Downloaded resized image", "success");
    } catch {
      addToast("Download failed", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Image Resizer</h1>
        <p className="mt-1 text-sm text-ink-muted">Resize images to exact pixel dimensions or social presets.</p>
      </div>

      {!previewUrl ? (
        <Dropzone onFilesSelected={handleFile} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-ink-border bg-canvas-surface p-4 flex flex-col items-center justify-center gap-2">
            <img src={resultUrl || previewUrl} alt="Resize preview" className="max-h-[460px] object-contain" />
            {resultUrl && (
              <span className="text-xs font-mono text-success">
                Resized output: {width} × {height}px
              </span>
            )}
          </div>

          <div className="rounded-xl border border-ink-border bg-canvas-surface p-5 space-y-5 h-fit">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-ink">Dimensions</h2>
              <button
                onClick={() => setLockAspect((v) => !v)}
                className="inline-flex items-center gap-1 rounded-md border border-ink-border px-2.5 py-1 text-xs font-medium text-ink hover:bg-canvas-low"
              >
                {lockAspect ? <Lock className="h-3.5 w-3.5 text-primary" /> : <Unlock className="h-3.5 w-3.5" />}
                {lockAspect ? "Locked" : "Unlocked"}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-ink-muted mb-1">Width (px)</label>
                <input
                  type="number"
                  value={width}
                  onChange={(e) => handleWidthChange(e.target.value)}
                  className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 text-sm font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs text-ink-muted mb-1">Height (px)</label>
                <input
                  type="number"
                  min={0}
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 text-sm font-mono tabular-nums"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-ink-muted mb-2">Presets</p>
              <div className="grid grid-cols-2 gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => {
                      setWidth(p.w);
                      setHeight(p.h);
                    }}
                    className="rounded-lg border border-ink-border bg-canvas-low px-2.5 py-2 text-left text-xs hover:border-primary"
                  >
                    <p className="font-semibold text-ink">{p.label}</p>
                    <p className="font-mono text-[11px] text-ink-muted">{p.w}×{p.h}</p>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleResize}
              disabled={processing}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition disabled:opacity-60"
            >
              {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Maximize2 className="h-4 w-4" />}
              {processing ? "Resizing..." : "Apply Resize"}
            </button>

            {resultUrl && (
              <button
                onClick={handleDownload}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-secondary py-2.5 text-sm font-semibold text-white hover:opacity-90"
              >
                <Download className="h-4 w-4" /> Download
              </button>
            )}

            <button
              onClick={() => {
                setFile(null);
                setPreviewUrl("");
                setPublicId("");
                setResultUrl("");
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-ink-border py-2 text-xs font-semibold text-ink hover:bg-canvas-low"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
