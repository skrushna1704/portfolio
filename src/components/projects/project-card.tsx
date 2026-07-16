import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { Badge } from "@/components/ui/badge";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="glass gradient-border group block rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-foreground group-hover:text-gradient">
            {project.name}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">{project.tagline}</p>
        </div>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-cyan opacity-70 transition group-hover:opacity-100" />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.slice(0, 4).map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
    </Link>
  );
}
