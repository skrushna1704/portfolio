"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

function mockStructured(prompt: string) {
  const topic = prompt.trim() || "code review";
  return {
    intent: "structured_extraction",
    topic,
    entities: topic.split(/\s+/).slice(0, 5),
    confidence: 0.91,
    schema: {
      type: "object",
      required: ["summary", "risks", "actions"],
    },
    output: {
      summary: `Structured view of “${topic}” for downstream tooling.`,
      risks: ["Ambiguous requirements", "Missing evaluation criteria"],
      actions: ["Normalize inputs", "Run EVALS suite", "Emit JSON for CI"],
    },
  };
}

export function StructuredOutputDemo() {
  const [prompt, setPrompt] = useState(
    "Validate this PR for security, compliance, and UX regressions",
  );
  const [submitted, setSubmitted] = useState(prompt);
  const result = useMemo(() => mockStructured(submitted), [submitted]);

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Local mock — prompt in, structured JSON out. No API key required.
      </p>
      <Textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} aria-label="Prompt" />
      <Button type="button" onClick={() => setSubmitted(prompt)}>
        Generate structured output
      </Button>
      <pre className="max-h-72 overflow-auto rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs text-cyan">
        {JSON.stringify(result, null, 2)}
      </pre>
    </div>
  );
}
