import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { AboutTeaser } from "@/components/sections/about-teaser";
import { SkillsMatrix } from "@/components/sections/skills-matrix";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { AiPlayground } from "@/components/sections/ai-playground";
import { GithubActivity } from "@/components/sections/github-activity";
import { BlogTeaser } from "@/components/sections/blog-teaser";
import { ContactTeaser } from "@/components/sections/contact-teaser";
import { personJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />
      <Hero />
      <Stats />
      <AboutTeaser />
      <SkillsMatrix />
      <FeaturedProjects />
      <AiPlayground />
      <GithubActivity />
      <BlogTeaser />
      <ContactTeaser />
    </>
  );
}
