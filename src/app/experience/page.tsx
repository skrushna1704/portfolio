import { EXPERIENCE } from "@/content/experience";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Experience",
  description: "Career timeline — Devzy.ai and Enterprise Minds.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">Experience</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Career timeline</h1>
      <p className="mt-3 text-muted-foreground">
        Full-stack delivery across enterprise platforms — and AI full-stack work on production AI products.
      </p>

      <ol className="relative mt-12 space-y-12 border-l border-white/10 pl-6">
        {EXPERIENCE.map((role) => (
          <li key={`${role.company}-${role.title}-${role.start}`} className="relative">
            <div className="absolute -left-[1.9rem] mt-1.5 h-3 w-3 rounded-full bg-brand-gradient shadow-[0_0_12px_rgba(0,229,255,0.45)]" />
            <p className="font-mono text-xs text-cyan">
              {role.start} — {role.end} · {role.location}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">
              {role.title}
            </h2>
            <p className="text-muted-foreground">{role.company}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {role.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="text-cyan">▹</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
