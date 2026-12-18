import { useRef, useState } from "react";
import { Eraser, Brush, Undo2, Redo2, Trash2, Sparkles, Download } from "lucide-react";
import Dropzone from "../../components/common/Dropzone";
import { aiService } from "../../services/aiService";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export default function ObjectRemoverPage() {
  const { deductCredits } = useAuth();
  const { addToast } = useToast();
  const canvasRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [mode, setMode] = useState("brush");
  const [brushSize, setBrushSize] = useState(24);
  const [strokes, setStrokes] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [processing, setProcessing] = useState(false);

  const startDraw = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setIsDrawing(true);
    setStrokes((prev) => [...prev, { mode, size: brushSize, points: [{ x, y }] }]);
    setRedoStack([]);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.globalCompositeOperation = mode === "eraser" ? "destination-out" : "source-over";
    ctx.strokeStyle = "rgba(150, 9, 44, 0.55)";
    const current = strokes[strokes.length - 1];
    const last = current.points[current.points.length - 1];
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    current.points.push({ x, y });
  };

  const stopDraw = () => setIsDrawing(false);

  const clearCanvas = () => {
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    setStrokes([]);
    setRedoStack([]);
  };

  const handleUndo = () => {
    if (!strokes.length) return;
    const last = strokes[strokes.length - 1];
    setRedoStack((r) => [...r, last]);
    setStrokes((s) => s.slice(0, -1));
    addToast("Undo stroke", "info");
  };

  const handleRedo = () => {
    if (!redoStack.length) return;
    const item = redoStack[redoStack.length - 1];
    setStrokes((s) => [...s, item]);
    setRedoStack((r) => r.slice(0, -1));
    addToast("Redo stroke", "info");
  };

  const handleRemove = async () => {
    setProcessing(true);
    try {
      await aiService.removeObject(previewUrl, strokes);
      deductCredits(1);
      clearCanvas();
      addToast("Object removed (mock simulation)", "success");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">AI Object Remover</h1>
        <p className="mt-1 text-sm text-ink-muted">Brush over unwanted objects to erase them cleanly.</p>
      </div>

      {!previewUrl ? (
        <Dropzone onFilesSelected={(f) => setPreviewUrl(URL.createObjectURL(f))} />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 relative rounded-xl border border-ink-border bg-canvas-surface p-4 flex items-center justify-center overflow-hidden">
            <div className="relative inline-block">
              <img src={previewUrl} alt="Object remover" className="max-h-[460px] object-contain select-none" />
              <canvas
                ref={canvasRef}
                width={600}
                height={420}
                onMouseDown={startDraw}
                onMouseMove={draw}
                onMouseUp={stopDraw}
                onMouseLeave={stopDraw}
                className="absolute inset-0 h-full w-full cursor-crosshair"
              />
            </div>
          </div>

          <div className="rounded-xl border border-ink-border bg-canvas-surface p-5 space-y-4 h-fit">
            <div className="flex gap-2">
              <button
                onClick={() => setMode("brush")}
                className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold border ${
                  mode === "brush" ? "border-primary bg-primary text-white" : "border-ink-border text-ink"
                }`}
              >
                <Brush className="h-3.5 w-3.5" /> Brush
              </button>
              <button
                onClick={() => setMode("eraser")}
                className={`flex-1 flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold border ${
                  mode === "eraser" ? "border-primary bg-primary text-white" : "border-ink-border text-ink"
                }`}
              >
                <Eraser className="h-3.5 w-3.5" /> Eraser
              </button>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>Brush Size</span>
                <span className="font-mono">{brushSize}px</span>
              </div>
              <input
                type="range"
                min={6}
                max={64}
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button onClick={handleUndo} className="flex items-center justify-center gap-1 rounded-lg border border-ink-border py-2 text-xs hover:bg-canvas-low">
                <Undo2 className="h-3.5 w-3.5" /> Undo
              </button>
              <button onClick={handleRedo} className="flex items-center justify-center gap-1 rounded-lg border border-ink-border py-2 text-xs hover:bg-canvas-low">
                <Redo2 className="h-3.5 w-3.5" /> Redo
              </button>
              <button onClick={clearCanvas} className="flex items-center justify-center gap-1 rounded-lg border border-ink-border py-2 text-xs hover:bg-canvas-low">
                <Trash2 className="h-3.5 w-3.5" /> Clear
              </button>
            </div>

            <button
              onClick={handleRemove}
              disabled={processing}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              <Sparkles className="h-4 w-4" />
              {processing ? "Removing..." : "Remove Object (1 Credit)"}
            </button>

            <a
              href={previewUrl}
              download="repix-cleaned.png"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-secondary py-2.5 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" /> Download
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
