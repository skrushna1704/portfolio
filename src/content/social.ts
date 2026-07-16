import { SITE } from "@/content/site";

export const SOCIAL = [
  { label: "GitHub", href: SITE.github },
  { label: "LinkedIn", href: SITE.linkedin },
  { label: "X", href: SITE.twitter },
  { label: "Medium", href: SITE.medium },
  { label: "Email", href: `mailto:${SITE.email}` },
  { label: "Resume", href: SITE.resume },
] as const;
