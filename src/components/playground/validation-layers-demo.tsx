"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const LAYERS = [
  { name: "Architecture", score: 92 },
  { name: "Compliance", score: 88 },
  { name: "Security", score: 95 },
  { name: "Performance", score: 84 },
  { name: "Quality", score: 90 },
  { name: "UX", score: 86 },
] as const;

export function ValidationLayersDemo() {
  const [active, setActive] = useState(0);
  const layer = LAYERS[active];

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Devzy-inspired 6-layer validation visualizer — scan dimensions like a CI gate.
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        {LAYERS.map((item, index) => (
          <button
            key={item.name}
            type="button"
            className={cn(
              "rounded-xl border px-3 py-3 text-left transition",
              active === index
                ? "border-cyan/40 bg-cyan/10"
                : "border-white/10 hover:bg-white/5",
            )}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium">{item.name}</span>
              <span className="font-mono text-xs text-cyan">{item.score}</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-brand-gradient transition-all"
                style={{ width: `${item.score}%` }}
              />
            </div>
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        Focused layer: <span className="text-foreground">{layer.name}</span> — score{" "}
        <span className="text-cyan">{layer.score}</span>/100
      </p>
    </div>
  );
}
