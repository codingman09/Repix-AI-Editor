import { useState } from "react";
import { FileStack, Download, Trash2, ArrowRight, Loader2 } from "lucide-react";
import Dropzone from "../../components/common/Dropzone";
import { conversionService } from "../../services/conversionService";
import { formatBytes, downloadFile } from "../../utils/formatters";
import { useToast } from "../../context/ToastContext";

const CATEGORIES = ["All", "Popular", "Modern", "Traditional", "Mobile"];

const CONVERSION_CARDS = [
  { from: "PNG", to: "JPG", cat: "Popular", desc: "Smaller file size for web & photos" },
  { from: "JPG", to: "PNG", cat: "Popular", desc: "Lossless format with transparency support" },
  { from: "JPG", to: "WEBP", cat: "Modern", desc: "Next-gen web compression" },
  { from: "PNG", to: "AVIF", cat: "Modern", desc: "Ultra-compact modern image format" },
  { from: "HEIC", to: "JPG", cat: "Mobile", desc: "Convert iPhone HEIC photos to universal JPG" },
  { from: "TIFF", to: "PNG", cat: "Traditional", desc: "Convert print TIFFs for digital use" },
  { from: "BMP", to: "JPG", cat: "Traditional", desc: "Compress legacy bitmaps" },
  { from: "GIF", to: "WEBP", cat: "Modern", desc: "Modernize animated or static GIFs" },
];

const FORMATS = ["jpg", "png", "webp", "avif", "gif", "bmp", "tiff", "heic"];

export default function UniversalConverterPage() {
  const { addToast } = useToast();
  const [activeCat, setActiveCat] = useState("All");
  const [files, setFiles] = useState([]);
  const [targetFormat, setTargetFormat] = useState("webp");
  const [quality, setQuality] = useState(90);
  const [results, setResults] = useState([]);
  const [converting, setConverting] = useState(false);

  const filteredCards =
    activeCat === "All" ? CONVERSION_CARDS : CONVERSION_CARDS.filter((c) => c.cat === activeCat);

  const handleFilesSelected = (selected) => {
    setFiles((prev) => [...prev, ...selected]);
    setResults([]);
  };

  const handleConvertAll = async () => {
    if (!files.length) return;
    setConverting(true);
    try {
      const res = await conversionService.convertBatch(files, targetFormat, quality);
      setResults(res);
      addToast(`Converted ${res.length} image(s) to ${targetFormat.toUpperCase()} (mock)`, "success");
    } finally {
      setConverting(false);
    }
  };

  const handleDownloadAll = () => {
    results.forEach((r) => {
      const a = document.createElement("a");
      a.href = r.previewUrl;
      a.download = r.convertedName;
      a.click();
    });
    addToast("Downloading all converted images", "info");
  };

  return (
    <div className="space-y-8">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-2.5 py-0.5 text-[11px] font-mono font-semibold text-secondary-onContainer">
          Max 100 MB per file • Image Formats Only
        </span>
        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink">
          Universal Image Format Converter
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Batch convert between JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, and HEIC/HEIF.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              activeCat === cat
                ? "bg-primary text-white"
                : "border border-ink-border bg-canvas-surface text-ink-muted hover:text-ink"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Conversion Cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {filteredCards.map((c) => (
          <button
            key={`${c.from}-${c.to}`}
            onClick={() => {
              setTargetFormat(c.to.toLowerCase());
              addToast(`Selected target format: ${c.to}`, "info");
            }}
            className="rounded-xl border border-ink-border bg-canvas-surface p-4 text-left hover:border-primary transition"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-primary">
              <span>{c.from}</span>
              <ArrowRight className="h-3.5 w-3.5" />
              <span>{c.to}</span>
            </div>
            <p className="mt-1.5 text-xs text-ink-muted">{c.desc}</p>
          </button>
        ))}
      </div>

      {/* Multi-file Dropzone */}
      <Dropzone
        multiple
        maxSizeMB={100}
        onFilesSelected={handleFilesSelected}
        label="Drag & drop multiple images here, or click to select"
        sublabel="Supports JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, HEIC/HEIF • Max 100 MB per file"
      />

      {/* Queued Files & Controls */}
      {files.length > 0 && (
        <div className="rounded-xl border border-ink-border bg-canvas-surface p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <label className="text-xs font-semibold text-ink">Output Format:</label>
              <select
                value={targetFormat}
                onChange={(e) => setTargetFormat(e.target.value)}
                className="rounded-lg border border-ink-border bg-canvas px-3 py-1.5 text-xs font-mono uppercase"
              >
                {FORMATS.map((f) => (
                  <option key={f} value={f}>{f.toUpperCase()}</option>
                ))}
              </select>
              <label className="text-xs font-semibold text-ink ml-2">Quality: {quality}%</label>
              <input
                type="range"
                min={20}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-24 accent-primary"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => { setFiles([]); setResults([]); }}
                className="rounded-lg border border-ink-border px-3 py-2 text-xs font-semibold text-ink hover:bg-canvas-low"
              >
                Clear All
              </button>
              <button
                onClick={handleConvertAll}
                disabled={converting}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover disabled:opacity-60"
              >
                {converting ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileStack className="h-4 w-4" />}
                {converting ? "Converting..." : `Convert ${files.length} File(s)`}
              </button>
            </div>
          </div>

          <div className="divide-y divide-ink-border">
            {files.map((f, idx) => (
              <div key={`${f.name}-${idx}`} className="flex items-center justify-between py-2.5 text-xs">
                <span className="font-medium text-ink truncate max-w-xs">{f.name}</span>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-ink-muted">{formatBytes(f.size)}</span>
                  <button
                    onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                    className="text-ink-muted hover:text-danger"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="rounded-xl border border-ink-border bg-canvas-surface p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-ink">Converted Files</h2>
            <button
              onClick={handleDownloadAll}
              className="inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
            >
              <Download className="h-4 w-4" /> Download All
            </button>
          </div>
          <div className="divide-y divide-ink-border">
            {results.map((r) => (
              <div key={r.id} className="flex items-center justify-between py-3 text-xs">
                <div>
                  <p className="font-semibold text-ink">{r.convertedName}</p>
                  <p className="font-mono text-ink-muted">
                    {formatBytes(r.originalSize)} → <span className="text-success font-semibold">{formatBytes(r.convertedSize)}</span>
                  </p>
                </div>
                <a
                  href={r.previewUrl}
                  download={r.convertedName}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-ink-border px-3 py-1.5 font-semibold text-ink hover:bg-canvas-low"
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
