import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { insightCategories, insightPosts } from "@/lib/content";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Insights — AI, software, data & digital transformation",
  description:
    "Practical thinking on AI, software engineering, cloud, data, automation, digital transformation and digital marketing from the Solvopus team.",
  alternates: { canonical: "/insights" },
};

type Post = {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readingMinutes: number;
  excerpt: string;
};

export default async function InsightsPage() {
  let posts: Post[] = insightPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    category: p.category,
    author: p.author,
    date: p.date,
    readingMinutes: p.readingMinutes,
    excerpt: p.excerpt,
  }));
  try {
    const dbPosts = await prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
    });
    if (dbPosts.length) {
      posts = dbPosts.map((p) => ({
        slug: p.slug,
        title: p.title,
        category: p.category,
        author: p.author,
        date: (p.publishedAt ?? p.createdAt).toISOString().slice(0, 10),
        readingMinutes: p.readingMinutes,
        excerpt: p.excerpt,
      }));
    }
  } catch {
    // fallback
  }

  const [featured, ...rest] = posts;

  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <SectionHeading
            eyebrow="Insights"
            title="Thinking on AI, software, data and transformation."
            description="Practical perspectives for teams building and modernising digital products."
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {insightCategories.map((c) => (
              <span key={c} className="chip">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {featured && (
        <section className="section pb-0">
          <div className="container-content">
            <Link
              href={`/insights/${featured.slug}`}
              className="card card-hover group block overflow-hidden lg:grid lg:grid-cols-12"
            >
              <div className="relative flex min-h-[220px] items-center justify-center bg-ink-950 p-10 lg:col-span-5">
                <div className="absolute inset-0 bg-grid-dark [background-size:40px_40px] opacity-30" />
                <div className="relative text-center">
                  <Icon name="sparkles" size={40} className="mx-auto text-accent-300" />
                  <p className="mt-3 font-mono text-xs uppercase tracking-wider text-ink-400">
                    Featured
                  </p>
                </div>
              </div>
              <div className="p-8 lg:col-span-7 lg:p-10">
                <span className="chip chip-brand">{featured.category}</span>
                <h2 className="mt-4 text-2xl font-semibold leading-snug text-ink-900 text-balance">
                  {featured.title}
                </h2>
                <p className="mt-3 text-ink-600">{featured.excerpt}</p>
                <div className="mt-5 flex items-center gap-3 text-xs text-ink-400">
                  <span>{featured.author}</span>
                  <span>·</span>
                  <span>{featured.date}</span>
                  <span>·</span>
                  <span>{featured.readingMinutes} min read</span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container-content grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <Link
              key={p.slug}
              href={`/insights/${p.slug}`}
              className="card card-hover group flex flex-col p-6"
            >
              <span className="chip chip-brand self-start">{p.category}</span>
              <h2 className="mt-4 text-lg font-semibold leading-snug text-ink-900">{p.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{p.excerpt}</p>
              <div className="mt-4 flex items-center gap-3 text-xs text-ink-400">
                <span>{p.author}</span>
                <span>·</span>
                <span>{p.readingMinutes} min read</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTASection
        title="Discuss how this applies to your business."
        subtitle="Tell us what you're trying to achieve and we'll connect the dots."
      />
    </>
  );
}
