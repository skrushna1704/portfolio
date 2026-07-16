import Link from "next/link";
import { SITE } from "@/content/site";
import { SOCIAL } from "@/content/social";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium text-foreground">{SITE.name}</p>
          <p className="mt-1 font-mono text-xs text-cyan">{SITE.tagline}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
        <ul className="flex flex-wrap gap-4">
          {SOCIAL.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-cyan"
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
