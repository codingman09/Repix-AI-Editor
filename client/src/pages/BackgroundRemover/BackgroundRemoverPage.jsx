import { useState } from "react";
import { Scissors, Download, RotateCcw, Loader2 } from "lucide-react";
import Dropzone from "../../components/common/Dropzone";
import BeforeAfterSlider from "../../components/tools/BeforeAfterSlider";
import { aiService } from "../../services/aiService";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { downloadFile } from "../../utils/formatters";

export default function BackgroundRemoverPage() {
  const { deductCredits } = useAuth();
  const { addToast } = useToast();
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [processing, setProcessing] = useState(false);

  const handleFile = (f) => {
    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));
    setResultUrl("");
  };

  const handleProcess = async () => {
    if (!file) return;
    setProcessing(true);
    try {
      const res = await aiService.removeBackground(file);
      setResultUrl(res.processedUrl);
      deductCredits(1);
      addToast("Background removed!", "success");
    } catch (err) {
      addToast(err.message || "Background removal failed", "error");
    } finally {
      setProcessing(false);
    }
  };

  const handleDownload = async () => {
    try {
      const baseName = (file?.name || "image").replace(/\.[^/.]+$/, "");
      await downloadFile(resultUrl || previewUrl, `repix-nobg-${baseName}.png`);
      addToast("Downloaded PNG to your device", "success");
    } catch {
      addToast("Download failed", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">AI Background Remover</h1>
        <p className="mt-1 text-sm text-ink-muted">
          Upload an image to isolate the subject with a transparent background.
        </p>
      </div>

      {!previewUrl ? (
        <Dropzone onFilesSelected={handleFile} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {resultUrl ? (
              <BeforeAfterSlider beforeUrl={previewUrl} afterUrl={resultUrl} afterLabel="Transparent (Mock)" />
            ) : (
              <div className="overflow-hidden rounded-xl border border-ink-border bg-canvas-surface p-4">
                <img src={previewUrl} alt="Preview" className="mx-auto max-h-[460px] object-contain" />
              </div>
            )}
          </div>

          <div className="rounded-xl border border-ink-border bg-canvas-surface p-5 space-y-4 h-fit">
            <h2 className="font-display text-base font-semibold text-ink">Controls</h2>
            <p className="text-xs text-ink-muted font-mono">File: {file?.name}</p>

            <button
              onClick={handleProcess}
              disabled={processing}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition disabled:opacity-60"
            >
              {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Scissors className="h-4 w-4" />}
              {processing ? "Removing Background..." : "Remove Background (1 Credit)"}
            </button>

            {resultUrl && (
              <button
                onClick={handleDownload}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-secondary py-2.5 text-sm font-semibold text-white hover:opacity-90 transition"
              >
                <Download className="h-4 w-4" /> Download PNG
              </button>
            )}

            <button
              onClick={() => {
                setFile(null);
                setPreviewUrl("");
                setResultUrl("");
              }}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-ink-border py-2 text-xs font-semibold text-ink hover:bg-canvas-low"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Upload Another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
