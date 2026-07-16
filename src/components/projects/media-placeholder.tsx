import { cn } from "@/lib/utils";

export function MediaPlaceholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/50",
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(0,229,255,0.2), transparent 45%, rgba(170,0,255,0.18)), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 24px 24px, 24px 24px",
        }}
        aria-hidden
      />
      <div className="shimmer absolute inset-0 opacity-40" aria-hidden />
      <div className="relative px-4 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">Preview</p>
        <p className="mt-2 text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
