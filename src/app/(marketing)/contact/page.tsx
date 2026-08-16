import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact — Talk to Solvopus",
  description:
    "Contact Solvopus Technologies for general enquiries, sales, partnerships and careers. For detailed project requirements, start a project.",
  alternates: { canonical: "/contact" },
};

const sections = [
  {
    icon: "rocket" as const,
    title: "Start a Project",
    description: "Have a clear project in mind? Use our detailed project request.",
    cta: { href: "/start-a-project", label: "Start a Project" },
  },
  {
    icon: "mail" as const,
    title: "General Enquiries",
    description: "Questions about our services or how we work.",
    cta: { href: `mailto:${siteConfig.contactEmail}`, label: siteConfig.contactEmail },
  },
  {
    icon: "plug" as const,
    title: "Partnerships",
    description: "Technology, agency and channel partnerships.",
    cta: { href: `mailto:${siteConfig.partnershipsEmail}`, label: siteConfig.partnershipsEmail },
  },
  {
    icon: "user" as const,
    title: "Careers",
    description: "Interested in joining Solvopus? We'd like to hear from you.",
    cta: { href: `mailto:${siteConfig.careersEmail}`, label: siteConfig.careersEmail },
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-16 lg:py-20">
          <SectionHeading
            eyebrow="Contact"
            title="Let's talk about what you're building."
            description="Send us a quick message, or — for detailed project requirements — use our guided project request."
          />
        </div>
      </section>

      <section className="section">
        <div className="container-content grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-xl font-semibold text-ink-900">Send an enquiry</h2>
            <p className="mt-2 text-ink-600">
              For detailed project requirements (services, budget, timeline, technology), please use{" "}
              <Link href="/start-a-project" className="text-brand-700 underline">Start a Project</Link>{" "}
              instead — it helps us respond faster and more accurately.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {sections.map((s) => (
                <div key={s.title} className="card p-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                    <Icon name={s.icon} size={20} />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-ink-900">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink-600">{s.description}</p>
                  <Link
                    href={s.cta.href}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-700 break-all"
                  >
                    {s.cta.label}
                    <Icon name="arrow-right" size={14} className="shrink-0" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="card mt-4 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-400">
                Reach us
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-ink-700">
                {siteConfig.phone && (
                  <li className="flex items-center gap-2.5">
                    <Icon name="phone" size={16} className="text-brand-600" />
                    <a href={`tel:${siteConfig.phone}`} className="hover:text-brand-700">{siteConfig.phone}</a>
                  </li>
                )}
                <li className="flex items-center gap-2.5">
                  <Icon name="mail" size={16} className="text-brand-600" />
                  <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-brand-700">{siteConfig.contactEmail}</a>
                </li>
                {siteConfig.address && (
                  <li className="flex items-start gap-2.5">
                    <Icon name="map-pin" size={16} className="mt-0.5 text-brand-600" />
                    {siteConfig.address}
                  </li>
                )}
                <li className="flex items-start gap-2.5">
                  <Icon name="clock" size={16} className="mt-0.5 text-brand-600" />
                  {siteConfig.hours}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
