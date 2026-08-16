import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import CTASection from "@/components/CTASection";
import { demonstrations } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return demonstrations.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const d = demonstrations.find((x) => x.slug === params.slug);
  if (!d) return {};
  return {
    title: `${d.title} — Solvopus Demonstration`,
    description: d.challenge,
    alternates: { canonical: `/work/${d.slug}` },
  };
}

export default function WorkDetailPage({ params }: { params: { slug: string } }) {
  const d = demonstrations.find((x) => x.slug === params.slug);
  if (!d) notFound();

  const blocks = [
    { label: "Challenge", icon: "alert" as const, body: d.challenge },
    { label: "Approach", icon: "flow" as const, body: d.approach },
    { label: "Solution", icon: "layers" as const, body: d.solution },
    { label: "Business outcome", icon: "trending-up" as const, body: d.outcome },
  ];

  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <nav className="mb-6 flex items-center gap-2 text-sm text-ink-500" aria-label="Breadcrumb">
            <Link href="/work" className="hover:text-brand-700">Work</Link>
            <Icon name="chevron-right" size={14} className="text-ink-300" />
            <span className="text-ink-800">{d.title}</span>
          </nav>
          <span className="chip chip-brand">
            <Icon name="info" size={13} />
            Solvopus Demonstration
          </span>
          <h1 className="mt-4 text-display-md text-ink-900">{d.title}</h1>
          <p className="mt-3 text-sm text-ink-500">Industry · {d.industry}</p>
          <p className="mt-4 max-w-2xl text-lg text-ink-600 text-pretty">{d.challenge}</p>
        </div>
      </section>

      <section className="section">
        <div className="container-content">
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-5">
              {blocks.map((b, i) => (
                <div key={b.label} className="card p-7">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-brand-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                      <Icon name={b.icon} size={18} />
                    </div>
                    <h2 className="text-base font-semibold text-ink-900">{b.label}</h2>
                  </div>
                  <p className="mt-4 leading-relaxed text-ink-600">{b.body}</p>
                </div>
              ))}
            </div>
            <aside className="lg:col-span-4">
              <div className="sticky top-28 space-y-5">
                <div className="card p-6">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">
                    Technology
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {d.technology.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="card p-6">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">
                    Discuss this
                  </h2>
                  <p className="mt-3 text-sm text-ink-600">
                    Want a similar solution for your business? Tell us what you&apos;re trying to achieve.
                  </p>
                  <Link href="/start-a-project" className="btn-primary mt-4 w-full">
                    Start a Project
                    <Icon name="arrow-right" size={16} />
                  </Link>
                  <Link href="/contact" className="btn-outline mt-3 w-full">
                    Talk to an Expert
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
