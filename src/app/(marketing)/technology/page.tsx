import type { Metadata } from "next";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { technologyCapabilities, securityTopics } from "@/lib/content";

export const metadata: Metadata = {
  title: "Technology — Capabilities, not certifications",
  description:
    "Solvopus technology capabilities across frontend, backend, data, AI, cloud and DevOps. Presented as capabilities — not claimed partnerships or certifications.",
  alternates: { canonical: "/technology" },
};

export default function TechnologyPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <SectionHeading
            eyebrow="Technology"
            title="A modern, proven technology toolkit."
            description="We work across the modern stack. These are presented as capabilities — we don't claim certifications or partnerships we don't hold."
          />
        </div>
      </section>

      <section className="section">
        <div className="container-content grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {technologyCapabilities.map((cat) => (
            <div key={cat.category} className="card p-6">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon name="layers" size={20} />
                </div>
                <h2 className="text-base font-semibold text-ink-900">{cat.category}</h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((t) => (
                  <span key={t.name} className="chip">
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-ink-50">
        <div className="container-content">
          <SectionHeading
            eyebrow="Security & trust"
            title="Security-conscious engineering practices."
            description="We apply security thinking throughout the development lifecycle. We describe the practices we follow rather than claiming certifications we don't hold."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {securityTopics.map((s) => (
              <div key={s.title} className="card p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon name="shield" size={20} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink-900">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-600">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
