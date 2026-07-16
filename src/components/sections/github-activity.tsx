import Link from "next/link";
import { GITHUB_ACTIVITY } from "@/content/github";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/motion/section-heading";
import { cn } from "@/lib/utils";

export function GithubActivity() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="GitHub"
          title="Activity snapshot"
          description="Static showcase for v1 — live API wiring can replace this later."
        />
      </Reveal>
      <Reveal delay={0.05}>
        <div className="glass gradient-border mt-10 rounded-2xl p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">@{GITHUB_ACTIVITY.username}</p>
              <div className="mt-3 flex flex-wrap gap-6 text-sm">
                <p>
                  <span className="text-2xl font-semibold text-foreground">
                    {GITHUB_ACTIVITY.summary.publicRepos}
                  </span>
                  <span className="ml-2 text-muted-foreground">repos</span>
                </p>
                <p>
                  <span className="text-2xl font-semibold text-foreground">
                    {GITHUB_ACTIVITY.summary.contributionsYear}
                  </span>
                  <span className="ml-2 text-muted-foreground">contribs / yr</span>
                </p>
                <p>
                  <span className="text-2xl font-semibold text-foreground">
                    {GITHUB_ACTIVITY.summary.streakDays}
                  </span>
                  <span className="ml-2 text-muted-foreground">day streak</span>
                </p>
              </div>
            </div>
            <Link
              href={GITHUB_ACTIVITY.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-cyan hover:underline"
            >
              Open GitHub
            </Link>
          </div>

          <div
            className="mt-6 flex gap-1 overflow-x-auto pb-2"
            aria-label="Contribution heatmap mock"
          >
            {GITHUB_ACTIVITY.weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-1">
                {week.map((level, di) => (
                  <div
                    key={di}
                    className={cn(
                      "h-2.5 w-2.5 rounded-[2px]",
                      level === 0 && "bg-white/5",
                      level === 1 && "bg-cyan/20",
                      level === 2 && "bg-cyan/40",
                      level === 3 && "bg-blue/60",
                      level === 4 && "bg-purple/80",
                    )}
                  />
                ))}
              </div>
            ))}
          </div>

          <ul className="mt-8 grid gap-3 md:grid-cols-3">
            {GITHUB_ACTIVITY.pinned.map((repo) => (
              <li key={repo.name}>
                <Link
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-white/10 bg-black/40 p-4 transition hover:border-cyan/30"
                >
                  <p className="font-medium text-foreground">{repo.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{repo.description}</p>
                  <p className="mt-3 font-mono text-xs text-cyan">
                    {repo.language} · ★ {repo.stars}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
