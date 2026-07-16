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
          src="/brand/logo.png?v=dark-transparent"
          alt={`${SITE.name} logo`}
          width={320}
          height={272}
          priority={priority}
          className="h-auto w-56 bg-transparent md:w-72"
          unoptimized
        />
      </div>
    );
  }

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
        className,
      )}
      aria-label={`${SITE.name} home`}
    >
      <Image
        src="/brand/logo.png?v=dark-transparent"
        alt={`${SITE.name} logo`}
        width={140}
        height={120}
        priority={priority}
        className="h-14 w-auto max-w-[9rem] bg-transparent object-contain sm:h-16 sm:max-w-[10rem]"
        unoptimized
      />
    </Link>
  );
}
