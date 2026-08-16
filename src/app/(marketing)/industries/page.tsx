import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries — Technology solutions by sector",
  description:
    "Technology solutions for healthcare, financial services, retail, manufacturing, education, logistics, professional services, real estate, technology & SaaS, and startups.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <SectionHeading
            eyebrow="Industries"
            title="Technology solutions shaped by industry context."
            description="We bring cross-industry engineering patterns and adapt them to the realities of your sector. Solutions are framed around industry challenges and opportunities — not claimed expertise we don't have."
          />
        </div>
      </section>

      <section className="section">
        <div className="container-content grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="card card-hover group flex flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name={ind.icon as never} size={22} />
                </div>
                <Icon
                  name="arrow-up-right"
                  size={18}
                  className="text-ink-300 group-hover:text-brand-600"
                />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-ink-900">{ind.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{ind.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                Explore
                <Icon name="arrow-right" size={14} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
