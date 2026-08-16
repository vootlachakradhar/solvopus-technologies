import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { deliverySteps } from "@/lib/content";

export const metadata: Metadata = {
  title: "How We Work — A delivery model that de-risks every stage",
  description:
    "From discovery to continuous evolution — the Solvopus delivery model: Discover, Define, Design, Build, Validate, Deploy, Evolve.",
  alternates: { canonical: "/how-we-work" },
};

export default function HowWeWorkPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <SectionHeading
            eyebrow="How we work"
            title="A delivery model that de-risks every stage."
            description="From discovery to continuous evolution, each step is designed to keep the project moving toward a real business outcome."
          />
        </div>
      </section>

      <section className="section">
        <div className="container-content">
          <ol className="relative space-y-6 border-l border-ink-200 pl-8 sm:pl-10">
            {deliverySteps.map((step) => (
              <li key={step.step} className="relative">
                <span className="absolute -left-[42px] sm:-left-[52px] flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 font-mono text-xs text-white shadow-soft">
                  {step.step}
                </span>
                <div className="card p-6">
                  <h2 className="text-lg font-semibold text-ink-900">{step.title}</h2>
                  <p className="mt-2 text-ink-600">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection />
    </>
  );
}
