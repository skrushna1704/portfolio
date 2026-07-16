import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE } from "@/content/site";

type LogoProps = {
  variant?: "mark" | "full";
  className?: string;
  priority?: boolean;
};

export function Logo({ variant = "mark", className, priority }: LogoProps) {
  if (variant === "full") {
    return (
      <div className={cn("flex flex-col items-start gap-3", className)}>
        <Image
          src="/brand/logo.png"
          alt={`${SITE.name} logo`}
          width={280}
          height={280}
          priority={priority}
          className="h-auto w-48 md:w-64"
        />
      </div>
    );
  }

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex bg-transparent items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan",
        className,
      )}
      aria-label={`${SITE.name} home`}
    >
      <Image
        src="/brand/logo.png"
        alt={`${SITE.name} logo`}
        width={140}
        height={140}
        priority={priority}
        className="h-12 w-12 object-contain sm:h-14 sm:w-14"
      />
    </Link>
  );
}
