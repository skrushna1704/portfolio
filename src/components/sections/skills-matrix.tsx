import { SKILL_GROUPS } from "@/content/skills";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/motion/section-heading";

export function SkillsMatrix() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="Skills"
          title="A stack for full-stack delivery and AI features"
          description="Frontend, backend, databases, and cloud — plus AI / LLM work from production products."
        />
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, i) => (
          <Reveal key={group.name} delay={i * 0.04}>
            <div className="glass gradient-border h-full rounded-2xl p-5">
              <h3 className="text-sm font-semibold tracking-wide text-foreground">{group.name}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
