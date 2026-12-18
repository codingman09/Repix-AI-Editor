import { useRef, useState } from "react";
import { UploadCloud, AlertCircle } from "lucide-react";
import { formatBytes } from "../../utils/formatters";

export default function Dropzone({
  onFilesSelected,
  multiple = false,
  maxSizeMB = 25,
  accept = "image/jpeg,image/png,image/webp,image/avif,image/gif,image/bmp,image/tiff,image/heic,image/heif",
  label = "Drag & drop your image here, or click to browse",
  sublabel,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const maxBytes = maxSizeMB * 1024 * 1024;

  const handleFiles = (fileList) => {
    setError("");
    const files = Array.from(fileList || []);
    if (!files.length) return;

    const oversized = files.find((f) => f.size > maxBytes);
    if (oversized) {
      setError(`"${oversized.name}" (${formatBytes(oversized.size)}) exceeds the ${maxSizeMB} MB limit.`);
      return;
    }

    onFilesSelected(multiple ? files : files[0]);
  };

  return (
    <div className="w-full">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
          isDragging
            ? "border-primary bg-primary-container/40"
            : "border-ink-border bg-canvas-surface hover:border-primary/60 hover:bg-canvas-low/50"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          accept={accept}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-primary">
          <UploadCloud className="h-6 w-6" />
        </div>
        <p className="text-sm font-semibold text-ink">{label}</p>
        <p className="mt-1 text-xs text-ink-muted font-mono">
          {sublabel || `Supports JPG, PNG, WebP • Max ${maxSizeMB} MB${multiple ? " per file" : ""}`}
        </p>
      </div>
      {error && (
        <div className="mt-2 flex items-center gap-2 rounded-lg bg-danger-container px-3 py-2 text-xs text-danger-onContainer">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
