import type { Metadata } from "next";
import Link from "next/link";

import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on what I'm building and breaking: engineering write-ups on the systems behind the work.",
  alternates: { canonical: "/blog/" },
};

export default function BlogIndex() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6 sm:px-8">
          <Link href="/" className="font-serif text-xl leading-none tracking-tight">
            Aksh Kaushik
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/blog" className="text-sm text-ink">
              Blog
            </Link>
            <a
              href="mailto:akshhkaushik@gmail.com"
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              Email
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 pb-24 sm:px-8">
        <div className="pt-16 sm:pt-20">
          <span className="eyebrow">Blog</span>
          <p
            className="mt-7 max-w-xl text-[clamp(1.8rem,4vw,2.6rem)] leading-snug tracking-tight"
            style={{ fontFamily: "var(--font-instrument-serif), ui-serif, Georgia, serif" }}
          >
            Notes on what I&apos;m building and breaking.
          </p>
        </div>

        <div className="mt-14 divide-y divide-line border-t border-line">
          {posts.map((post) => (
            <article key={post.slug} className="py-8 sm:py-10">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="eyebrow">{post.displayDate}</span>
                <span className="eyebrow">{post.readingTime}</span>
              </div>
              <h2
                className="mt-3 text-2xl leading-tight tracking-tight sm:text-3xl"
                style={{ fontFamily: "var(--font-instrument-serif), ui-serif, Georgia, serif" }}
              >
                <Link href={`/blog/${post.slug}`} className="tlink">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{post.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
                {post.tags.map((tag) => (
                  <li key={tag} className="project-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
