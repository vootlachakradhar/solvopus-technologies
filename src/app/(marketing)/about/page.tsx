import type { Metadata } from "next";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { values, securityTopics } from "@/lib/content";

export const metadata: Metadata = {
  title: "About — A technology partner for digital businesses",
  description:
    "Solvopus Technologies is a technology solutions company focused on helping businesses solve complex problems through software, data, AI and digital technologies.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-24">
          <SectionHeading
            eyebrow="About Solvopus"
            title="A technology partner, not just a software vendor."
            description="Solvopus Technologies is a technology solutions company focused on helping businesses solve complex problems through software, data, AI and digital technologies."
          />
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section">
        <div className="container-content grid gap-6 lg:grid-cols-2">
          <div className="card p-8">
            <span className="eyebrow">Mission</span>
            <p className="mt-3 text-xl font-medium leading-relaxed text-ink-900 text-balance">
              To make technology practical, accessible and valuable for businesses of every scale.
            </p>
          </div>
          <div className="card p-8">
            <span className="eyebrow">Vision</span>
            <p className="mt-3 text-xl font-medium leading-relaxed text-ink-900 text-balance">
              To become a trusted technology partner for organizations building the next generation
              of digital businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-ink-50">
        <div className="container-content">
          <SectionHeading
            eyebrow="Values"
            title="What we hold ourselves to."
            description="Principles that guide how we work with clients and with each other."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="card p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon name="check-circle" size={20} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink-900">{v.title}</h3>
                <p className="mt-2 text-sm text-ink-600">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Positioning — honest */}
      <section className="section">
        <div className="container-content">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="How we work"
                title="Established by quality, not by claims."
                description="Solvopus is a growing company. We earn trust through the work, the rigour and the outcomes — not through invented statistics."
              />
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-4">
                {[
                  {
                    t: "We don't fabricate credibility.",
                    d: "No invented client logos, revenue figures, employee counts, awards or certifications. Those are added only when they are true.",
                  },
                  {
                    t: "We start with the business problem.",
                    d: "Technology choices follow the problem, not the other way around.",
                  },
                  {
                    t: "We build to last.",
                    d: "Engineering with a long-term mindset — secure, observable and maintainable.",
                  },
                  {
                    t: "We communicate clearly.",
                    d: "Including when something is hard, uncertain or takes longer than expected.",
                  },
                ].map((item) => (
                  <div key={item.t} className="card p-6">
                    <h3 className="text-base font-semibold text-ink-900">{item.t}</h3>
                    <p className="mt-2 text-sm text-ink-600">{item.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security & trust */}
      <section className="section bg-ink-950 text-white">
        <div className="container-content">
          <SectionHeading
            eyebrow="Security & trust"
            dark
            title="Security-conscious engineering practices."
            description="We apply security thinking throughout the development lifecycle. We don't claim certifications we don't hold — we describe the practices we actually follow."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {securityTopics.map((s) => (
              <div key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-accent-300">
                  <Icon name="shield" size={20} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-200">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Let's build something that lasts."
        subtitle="Tell us about your business and what you want technology to do for it."
      />
    </>
  );
}
