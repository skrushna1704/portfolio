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
          width={320}
          height={280}
          priority={priority}
          className="h-auto w-56 bg-transparent md:w-72"
        />
      </div>
    );
  }

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded-md",
        className,
      )}
      aria-label={`${SITE.name} home`}
    >
      <Image
        src="/brand/logo.png"
        alt={`${SITE.name} logo`}
        width={180}
        height={157}
        priority={priority}
        className="h-14 w-auto bg-transparent object-contain sm:h-16"
      />
    </Link>
  );
}
