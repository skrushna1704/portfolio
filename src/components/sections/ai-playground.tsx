"use client";

import { useState } from "react";
import { StructuredOutputDemo } from "@/components/playground/structured-output-demo";
import { ModelRouterDemo } from "@/components/playground/model-router-demo";
import { ValidationLayersDemo } from "@/components/playground/validation-layers-demo";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/motion/section-heading";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "structured", label: "Structured output", node: <StructuredOutputDemo /> },
  { id: "router", label: "Model router", node: <ModelRouterDemo /> },
  { id: "layers", label: "Validation layers", node: <ValidationLayersDemo /> },
] as const;

export function AiPlayground() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("structured");
  const active = TABS.find((t) => t.id === tab)!;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="AI Playground"
          title="Interactive demos — no API keys"
          description="Touch the same ideas behind Devzy: structured outputs, multi-model routing, and layered validation."
        />
      </Reveal>
      <Reveal delay={0.06}>
        <div className="glass gradient-border mt-10 rounded-2xl p-4 sm:p-6">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="AI playground demos">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition",
                  tab === item.id
                    ? "bg-white/10 text-foreground"
                    : "text-muted-foreground hover:bg-white/5",
                )}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-6" role="tabpanel">
            {active.node}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
