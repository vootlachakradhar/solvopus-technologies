import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import CTASection from "@/components/CTASection";
import { industries } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const ind = industries.find((i) => i.slug === params.slug);
  if (!ind) return {};
  return {
    title: `${ind.name} — Solvopus Industries`,
    description: ind.tagline,
    alternates: { canonical: `/industries/${ind.slug}` },
  };
}

export default function IndustryPage({ params }: { params: { slug: string } }) {
  const ind = industries.find((i) => i.slug === params.slug);
  if (!ind) notFound();

  const blocks: { title: string; icon: "alert" | "sparkles" | "layers" | "flow"; items: string[] }[] = [
    { title: "Industry challenges", icon: "alert", items: ind.challenges },
    { title: "Technology opportunities", icon: "sparkles", items: ind.opportunities },
    { title: "Relevant Solvopus capabilities", icon: "layers", items: ind.capabilities },
    { title: "Example solution concepts", icon: "flow", items: ind.exampleSolutions },
  ];

  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <nav className="mb-6 flex items-center gap-2 text-sm text-ink-500" aria-label="Breadcrumb">
            <Link href="/industries" className="hover:text-brand-700">Industries</Link>
            <Icon name="chevron-right" size={14} className="text-ink-300" />
            <span className="text-ink-800">{ind.name}</span>
          </nav>
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
            <Icon name={ind.icon as never} size={24} />
          </div>
          <h1 className="mt-4 text-display-md text-ink-900">{ind.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-600 text-pretty">{ind.tagline}</p>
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
      </section>

      <section className="section">
        <div className="container-content grid gap-5 md:grid-cols-2">
          {blocks.map((b) => (
            <div key={b.title} className="card p-7">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon name={b.icon} size={18} />
                </div>
                <h2 className="text-base font-semibold text-ink-900">{b.title}</h2>
              </div>
              <ul className="mt-4 space-y-2.5">
                {b.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <Icon name="check" size={16} className="mt-0.5 shrink-0 text-brand-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        title="Operating in this industry?"
        subtitle="Tell us about your goals and constraints. We'll propose a practical approach tailored to your context."
      />
    </>
  );
}
