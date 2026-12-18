import { useState } from "react";

export default function BeforeAfterSlider({ beforeUrl, afterUrl, beforeLabel = "Original", afterLabel = "Processed" }) {
  const [position, setPosition] = useState(50);

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-ink-border bg-canvas-surface select-none">
      <div className="relative aspect-[16/10] w-full checkerboard-bg">
        <img
          src={afterUrl}
          alt={afterLabel}
          className="absolute inset-0 h-full w-full object-contain"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeUrl}
            alt={beforeLabel}
            className="h-full w-full object-contain bg-canvas-low"
          />
        </div>

        {/* Divider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-primary shadow-sm pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-xs font-bold shadow">
            ↔
          </div>
        </div>

        <span className="absolute top-3 left-3 rounded bg-sidebar/80 px-2 py-0.5 text-[11px] font-mono text-white">
          {beforeLabel}
        </span>
        <span className="absolute top-3 right-3 rounded bg-secondary/90 px-2 py-0.5 text-[11px] font-mono text-white">
          {afterLabel}
        </span>
      </div>

      <div className="border-t border-ink-border bg-canvas-low px-4 py-2 flex items-center gap-3">
        <span className="text-xs text-ink-muted font-mono">Compare</span>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-full accent-primary cursor-pointer"
        />
        <span className="text-xs font-mono text-ink tabular-nums w-10 text-right">{position}%</span>
      </div>
    </div>
  );
}
