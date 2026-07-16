import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedPosts } from "@/content/blog";
import { SITE } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/motion/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function BlogTeaser() {
  const posts = getFeaturedPosts(3);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Writing"
            title="Notes from the stack"
            description="Selected posts on Medium — MCP, auth, React, and performance."
          />
          <Button asChild variant="secondary">
            <Link href="/blog">All posts</Link>
          </Button>
        </div>
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {posts.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.05}>
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass gradient-border group flex h-full flex-col rounded-2xl p-5 transition hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-mono text-xs text-muted-foreground">
                  {post.publishedAt} · {post.readMinutes} min
                </p>
                <ArrowUpRight className="h-4 w-4 text-cyan" />
              </div>
              <h3 className="mt-3 text-base font-semibold text-foreground group-hover:text-gradient">
                {post.title}
              </h3>
              <div className="mt-auto flex flex-wrap gap-2 pt-4">
                {post.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
              <p className="mt-4 text-xs text-cyan">Read on Medium</p>
            </a>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        More on{" "}
        <a href={SITE.medium} className="text-cyan hover:underline" target="_blank" rel="noreferrer">
          Medium
        </a>
      </p>
    </section>
  );
}
