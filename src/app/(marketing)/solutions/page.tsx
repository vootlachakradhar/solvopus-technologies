import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions — Business problems, solved with technology",
  description:
    "Solvopus solutions organised around business problems: automation, customer experience, AI, data intelligence, commerce, enterprise apps, cloud and marketing technology.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <SectionHeading
            eyebrow="Solutions"
            title="Solutions built around your business problems."
            description="Each solution explains the problem, our approach, the technology we use and the outcome you can expect."
          />
        </div>
      </section>

      <section className="section">
        <div className="container-content grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {solutions.map((s) => (
            <Link
              key={s.slug}
              href={`/solutions/${s.slug}`}
              className="card card-hover group flex flex-col p-6"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900 text-accent-300">
                <Icon name={s.icon as never} size={22} />
              </div>
              <h2 className="mt-4 text-lg font-semibold text-ink-900">{s.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{s.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                Explore solution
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
