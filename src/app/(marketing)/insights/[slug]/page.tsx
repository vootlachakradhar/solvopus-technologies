import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import CTASection from "@/components/CTASection";
import { insightPosts } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { prisma } from "@/lib/prisma";

export const dynamicParams = true;

type Post = {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readingMinutes: number;
  excerpt: string;
  content: string;
  tags: string[];
};

async function getPost(slug: string): Promise<Post | null> {
  try {
    const p = await prisma.blogPost.findUnique({ where: { slug } });
    if (p && p.status === "PUBLISHED") {
      return {
        slug: p.slug,
        title: p.title,
        category: p.category,
        author: p.author,
        date: (p.publishedAt ?? p.createdAt).toISOString().slice(0, 10),
        readingMinutes: p.readingMinutes,
        excerpt: p.excerpt,
        content: p.content,
        tags: p.tags,
      };
    }
  } catch {
    // fallback to static
  }
  return insightPosts.find((p) => p.slug === slug) ?? null;
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

export default async function InsightPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const related = insightPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: "Solvopus Technologies" },
    datePublished: post.date,
    keywords: post.tags.join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <article>
        <section className="border-b border-ink-100 bg-ink-50">
          <div className="container-content py-16 lg:py-20">
            <nav className="mb-6 flex items-center gap-2 text-sm text-ink-500" aria-label="Breadcrumb">
              <Link href="/insights" className="hover:text-brand-700">Insights</Link>
              <Icon name="chevron-right" size={14} className="text-ink-300" />
              <span className="text-ink-800">{post.category}</span>
            </nav>
            <span className="chip chip-brand">{post.category}</span>
            <h1 className="mt-4 max-w-3xl text-display-md text-ink-900 text-balance">{post.title}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-ink-500">
              <span className="flex items-center gap-1.5">
                <Icon name="user" size={15} /> {post.author}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5">
                <Icon name="calendar" size={15} /> {post.date}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5">
                <Icon name="clock" size={15} /> {post.readingMinutes} min read
              </span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-content">
            <div className="mx-auto max-w-3xl">
              <p className="text-lg leading-relaxed text-ink-600 text-pretty">{post.excerpt}</p>
              <div
                className="prose-content mt-8"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
              />
              {post.tags.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-2">
                  {post.tags.map((t) => (
                    <span key={t} className="chip">
                      <Icon name="tag" size={12} />
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </article>

      {related.length > 0 && (
        <section className="section bg-ink-50">
          <div className="container-content">
            <h2 className="text-xl font-semibold text-ink-900">Related articles</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {related.map((p) => (
                <Link key={p.slug} href={`/insights/${p.slug}`} className="card card-hover group p-6">
                  <span className="chip chip-brand">{p.category}</span>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-ink-900">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink-600">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Discuss how this applies to your business."
        subtitle="Tell us what you're trying to achieve and we'll connect the dots."
      />
    </>
  );
}
