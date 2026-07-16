import { ContactForm } from "@/components/contact/contact-form";
import { SITE } from "@/content/site";
import { SOCIAL } from "@/content/social";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact",
  description: "Get in touch with Shrikrushna Gaikwad.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">Contact</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Let&apos;s talk</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Prefer email or a quick call? Reach out directly or send a note below.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div className="space-y-4 text-sm">
          <p>
            <span className="text-muted-foreground">Email · </span>
            <a className="text-cyan hover:underline" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </p>
          <p>
            <span className="text-muted-foreground">Phone · </span>
            <a className="text-foreground hover:text-cyan" href={`tel:${SITE.phone}`}>
              {SITE.phone}
            </a>
          </p>
          <p>
            <span className="text-muted-foreground">Location · </span>
            {SITE.location}
          </p>
          <ul className="flex flex-wrap gap-4 pt-2">
            {SOCIAL.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-muted-foreground hover:text-cyan"
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass gradient-border rounded-2xl p-6">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
