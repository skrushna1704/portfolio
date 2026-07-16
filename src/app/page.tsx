import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { AboutTeaser } from "@/components/sections/about-teaser";
import { SkillsMatrix } from "@/components/sections/skills-matrix";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { GithubActivity } from "@/components/sections/github-activity";
import { Testimonials } from "@/components/sections/testimonials";
import { BlogTeaser } from "@/components/sections/blog-teaser";
import { ContactTeaser } from "@/components/sections/contact-teaser";
import { GsapReveal } from "@/components/motion/gsap-reveal";
import { personJsonLd } from "@/lib/seo";

const AiPlayground = dynamic(
  () => import("@/components/sections/ai-playground").then((m) => m.AiPlayground),
  {
    loading: () => (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="glass h-64 animate-pulse rounded-2xl" />
      </div>
    ),
  },
);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />
      <Hero />
      <GsapReveal>
        <Stats />
      </GsapReveal>
      <AboutTeaser />
      <GsapReveal>
        <SkillsMatrix />
      </GsapReveal>
      <FeaturedProjects />
      <AiPlayground />
      <GithubActivity />
      <Testimonials />
      <BlogTeaser />
      <ContactTeaser />
    </>
  );
}
