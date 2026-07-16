import { TESTIMONIALS } from "@/content/testimonials";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/motion/section-heading";

export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <SectionHeading
          eyebrow="Testimonials"
          title="What collaborators notice"
          description="Placeholder quotes for layout — replace with permissioned names when ready."
        />
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {TESTIMONIALS.map((item, i) => (
          <Reveal key={item.role} delay={i * 0.06}>
            <figure className="glass gradient-border flex h-full flex-col rounded-2xl p-6">
              <blockquote className="text-sm leading-relaxed text-muted-foreground">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p className="text-sm font-medium text-foreground">{item.role}</p>
                <p className="font-mono text-xs text-cyan">{item.context}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
