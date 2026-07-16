import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/content/site";
import { LazyThreeHero } from "@/components/three/lazy-three";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-36 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-aurora" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-mono text-sm text-cyan">{SITE.tagline}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            <span className="block text-gradient">{SITE.name}</span>
            <span className="mt-4 block max-w-xl text-2xl font-medium text-foreground sm:text-3xl">
              {SITE.headline}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {SITE.subheadline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/projects">
                View projects <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/contact">Hire me</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={SITE.resume} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">{SITE.location}</p>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="glass gradient-border relative overflow-hidden rounded-3xl p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/profile.png"
                alt={`${SITE.name} portrait`}
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 90vw, 400px"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/50 to-transparent p-5">
                <p className="text-sm font-medium">{SITE.name}</p>
                <p className="font-mono text-xs text-cyan">{SITE.title}</p>
              </div>
            </div>
          </div>
          <div className="mt-4 hidden md:block">
            <LazyThreeHero />
          </div>
        </div>
      </div>
    </section>
  );
}
