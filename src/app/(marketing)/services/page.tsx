import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { serviceCategories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services — Software, AI, Data, Cloud, SaaS & Digital Growth",
  description:
    "Explore Solvopus services across software engineering, AI & automation, data & analytics, cloud & DevOps, digital products & SaaS, and digital growth & marketing.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <SectionHeading
            eyebrow="Services"
            title="Technology services that solve business problems."
            description="Six practice areas that work together — so you can move from idea to outcome with one accountable partner."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {serviceCategories.map((cat) => (
              <Link key={cat.slug} href={`/services/${cat.slug}`} className="chip hover:chip-brand">
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-content space-y-20">
          {serviceCategories.map((cat) => (
            <div key={cat.slug} id={cat.slug} className="scroll-mt-24">
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="sticky top-28">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                      <Icon name={cat.icon as never} size={24} />
                    </div>
                    <h2 className="mt-4 text-2xl font-semibold text-ink-900">{cat.name}</h2>
                    <p className="mt-3 text-ink-600">{cat.description}</p>
                    <Link
                      href={`/services/${cat.slug}`}
                      className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand-700"
                    >
                      View {cat.name} details
                      <Icon name="arrow-right" size={14} />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {cat.services.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/services/${cat.slug}#${s.slug}`}
                        className="card card-hover group p-5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                            <Icon name={s.icon as never} size={18} />
                          </div>
                          <Icon
                            name="arrow-up-right"
                            size={16}
                            className="text-ink-300 group-hover:text-brand-600"
                          />
                        </div>
                        <h3 className="mt-3 text-base font-semibold text-ink-900">{s.name}</h3>
                        <p className="mt-1.5 text-sm text-ink-600">{s.description}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        title="Have a business challenge you'd like to solve?"
        subtitle="Tell us what you're trying to achieve. We'll help you turn it into a clear, buildable plan."
      />
    </>
  );
}
