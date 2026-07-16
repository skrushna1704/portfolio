import { ArrowUpRight } from "lucide-react";
import { MEDIUM_POSTS } from "@/content/blog";
import { SITE } from "@/content/site";
import { Badge } from "@/components/ui/badge";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Blog",
  description: "Writing on Medium — AI, React, auth, and performance.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">Blog</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Medium showcase</h1>
      <p className="mt-3 text-muted-foreground">
        Posts live on Medium. I&apos;ll add more over time —{" "}
        <a href={SITE.medium} className="text-cyan hover:underline" target="_blank" rel="noreferrer">
          follow on Medium
        </a>
        .
      </p>
      <ul className="mt-12 space-y-4">
        {MEDIUM_POSTS.map((post) => (
          <li key={post.title}>
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass gradient-border group flex items-start justify-between gap-4 rounded-2xl p-5 transition hover:-translate-y-0.5"
            >
              <div>
                <p className="font-mono text-xs text-muted-foreground">
                  {post.publishedAt} · {post.readMinutes} min read
                </p>
                <h2 className="mt-2 text-lg font-semibold group-hover:text-gradient">{post.title}</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
                <p className="mt-3 text-xs text-cyan">Read on Medium</p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-cyan" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
