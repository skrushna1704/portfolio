import Link from "next/link";
import { ABOUT } from "@/content/about";
import { EXPERIENCE } from "@/content/experience";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/motion/section-heading";
import { Button } from "@/components/ui/button";

export function AboutTeaser() {
  const recent = EXPERIENCE.slice(0, 2);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="About"
          title="Full stack products — with AI in the mix"
          description={ABOUT.intro}
        />
      </Reveal>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <ul className="space-y-3">
            {ABOUT.focus.map((item) => (
              <li
                key={item}
                className="glass rounded-xl border border-white/5 px-4 py-3 text-sm text-muted-foreground"
              >
                <span className="mr-2 text-cyan">▹</span>
                {item}
              </li>
            ))}
          </ul>
          <Button asChild variant="secondary" className="mt-6">
            <Link href="/about">More about me</Link>
          </Button>
        </Reveal>
        <Reveal delay={0.08}>
          <ol className="relative space-y-6 border-l border-white/10 pl-6">
            {recent.map((role) => (
              <li key={`${role.company}-${role.title}`} className="relative">
                <div className="absolute -left-[1.9rem] mt-1.5 h-3 w-3 rounded-full bg-brand-gradient" />
                <p className="font-mono text-xs text-cyan">
                  {role.start} — {role.end}
                </p>
                <p className="mt-1 font-medium text-foreground">
                  {role.title} · {role.company}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{role.bullets[0]}</p>
              </li>
            ))}
          </ol>
          <Button asChild variant="outline" className="mt-6">
            <Link href="/experience">Full experience</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
