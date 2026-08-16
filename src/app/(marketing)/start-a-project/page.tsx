import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import ProjectRequestForm from "@/components/ProjectRequestForm";

export const metadata: Metadata = {
  title: "Start a Project — Tell us what you want to build",
  description:
    "Tell Solvopus about your business, the problem you want to solve, what you want to build, your budget, timeline and technology. We'll respond with a practical approach.",
  alternates: { canonical: "/start-a-project" },
};

const reassurance = [
  { icon: "lock" as const, title: "Private & secure", text: "Your information is handled securely and never shared publicly." },
  { icon: "clock" as const, title: "Fast response", text: "We review every request and respond promptly." },
  { icon: "check-circle" as const, title: "No obligation", text: "A conversation, not a commitment." },
];

export default function StartAProjectPage() {
  return (
    <>
      <section className="border-b border-ink-100 bg-ink-50">
        <div className="container-content py-12 lg:py-16">
          <nav className="mb-5 flex items-center gap-2 text-sm text-ink-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-700">Home</Link>
            <Icon name="chevron-right" size={14} className="text-ink-300" />
            <span className="text-ink-800">Start a Project</span>
          </nav>
          <div className="max-w-2xl">
            <h1 className="text-display-md text-ink-900 text-balance">
              Tell us what you want to build.
            </h1>
            <p className="mt-4 text-lg text-ink-600 text-pretty">
              The more we understand about your business and goals, the faster we can respond with a
              practical approach. This takes about 5 minutes.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-content grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ProjectRequestForm />
          </div>
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5">
              <div className="card p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">
                  What happens next
                </h2>
                <ol className="mt-4 space-y-4">
                  {[
                    "We review your request and assign the right team.",
                    "We schedule a short call to understand context and constraints.",
                    "We propose an approach, scope and indicative timeline.",
                    "We agree on an engagement and start delivery.",
                  ].map((t, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 font-mono text-xs text-white">
                        {i + 1}
                      </span>
                      <span className="text-sm text-ink-700">{t}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="card p-6 space-y-4">
                {reassurance.map((r) => (
                  <div key={r.title} className="flex items-start gap-3">
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                      <Icon name={r.icon} size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink-900">{r.title}</p>
                      <p className="text-sm text-ink-600">{r.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="card p-6">
                <p className="text-sm text-ink-600">Prefer to talk first?</p>
                <Link href="/contact" className="btn-outline mt-3 w-full">
                  Talk to an Expert
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
