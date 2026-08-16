import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { demonstrations } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work — Solution demonstrations",
  description:
    "Solvopus solution demonstrations show how we approach problems end-to-end. Clearly labelled as demonstrations — replaced with real case studies as projects complete.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <SectionHeading
            eyebrow="Work"
            title="Solution demonstrations."
            description="Reference builds that show how we approach problems end-to-end. These are clearly labelled as Solvopus Demonstrations — we replace them with real client case studies as projects complete."
          />
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-medium text-brand-700">
            <Icon name="info" size={14} />
            Solvopus Demonstration — not a real client engagement
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-content grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {demonstrations.map((d) => (
            <Link
              key={d.slug}
              href={`/work/${d.slug}`}
              className="card card-hover group flex flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <span className="chip chip-brand">Solvopus Demonstration</span>
                <Icon
                  name="arrow-up-right"
                  size={18}
                  className="text-ink-300 group-hover:text-brand-600"
                />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-ink-900">{d.title}</h2>
              <p className="mt-1 text-xs text-ink-400">{d.industry}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">{d.challenge}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {d.technology.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTASection
        title="Want to see how we'd approach your problem?"
        subtitle="Tell us what you're trying to achieve. We'll walk you through a practical approach."
      />
    </>
  );
}
