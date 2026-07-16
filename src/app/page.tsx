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
      <GsapReveal>
        <AboutTeaser />
      </GsapReveal>
      <GsapReveal>
        <SkillsMatrix />
      </GsapReveal>
      <GsapReveal>
        <FeaturedProjects />
      </GsapReveal>
      <GithubActivity />
      <GsapReveal>
        <Testimonials />
      </GsapReveal>
      <GsapReveal>
        <BlogTeaser />
      </GsapReveal>
      <GsapReveal>
        <ContactTeaser />
      </GsapReveal>
    </>
  );
}
