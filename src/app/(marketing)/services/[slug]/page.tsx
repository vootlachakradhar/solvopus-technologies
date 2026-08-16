import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import CTASection from "@/components/CTASection";
import { serviceCategories } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceCategories.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const cat = serviceCategories.find((c) => c.slug === params.slug);
  if (!cat) return {};
  return {
    title: `${cat.name} — Solvopus Services`,
    description: cat.description,
    alternates: { canonical: `/services/${cat.slug}` },
    openGraph: {
      title: `${cat.name} — Solvopus Technologies`,
      description: cat.description,
    },
  };
}

export default function ServiceCategoryPage({ params }: { params: { slug: string } }) {
  const cat = serviceCategories.find((c) => c.slug === params.slug);
  if (!cat) notFound();

  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <nav className="mb-6 flex items-center gap-2 text-sm text-ink-500" aria-label="Breadcrumb">
            <Link href="/services" className="hover:text-brand-700">Services</Link>
            <Icon name="chevron-right" size={14} className="text-ink-300" />
            <span className="text-ink-800">{cat.name}</span>
          </nav>
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Icon name={cat.icon as never} size={24} />
              </div>
              <h1 className="mt-4 text-display-md text-ink-900">{cat.name}</h1>
              <p className="mt-4 text-lg text-ink-600 text-pretty">{cat.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/start-a-project" className="btn-primary">
                  Discuss this service
                  <Icon name="arrow-right" size={16} />
                </Link>
                <Link href="/contact" className="btn-outline">
                  Talk to an Expert
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="card p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">
                  What&apos;s included
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {cat.services.map((s) => (
                    <li key={s.slug} className="flex items-start gap-2.5 text-sm text-ink-700">
                      <Icon name="check" size={16} className="mt-0.5 shrink-0 text-brand-500" />
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-content">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cat.services.map((s) => (
              <article key={s.slug} id={s.slug} className="card card-hover scroll-mt-28 p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon name={s.icon as never} size={20} />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-ink-900">{s.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.description}</p>
                <div className="mt-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-400">
                    Key capabilities
                  </h3>
                  <ul className="mt-2 space-y-1.5">
                    {s.capabilities.map((c) => (
                      <li key={c} className="flex items-center gap-2 text-sm text-ink-600">
                        <Icon name="check" size={13} className="text-brand-500" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/start-a-project"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand-700"
                >
                  Discuss this service
                  <Icon name="arrow-right" size={14} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Have a business challenge you'd like to solve?"
        subtitle="Tell us what you're trying to achieve. We'll help you turn it into a clear, buildable plan."
      />
    </>
  );
}
