import { useState } from "react";
import { Sparkles, Download } from "lucide-react";
import Dropzone from "../../components/common/Dropzone";
import BeforeAfterSlider from "../../components/tools/BeforeAfterSlider";
import { aiService } from "../../services/aiService";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function ImageEnhancerPage() {
  const { deductCredits } = useAuth();
  const { addToast } = useToast();
  const [previewUrl, setPreviewUrl] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [scale, setScale] = useState("2x");
  const [denoise, setDenoise] = useState(true);
  const [sharpen, setSharpen] = useState(true);
  const [processing, setProcessing] = useState(false);

  const handleEnhance = async () => {
    setProcessing(true);
    try {
      const res = await aiService.enhanceImage(previewUrl, { scale, denoise, sharpen });
      setResultUrl(res.processedUrl);
      deductCredits(1);
      addToast(`Enhanced ${scale} (mock simulation)`, "success");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">AI Image Enhancer & Upscaler</h1>
        <p className="mt-1 text-sm text-ink-muted">Upscale resolution 2x or 4x while reducing blur and noise.</p>
      </div>

      {!previewUrl ? (
        <Dropzone onFilesSelected={(f) => { setPreviewUrl(URL.createObjectURL(f)); setResultUrl(""); }} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {resultUrl ? (
              <BeforeAfterSlider beforeUrl={previewUrl} afterUrl={resultUrl} afterLabel={`Enhanced ${scale}`} />
            ) : (
              <div className="rounded-xl border border-ink-border bg-canvas-surface p-4 flex justify-center">
                <img src={previewUrl} alt="Enhance preview" className="max-h-[460px] object-contain" />
              </div>
            )}
          </div>

          <div className="rounded-xl border border-ink-border bg-canvas-surface p-5 space-y-4 h-fit">
            <div>
              <p className="text-xs font-semibold text-ink mb-2">Upscale Factor</p>
              <div className="grid grid-cols-2 gap-2">
                {["2x", "4x"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setScale(s)}
                    className={`rounded-lg py-2 text-xs font-mono font-semibold border ${
                      scale === s ? "border-primary bg-primary text-white" : "border-ink-border text-ink"
                    }`}
                  >
                    {s} Upscale
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between text-xs font-medium text-ink">
              <span>Blur & Noise Reduction</span>
              <input type="checkbox" checked={denoise} onChange={(e) => setDenoise(e.target.checked)} className="accent-primary" />
            </label>
            <label className="flex items-center justify-between text-xs font-medium text-ink">
              <span>Detail Sharpening</span>
              <input type="checkbox" checked={sharpen} onChange={(e) => setSharpen(e.target.checked)} className="accent-primary" />
            </label>

            <button
              onClick={handleEnhance}
              disabled={processing}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              <Sparkles className="h-4 w-4" />
              {processing ? "Enhancing..." : "Enhance Image (1 Credit)"}
            </button>

            {resultUrl && (
              <a
                href={resultUrl}
                download={`repix-enhanced-${scale}.png`}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-secondary py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" /> Download
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
