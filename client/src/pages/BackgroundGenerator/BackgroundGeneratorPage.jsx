import { useState } from "react";
import { Wand2, Download } from "lucide-react";
import { aiService } from "../../services/aiService";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

const STYLES = ["Studio Minimal", "Nature Outdoor", "Neon Cyberpunk", "Luxury Marble"];
const EXAMPLES = [
  "Minimalist sunlit marble podium with soft shadows",
  "Clean pastel studio backdrop with soft rim lighting",
  "Modern wooden desk near a bright window",
];

export default function BackgroundGeneratorPage() {
  const { deductCredits } = useAuth();
  const { addToast } = useToast();
  const [prompt, setPrompt] = useState(EXAMPLES[0]);
  const [style, setStyle] = useState(STYLES[0]);
  const [variations, setVariations] = useState([]);
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setGenerating(true);
    try {
      const res = await aiService.generateBackground(prompt, style);
      setVariations(res.variations);
      deductCredits(2);
      addToast("Generated 4 background variations (mock)", "success");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">AI Background Generator</h1>
        <p className="mt-1 text-sm text-ink-muted">Describe a scene and generate custom studio backgrounds.</p>
      </div>

      <form onSubmit={handleGenerate} className="rounded-xl border border-ink-border bg-canvas-surface p-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-ink mb-1.5">Prompt</label>
          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full rounded-lg border border-ink-border bg-canvas p-3 text-sm focus:border-primary focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              type="button"
              key={ex}
              onClick={() => setPrompt(ex)}
              className="rounded-full border border-ink-border bg-canvas-low px-3 py-1 text-[11px] text-ink-muted hover:text-ink"
            >
              {ex}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {STYLES.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() => setStyle(s)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold border ${
                  style === s ? "border-primary bg-primary text-white" : "border-ink-border text-ink"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={generating}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
          >
            <Wand2 className="h-4 w-4" />
            {generating ? "Generating..." : "Generate (2 Credits)"}
          </button>
        </div>
      </form>

      {variations.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {variations.map((url, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-xl border border-ink-border bg-canvas-surface">
              <img src={url} alt={`Variation ${idx + 1}`} className="h-52 w-full object-cover" />
              <a
                href={url}
                download={`repix-bg-${idx + 1}.jpg`}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-sidebar/90 px-3 py-1.5 text-xs font-semibold text-white"
              >
                <Download className="h-3.5 w-3.5" /> Save
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
