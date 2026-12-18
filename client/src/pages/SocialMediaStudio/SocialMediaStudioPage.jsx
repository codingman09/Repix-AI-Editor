import { useState } from "react";
import { Download, Upload, Trash2, AlignLeft, AlignCenter, AlignRight, Bold, Italic } from "lucide-react";
import { useToast } from "../../context/ToastContext";

const FORMATS = [
  { id: "ig-post", label: "Instagram Post", w: 1080, h: 1080, aspect: "aspect-square" },
  { id: "ig-story", label: "Instagram Story", w: 1080, h: 1920, aspect: "aspect-[9/16]" },
  { id: "yt-thumb", label: "YouTube Thumbnail", w: 1280, h: 720, aspect: "aspect-video" },
  { id: "li-post", label: "LinkedIn Post", w: 1200, h: 627, aspect: "aspect-[1.91/1]" },
  { id: "fb-cover", label: "Facebook Cover", w: 820, h: 312, aspect: "aspect-[2.6/1]" },
  { id: "pin", label: "Pinterest Pin", w: 1000, h: 1500, aspect: "aspect-[2/3]" },
];

const FONTS = [
  "Plus Jakarta Sans",
  "Arial",
  "Calibri",
  "Georgia",
  "Times New Roman",
  "Courier New",
  "Impact",
  "Verdana",
];

export default function SocialMediaStudioPage() {
  const { addToast } = useToast();
  const [format, setFormat] = useState(FORMATS[0]);
  const [headline, setHeadline] = useState("Summer Studio Drop");
  const [fontFamily, setFontFamily] = useState(FONTS[0]);
  const [fontSize, setFontSize] = useState(32);
  const [textColor, setTextColor] = useState("#FFFFFF");
  const [bgColor, setBgColor] = useState("#131114");
  const [textAlign, setTextAlign] = useState("center");
  const [isBold, setIsBold] = useState(true);
  const [isItalic, setIsItalic] = useState(false);
  const [bgImage, setBgImage] = useState("");

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBgImage(URL.createObjectURL(file));
    addToast("Image added to studio canvas", "success");
  };

  const handleExport = async () => {
    const canvas = document.createElement("canvas");
    canvas.width = format.w;
    canvas.height = format.h;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (bgImage) {
      await new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
          const x = (canvas.width - img.width * scale) / 2;
          const y = (canvas.height - img.height * scale) / 2;
          ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
          resolve();
        };
        img.onerror = resolve;
        img.src = bgImage;
      });
    }

    const scaledSize = Math.round(fontSize * (format.w / 448));
    ctx.fillStyle = textColor;
    ctx.font = `${isItalic ? "italic " : ""}${isBold ? "bold " : ""}${scaledSize}px "${fontFamily}", sans-serif`;
    ctx.textAlign = textAlign;
    ctx.textBaseline = "middle";
    const textX = textAlign === "left" ? 60 : textAlign === "right" ? canvas.width - 60 : canvas.width / 2;
    ctx.fillText(headline, textX, canvas.height / 2, canvas.width - 120);

    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `repix-${format.id}-${format.w}x${format.h}.png`;
    a.click();
    addToast(`Exported ${format.label} (${format.w}×${format.h})`, "success");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Social Media Design Studio</h1>
          <p className="mt-1 text-sm text-ink-muted">Upload your own image, customize typography &amp; colors, and export.</p>
        </div>
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover"
        >
          <Download className="h-4 w-4" /> Export Design
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Canvas */}
        <div className="lg:col-span-2 rounded-xl border border-ink-border bg-canvas-low p-6 flex flex-col items-center justify-center gap-3 min-h-[460px]">
          <div
            style={{
              backgroundColor: bgColor,
              backgroundImage: bgImage ? `url(${bgImage})` : undefined,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className={`relative w-full max-w-md ${format.aspect} rounded-lg shadow-sm border border-ink-border flex flex-col justify-center p-6 overflow-hidden transition-all`}
          >
            <p
              style={{
                color: textColor,
                fontSize: `${fontSize}px`,
                fontFamily,
                textAlign,
                fontWeight: isBold ? 700 : 400,
                fontStyle: isItalic ? "italic" : "normal",
              }}
              className="leading-tight break-words drop-shadow-sm"
            >
              {headline}
            </p>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            {format.label} • {format.w} × {format.h}px
          </span>
        </div>

        {/* Controls */}
        <div className="rounded-xl border border-ink-border bg-canvas-surface p-5 space-y-4 h-fit">
          <div>
            <p className="text-xs font-semibold text-ink mb-2">Platform Preset</p>
            <div className="grid grid-cols-2 gap-2">
              {FORMATS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFormat(f)}
                  className={`rounded-lg border px-2.5 py-2 text-left text-xs ${
                    format.id === f.id ? "border-primary bg-primary-container text-primary-onContainer font-semibold" : "border-ink-border text-ink"
                  }`}
                >
                  <p>{f.label}</p>
                  <p className="font-mono text-[10px] opacity-75">{f.w}×{f.h}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Upload Background Image */}
          <div>
            <p className="text-xs font-semibold text-ink mb-1.5">Canvas Image (All Formats)</p>
            <div className="flex gap-2">
              <label className="flex-1 cursor-pointer inline-flex items-center justify-center gap-2 rounded-lg border border-ink-border bg-canvas-low px-3 py-2 text-xs font-semibold text-ink hover:border-primary">
                <Upload className="h-3.5 w-3.5" />
                {bgImage ? "Replace Image" : "Upload Image"}
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
              {bgImage && (
                <button
                  onClick={() => setBgImage("")}
                  className="rounded-lg border border-ink-border px-2.5 py-2 text-ink-muted hover:text-danger"
                  title="Remove image"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink mb-1">Headline Text</label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full rounded-lg border border-ink-border bg-canvas px-3 py-2 text-sm"
            />
          </div>

          {/* Font Family & Style */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Font Family</label>
              <select
                value={fontFamily}
                onChange={(e) => setFontFamily(e.target.value)}
                className="w-full rounded-lg border border-ink-border bg-canvas px-2.5 py-2 text-xs"
              >
                {FONTS.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Font Size (6–120px)</label>
              <input
                type="number"
                min={6}
                max={120}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value) || 6)}
                className="w-full rounded-lg border border-ink-border bg-canvas px-2.5 py-2 text-xs font-mono"
              />
            </div>
          </div>

          {/* Alignment & Bold/Italic */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-1">
              {[
                { id: "left", icon: AlignLeft },
                { id: "center", icon: AlignCenter },
                { id: "right", icon: AlignRight },
              ].map((a) => (
                <button
                  key={a.id}
                  onClick={() => setTextAlign(a.id)}
                  className={`rounded-md border p-1.5 ${
                    textAlign === a.id ? "border-primary bg-primary-container text-primary" : "border-ink-border text-ink"
                  }`}
                >
                  <a.icon className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => setIsBold((v) => !v)}
                className={`rounded-md border p-1.5 ${isBold ? "border-primary bg-primary-container text-primary" : "border-ink-border text-ink"}`}
              >
                <Bold className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setIsItalic((v) => !v)}
                className={`rounded-md border p-1.5 ${isItalic ? "border-primary bg-primary-container text-primary" : "border-ink-border text-ink"}`}
              >
                <Italic className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Unlimited Color Pickers */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Text Color</label>
              <div className="flex items-center gap-2 rounded-lg border border-ink-border bg-canvas px-2 py-1.5">
                <input
                  type="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                  className="h-6 w-8 cursor-pointer border-0 bg-transparent p-0"
                />
                <span className="font-mono text-[11px] uppercase text-ink-muted">{textColor}</span>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">Background Color</label>
              <div className="flex items-center gap-2 rounded-lg border border-ink-border bg-canvas px-2 py-1.5">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-6 w-8 cursor-pointer border-0 bg-transparent p-0"
                />
                <span className="font-mono text-[11px] uppercase text-ink-muted">{bgColor}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
