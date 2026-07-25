import { ContactForm } from "@/components/contact/contact-form";
import { SITE } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/motion/section-heading";

export function ContactTeaser() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something production-grade"
            description="Open to full-stack and AI-capable roles, product collaborations, and consulting."
          />
          <dl className="mt-8 space-y-3 text-sm">
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd>
                <a className="text-cyan hover:underline" href={`mailto:${SITE.email}`}>
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Phone</dt>
              <dd>
                <a className="text-foreground hover:text-cyan" href={`tel:${SITE.phone}`}>
                  {SITE.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Location</dt>
              <dd className="text-foreground">{SITE.location}</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="glass gradient-border rounded-2xl p-6">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
