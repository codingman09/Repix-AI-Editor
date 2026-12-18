import { useState } from "react";
import { RefreshCw, Download } from "lucide-react";
import Dropzone from "../../components/common/Dropzone";
import { conversionService } from "../../services/conversionService";
import { useToast } from "../../context/ToastContext";

export default function FormatConverterPage() {
  const { addToast } = useToast();
  const [file, setFile] = useState(null);
  const [target, setTarget] = useState("webp");
  const [result, setResult] = useState(null);
  const [converting, setConverting] = useState(false);

  const handleConvert = async () => {
    if (!file) return;
    setConverting(true);
    try {
      const [res] = await conversionService.convertBatch([file], target, 90);
      setResult(res);
      addToast(`Converted to ${target.toUpperCase()} (mock)`, "success");
    } finally {
      setConverting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Standard Format Converter</h1>
        <p className="mt-1 text-sm text-ink-muted">Quickly convert single images between JPG, PNG, and WebP.</p>
      </div>

      {!file ? (
        <Dropzone onFilesSelected={(f) => { setFile(f); setResult(null); }} />
      ) : (
        <div className="rounded-xl border border-ink-border bg-canvas-surface p-6 max-w-xl space-y-4">
          <p className="text-sm font-semibold text-ink">{file.name}</p>
          <div>
            <label className="block text-xs text-ink-muted mb-1.5">Target Format</label>
            <div className="flex gap-2">
              {["jpg", "png", "webp"].map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setTarget(fmt)}
                  className={`rounded-lg px-4 py-2 text-xs font-mono font-semibold uppercase border ${
                    target === fmt
                      ? "border-primary bg-primary text-white"
                      : "border-ink-border bg-canvas-low text-ink"
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleConvert}
            disabled={converting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
          >
            <RefreshCw className={`h-4 w-4 ${converting ? "animate-spin" : ""}`} />
            {converting ? "Converting..." : `Convert to ${target.toUpperCase()}`}
          </button>

          {result && (
            <a
              href={result.previewUrl}
              download={result.convertedName}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-secondary py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" /> Download {result.convertedName}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
