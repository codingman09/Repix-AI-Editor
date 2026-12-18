import { useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import Dropzone from "../../components/common/Dropzone";
import { downloadFile } from "../../utils/formatters";
import { useToast } from "../../context/ToastContext";

const INITIAL = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  grayscale: 0,
  blur: 0,
  sepia: 0,
  hueRotate: 0,
  invert: 0,
  opacity: 100,
};

const PRESETS = [
  { name: "Original", values: INITIAL },
  { name: "Vintage", values: { ...INITIAL, sepia: 65, contrast: 110, brightness: 95 } },
  { name: "B&W Noir", values: { ...INITIAL, grayscale: 100, contrast: 135 } },
  { name: "Warm Glow", values: { ...INITIAL, saturate: 140, brightness: 108, sepia: 20 } },
  { name: "Cyberpunk", values: { ...INITIAL, hueRotate: 190, saturate: 170, contrast: 120 } },
];

export default function ImageFiltersPage() {
  const { addToast } = useToast();
  const [previewUrl, setPreviewUrl] = useState("");
  const [filters, setFilters] = useState(INITIAL);

  const filterStyle = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturate}%) grayscale(${filters.grayscale}%) blur(${filters.blur}px) sepia(${filters.sepia}%) hue-rotate(${filters.hueRotate}deg) invert(${filters.invert}%) opacity(${filters.opacity}%)`;

  const handleDownload = async () => {
    try {
      await downloadFile(previewUrl, "repix-filtered.png");
      addToast("Downloaded filtered image", "success");
    } catch {
      addToast("Download failed", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Image Filters Editor</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Fine-tune 9+ adjustments or apply one-click presets in real time.
        </p>
      </div>

      {!previewUrl ? (
        <Dropzone onFilesSelected={(f) => setPreviewUrl(URL.createObjectURL(f))} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-ink-border bg-canvas-surface p-4 flex flex-col items-center justify-center gap-4">
            <img
              src={previewUrl}
              alt="Filtered preview"
              style={{ filter: filterStyle }}
              className="max-h-[460px] object-contain transition-all"
            />
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  onClick={() => setFilters(p.values)}
                  className="rounded-full border border-ink-border bg-canvas-low px-3 py-1 text-xs font-medium text-ink hover:border-primary"
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-ink-border bg-canvas-surface p-5 space-y-3.5 h-fit">
            {[
              { key: "brightness", label: "Brightness", min: 50, max: 150, unit: "%" },
              { key: "contrast", label: "Contrast", min: 50, max: 150, unit: "%" },
              { key: "saturate", label: "Saturation", min: 0, max: 200, unit: "%" },
              { key: "grayscale", label: "Grayscale", min: 0, max: 100, unit: "%" },
              { key: "sepia", label: "Sepia", min: 0, max: 100, unit: "%" },
              { key: "hueRotate", label: "Hue Rotate", min: 0, max: 360, unit: "°" },
              { key: "invert", label: "Invert", min: 0, max: 100, unit: "%" },
              { key: "opacity", label: "Opacity", min: 10, max: 100, unit: "%" },
              { key: "blur", label: "Blur", min: 0, max: 10, unit: "px" },
            ].map((item) => (
              <div key={item.key}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-ink">{item.label}</span>
                  <span className="font-mono text-ink-muted tabular-nums">
                    {filters[item.key]}{item.unit}
                  </span>
                </div>
                <input
                  type="range"
                  min={item.min}
                  max={item.max}
                  value={filters[item.key]}
                  onChange={(e) => setFilters((p) => ({ ...p, [item.key]: Number(e.target.value) }))}
                  className="w-full accent-primary"
                />
              </div>
            ))}

            <button
              onClick={() => {
                setFilters(INITIAL);
                addToast("Filters reset", "info");
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-ink-border py-2 text-xs font-semibold text-ink hover:bg-canvas-low"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset Filters
            </button>

            <button
              onClick={handleDownload}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              <Download className="h-4 w-4" /> Download Image
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
