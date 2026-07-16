import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { Badge } from "@/components/ui/badge";
import { MediaPlaceholder } from "@/components/projects/media-placeholder";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="glass gradient-border group block overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:shadow-glow"
    >
      {project.image ? (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10">
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>
      ) : (
        <MediaPlaceholder
          label={`${project.name} screenshot`}
          className="rounded-none border-0 border-b border-white/10"
        />
      )}

      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-foreground transition group-hover:text-gradient">
              {project.name}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{project.tagline}</p>
          </div>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-cyan opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.slice(0, 4).map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      </div>
    </Link>
  );
}
