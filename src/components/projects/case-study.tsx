import Link from "next/link";
import type { Project } from "@/content/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function CaseStudy({ project }: { project: Project }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">Case study</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground">{project.name}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{project.tagline}</p>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.liveUrl ? (
          <Button asChild>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live demo
            </a>
          </Button>
        ) : (
          <Button disabled variant="secondary">
            Live demo · soon
          </Button>
        )}
        {project.githubUrl ? (
          <Button asChild variant="outline">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
        ) : (
          <Button disabled variant="outline">
            GitHub · private / soon
          </Button>
        )}
        <Button asChild variant="ghost">
          <Link href="/projects">All projects</Link>
        </Button>
      </div>

      <div className="glass gradient-border mt-10 flex aspect-video items-center justify-center rounded-2xl">
        <p className="text-sm text-muted-foreground">Screenshot placeholder</p>
      </div>

      <div className="mt-10 space-y-8">
        {(
          [
            ["Problem", project.problem],
            ["Solution", project.solution],
            ["Architecture", project.architecture],
            ["Outcome", project.outcome],
          ] as const
        ).map(([label, body]) => (
          <section key={label}>
            <h2 className="text-xl font-semibold text-foreground">{label}</h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">{body}</p>
          </section>
        ))}

        <section>
          <h2 className="text-xl font-semibold text-foreground">Tech stack</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground">Challenges</h2>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            {project.challenges.map((c) => (
              <li key={c} className="flex gap-2">
                <span className="text-cyan">▹</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
