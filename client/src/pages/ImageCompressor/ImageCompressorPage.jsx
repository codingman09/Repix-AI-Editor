import { useState } from "react";
import { Minimize2, Download, RotateCcw } from "lucide-react";
import Dropzone from "../../components/common/Dropzone";
import { imageService } from "../../services/imageService";
import { formatBytes } from "../../utils/formatters";
import { useToast } from "../../context/ToastContext";

export default function ImageCompressorPage() {
  const { addToast } = useToast();
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [quality, setQuality] = useState(75);
  const [result, setResult] = useState(null);
  const [processing, setProcessing] = useState(false);

  const handleFile = (f) => {
    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));
    setResult(null);
  };

  const handleCompress = async () => {
    if (!file) return;
    setProcessing(true);
    try {
      const res = await imageService.compressImage(previewUrl, { quality, originalSize: file.size });
      setResult(res);
      addToast(`Compressed! Saved ${res.savedPercent}%`, "success");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Image Compressor</h1>
        <p className="mt-1 text-sm text-ink-muted">Reduce file size while preserving visual clarity.</p>
      </div>

      {!previewUrl ? (
        <Dropzone onFilesSelected={handleFile} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-ink-border bg-canvas-surface p-4 flex items-center justify-center">
            <img src={previewUrl} alt="Compress preview" className="max-h-[460px] object-contain" />
          </div>

          <div className="rounded-xl border border-ink-border bg-canvas-surface p-5 space-y-5 h-fit">
            <div>
              <div className="flex justify-between text-xs font-medium mb-2">
                <span>Quality</span>
                <span className="font-mono font-semibold tabular-nums">{quality}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            <div className="rounded-lg bg-canvas-low p-3 space-y-1.5 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-ink-muted">Original:</span>
                <span>{formatBytes(file?.size)}</span>
              </div>
              {result && (
                <div className="flex justify-between text-success font-semibold">
                  <span>Compressed:</span>
                  <span>{formatBytes(result.compressedSize)} (-{result.savedPercent}%)</span>
                </div>
              )}
            </div>

            <button
              onClick={handleCompress}
              disabled={processing}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              <Minimize2 className="h-4 w-4" />
              {processing ? "Compressing..." : "Compress Image"}
            </button>

            {result && (
              <a
                href={previewUrl}
                download={`compressed-${file?.name}`}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-secondary py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" /> Download
              </a>
            )}

            <button
              onClick={() => {
                setFile(null);
                setPreviewUrl("");
                setResult(null);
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
