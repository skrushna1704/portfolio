"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const MODELS = [
  { id: "gpt", label: "GPT", latency: "420ms", cost: "$", strength: "General reasoning" },
  { id: "claude", label: "Claude", latency: "510ms", cost: "$$", strength: "Long-context review" },
  { id: "oss", label: "OSS", latency: "280ms", cost: "¢", strength: "Fast specialized checks" },
] as const;

export function ModelRouterDemo() {
  const [active, setActive] = useState<(typeof MODELS)[number]["id"]>("gpt");
  const selected = MODELS.find((m) => m.id === active)!;

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Simulate multi-model orchestration — route work by strength, latency, and cost.
      </p>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Model router">
        {MODELS.map((model) => (
          <button
            key={model.id}
            type="button"
            role="tab"
            aria-selected={active === model.id}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition",
              active === model.id
                ? "border-transparent bg-brand-gradient text-black"
                : "border-white/10 text-muted-foreground hover:bg-white/5",
            )}
            onClick={() => setActive(model.id)}
          >
            {model.label}
          </button>
        ))}
      </div>
      <div className="glass rounded-xl p-4" role="tabpanel">
        <p className="text-sm font-medium text-foreground">Active route: {selected.label}</p>
        <dl className="mt-3 grid grid-cols-3 gap-3 text-xs text-muted-foreground">
          <div>
            <dt>Latency</dt>
            <dd className="mt-1 text-foreground">{selected.latency}</dd>
          </div>
          <div>
            <dt>Cost</dt>
            <dd className="mt-1 text-foreground">{selected.cost}</dd>
          </div>
          <div>
            <dt>Best for</dt>
            <dd className="mt-1 text-foreground">{selected.strength}</dd>
          </div>
        </dl>
        <p className="mt-4 font-mono text-xs text-cyan">
          orchestrator.route({"{"} task: &quot;validation&quot;, model: &quot;{selected.id}&quot; {"}"})
        </p>
      </div>
    </div>
  );
}
