import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/projects/media-placeholder";

export function CaseStudy({ project }: { project: Project }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">Case study</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground">{project.name}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{project.tagline}</p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {project.liveUrl ? (
          <Button asChild className="w-full sm:w-auto">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live demo
            </a>
          </Button>
        ) : (
          <Button disabled variant="secondary" className="w-full sm:w-auto">
            Live demo · soon
          </Button>
        )}
        {project.githubUrl ? (
          <Button asChild variant="outline" className="w-full sm:w-auto">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
        ) : (
          <Button disabled variant="outline" className="w-full sm:w-auto">
            GitHub · private / soon
          </Button>
        )}
        <Button asChild variant="ghost" className="w-full sm:w-auto">
          <Link href="/projects">All projects</Link>
        </Button>
      </div>

      <div className="glass gradient-border mt-10 overflow-hidden rounded-2xl p-2">
        {project.image ? (
          <div className="relative aspect-video overflow-hidden rounded-xl">
            <Image
              src={project.image}
              alt={`${project.name} screenshot`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        ) : (
          <MediaPlaceholder label={`${project.name} — screenshot coming soon`} />
        )}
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
          <section key={label} className="scroll-mt-28">
            <h2 className="text-xl font-semibold text-foreground">{label}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{body}</p>
          </section>
        ))}

        <section className="scroll-mt-28">
          <h2 className="text-xl font-semibold text-foreground">Tech stack</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        </section>

        <section className="scroll-mt-28">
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
