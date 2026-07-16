import { getAllProjects } from "@/content/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Projects",
  description: "Devzy, Azisly.ai, LearnLoop, DocByInk — featured product work.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">Projects</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Selected work</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Case studies with problem, solution, architecture, challenges, and outcomes.
      </p>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
