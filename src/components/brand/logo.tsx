import Link from "next/link";
import { LogoMark } from "@/components/brand/logo-mark";
import { SITE } from "@/content/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "mark" | "full";
  className?: string;
  priority?: boolean;
};

export function Logo({ variant = "mark", className }: LogoProps) {
  if (variant === "full") {
    return (
      <div className={cn("flex flex-col items-center gap-3 text-center", className)}>
        <LogoMark className="h-28 w-28 sm:h-32 sm:w-32" title={SITE.name} />
        <div>
          <p className="text-xl font-semibold tracking-[0.18em] text-foreground sm:text-2xl">
            SHRIKRUSHNA
          </p>
          <div className="mt-2 flex items-center gap-3">
            <span className="h-px flex-1 bg-brand-gradient" />
            <p className="text-sm font-medium tracking-[0.35em] text-foreground">GAIKWAD</p>
            <span className="h-px flex-1 bg-brand-gradient" />
          </div>
          <p className="mt-3 font-mono text-xs text-cyan sm:text-sm">{SITE.tagline}</p>
        </div>
      </div>
    );
  }

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center rounded-md bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan",
        className,
      )}
      aria-label={`${SITE.name} home`}
    >
      <LogoMark className="h-12 w-12 sm:h-14 sm:w-14" title={SITE.name} />
    </Link>
  );
}
