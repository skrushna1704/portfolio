import Image from "next/image";
import { ABOUT } from "@/content/about";
import { SITE } from "@/content/site";
import { createMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";

export const metadata = createMetadata({
  title: "About",
  description: ABOUT.intro,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">About</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">{SITE.name}</h1>
      <p className="mt-2 font-mono text-sm text-cyan">{SITE.tagline}</p>

      <div className="mt-10 grid gap-10 md:grid-cols-[200px_1fr]">
        <div className="relative mx-auto aspect-[4/5] w-48 overflow-hidden rounded-2xl border border-white/10 md:w-full">
          <Image
            src="/images/profile.webp"
            alt={`${SITE.name} portrait`}
            fill
            className="object-cover object-top"
            sizes="200px"
          />
        </div>
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p className="text-foreground">{ABOUT.intro}</p>
          <ul className="space-y-2">
            {ABOUT.focus.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-cyan">▹</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-xl font-semibold">Education</h2>
        <p className="mt-2 text-foreground">{ABOUT.education.degree}</p>
        <p className="text-sm text-muted-foreground">{ABOUT.education.school}</p>
        <p className="mt-1 font-mono text-sm text-cyan">CGPA {ABOUT.education.cgpa}</p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Collaboration</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ABOUT.collaboration.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Interests</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ABOUT.interests.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      </section>
    </div>
  );
}
