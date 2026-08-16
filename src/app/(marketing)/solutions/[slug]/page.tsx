import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import CTASection from "@/components/CTASection";
import { solutions } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = solutions.find((x) => x.slug === params.slug);
  if (!s) return {};
  return {
    title: `${s.name} — Solvopus Solution`,
    description: s.summary,
    alternates: { canonical: `/solutions/${s.slug}` },
  };
}

export default function SolutionPage({ params }: { params: { slug: string } }) {
  const s = solutions.find((x) => x.slug === params.slug);
  if (!s) notFound();

  const blocks = [
    { label: "Problem", icon: "alert" as const, body: s.problem },
    { label: "Approach", icon: "flow" as const, body: s.approach },
    { label: "Technology", icon: "layers" as const, body: s.technology.join(" · ") },
    { label: "Expected outcome", icon: "trending-up" as const, body: s.outcome },
  ];

  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <nav className="mb-6 flex items-center gap-2 text-sm text-ink-500" aria-label="Breadcrumb">
            <Link href="/solutions" className="hover:text-brand-700">Solutions</Link>
            <Icon name="chevron-right" size={14} className="text-ink-300" />
            <span className="text-ink-800">{s.name}</span>
          </nav>
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-ink-900 text-accent-300">
                <Icon name={s.icon as never} size={24} />
              </div>
              <h1 className="mt-4 text-display-md text-ink-900">{s.name}</h1>
              <p className="mt-4 text-lg text-ink-600 text-pretty">{s.summary}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/start-a-project" className="btn-primary">
                  Start a Project
                  <Icon name="arrow-right" size={16} />
                </Link>
                <Link href="/contact" className="btn-outline">
                  Talk to an Expert
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-content">
          <div className="grid gap-5 md:grid-cols-2">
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
                <p className="mt-4 text-ink-600 leading-relaxed">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to solve this in your business?"
        subtitle="Tell us about your situation. We'll map the problem to a practical approach and a clear outcome."
      />
    </>
  );
}
