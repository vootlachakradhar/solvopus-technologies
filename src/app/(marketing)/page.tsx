import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";
import HeroVisual from "@/components/HeroVisual";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import {
  serviceCategories,
  solutions,
  industries,
  deliverySteps,
  technologyCapabilities,
  demonstrations,
  insightPosts,
} from "@/lib/content";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Solvopus Technologies — Technology that solves business problems",
  description:
    "Solvopus Technologies helps businesses design, build and scale software, AI, data and digital solutions that solve real business problems.",
  alternates: { canonical: "/" },
};

const capabilityCards = [
  {
    icon: "code" as const,
    title: "Software Engineering",
    description: "Custom software, web and mobile applications engineered around your business.",
  },
  {
    icon: "sparkles" as const,
    title: "AI & Automation",
    description: "Practical AI, agents and automation that reduce manual work and improve decisions.",
  },
  {
    icon: "cloud" as const,
    title: "Cloud & Data",
    description: "Secure, scalable cloud foundations and reliable data for faster decisions.",
  },
  {
    icon: "growth" as const,
    title: "Digital Growth",
    description: "Technology and marketing combined to create measurable business growth.",
  },
];

export default async function HomePage() {
  // Pull published insights from DB, fall back to static content
  let posts = insightPosts.slice(0, 3);
  try {
    const dbPosts = await prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      take: 3,
    });
    if (dbPosts.length) {
      posts = dbPosts.map((p) => ({
        slug: p.slug,
        title: p.title,
        category: p.category,
        author: p.author,
        date: (p.publishedAt ?? p.createdAt).toISOString().slice(0, 10),
        readingMinutes: p.readingMinutes,
        excerpt: p.excerpt,
        content: p.content,
        tags: p.tags,
      }));
    }
  } catch {
    // DB unavailable in build — use static fallback
  }

  return (
    <>
      {/* ============================= HERO ============================= */}
      <section className="relative overflow-hidden bg-ink-950 text-white">
        <div className="pointer-events-none absolute inset-0 bg-grid-dark [background-size:56px_56px] opacity-30" />
        <div className="pointer-events-none absolute -left-32 top-0 h-[480px] w-[480px] rounded-full bg-brand-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-accent-500/10 blur-[120px]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />

        <div className="container-content relative py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-ink-200 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-400 animate-pulse-soft" />
                Technology partner for growing businesses
              </span>
              <h1 className="mt-6 text-display-xl text-white text-balance">
                Turn Business Challenges Into{" "}
                <span className="bg-gradient-to-r from-accent-300 to-brand-400 bg-clip-text text-transparent">
                  Digital Solutions.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-200 text-pretty">
                Solvopus Technologies helps businesses design, build and scale software, AI, data
                and digital solutions that solve real business problems.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/start-a-project" className="btn-primary btn-lg">
                  Start a Project
                  <Icon name="arrow-right" size={16} />
                </Link>
                <Link href="/services" className="btn-light btn-lg">
                  Explore Our Services
                </Link>
              </div>
              <p className="mt-6 text-sm text-ink-400">
                Built for businesses that want technology to work harder.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm lg:p-8">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-300">
                    From problem to outcome
                  </span>
                  <span className="font-mono text-[11px] text-ink-400">solvopus · flow</span>
                </div>
                <HeroVisual />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= TRUST / CAPABILITY ============================= */}
      <section className="section">
        <div className="container-content">
          <SectionHeading
            eyebrow="What we do"
            title="Built for businesses that want technology to work harder."
            description="Solvopus brings together software engineering, AI, data, cloud and digital growth under one roof — so you can move from problem to outcome without juggling vendors."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilityCards.map((c) => (
              <div key={c.title} className="card card-hover p-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name={c.icon} size={22} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink-900">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= SERVICES ============================= */}
      <section className="section bg-ink-50">
        <div className="container-content">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Services"
              title="Capabilities that cover the full digital lifecycle."
              description="Six practice areas that work together — from custom software to AI, data, cloud, products and growth."
            />
            <Link href="/services" className="btn-outline shrink-0">
              All services
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/services/${cat.slug}`}
                className="card card-hover group flex flex-col p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon name={cat.icon as never} size={22} />
                  </div>
                  <Icon
                    name="arrow-up-right"
                    size={18}
                    className="text-ink-300 transition-colors group-hover:text-brand-600"
                  />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink-900">{cat.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{cat.tagline}</p>
                <ul className="mt-4 space-y-1.5">
                  {cat.services.slice(0, 4).map((s) => (
                    <li key={s.slug} className="flex items-center gap-2 text-sm text-ink-500">
                      <Icon name="check" size={14} className="text-brand-500" />
                      {s.name}
                    </li>
                  ))}
                  {cat.services.length > 4 && (
                    <li className="text-sm text-ink-400">+{cat.services.length - 4} more</li>
                  )}
                </ul>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= SOLUTIONS ============================= */}
      <section className="section">
        <div className="container-content">
          <SectionHeading
            eyebrow="Solutions"
            title="Organised around your business problems, not our technology."
            description="Each solution moves from the problem you face, to the approach we take, the technology we use and the outcome you can expect."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {solutions.slice(0, 4).map((s) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className="card card-hover group flex flex-col p-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink-900 text-accent-300">
                  <Icon name={s.icon as never} size={22} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink-900">{s.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                  Explore
                  <Icon name="arrow-right" size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/solutions" className="btn-ghost">
              View all solutions
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================= AI / AUTOMATION FEATURE ============================= */}
      <section className="section bg-ink-950 text-white">
        <div className="container-content">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="eyebrow !text-accent-300">AI & Automation</span>
              <h2 className="mt-3 text-display-md text-white text-balance">
                Move from AI experimentation to practical business outcomes.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-200 text-pretty">
                We help you identify high-value AI use cases, build grounded and observable AI
                features, and integrate them securely into your products and operations.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Generative AI grounded in your own knowledge",
                  "AI agents that execute multi-step tasks with human oversight",
                  "Intelligent document processing at scale",
                  "Workflow automation that reduces manual work",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-200">
                    <Icon name="check-circle" size={20} className="mt-0.5 shrink-0 text-accent-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/services/ai-intelligent-automation" className="btn-primary btn-lg">
                  Explore AI services
                  <Icon name="arrow-right" size={16} />
                </Link>
                <Link href="/solutions/ai-for-business" className="btn-light btn-lg">
                  AI for Business solution
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
                <div className="space-y-4">
                  {[
                    { k: "Grounding", v: "Retrieve from your knowledge base for accurate, citable answers" },
                    { k: "Guardrails", v: "Validate inputs and outputs; keep humans in the loop" },
                    { k: "Evals", v: "Measure quality continuously, not just at launch" },
                    { k: "Observability", v: "Trace every request, token and tool call" },
                    { k: "Cost control", v: "Cache, route and budget so AI scales economically" },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="flex items-start gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4"
                    >
                      <span className="w-28 shrink-0 font-mono text-xs uppercase tracking-wider text-accent-300">
                        {row.k}
                      </span>
                      <span className="text-sm text-ink-200">{row.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= DATA + CLOUD FEATURE ============================= */}
      <section className="section">
        <div className="container-content">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Icon name="database" size={22} />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-ink-900">Data & Decision Intelligence</h3>
              <p className="mt-2 text-ink-600">
                Build reliable data foundations — pipelines, warehousing, quality and governance —
                and surface insights through dashboards and decision-ready metrics.
              </p>
              <Link
                href="/services/data-analytics"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700"
              >
                Data & Analytics services
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
            <div className="card p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Icon name="cloud" size={22} />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-ink-900">Cloud & DevOps</h3>
              <p className="mt-2 text-ink-600">
                Build secure, scalable and cost-conscious cloud infrastructure with modern DevOps
                practices — so you can ship faster and safer.
              </p>
              <Link
                href="/services/cloud-devops"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700"
              >
                Cloud & DevOps services
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= INDUSTRIES ============================= */}
      <section className="section bg-ink-50">
        <div className="container-content">
          <SectionHeading
            eyebrow="Industries"
            title="Technology solutions shaped by industry context."
            description="We bring cross-industry engineering patterns and adapt them to the realities of your sector."
          />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {industries.slice(0, 10).map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="card card-hover group flex flex-col items-start p-5"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-brand-700 shadow-soft">
                  <Icon name={ind.icon as never} size={20} />
                </div>
                <h3 className="mt-3 text-sm font-semibold leading-snug text-ink-900">{ind.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= HOW WE WORK ============================= */}
      <section className="section">
        <div className="container-content">
          <SectionHeading
            eyebrow="How we work"
            title="A delivery model that de-risks every stage."
            description="From discovery to continuous evolution, each step is designed to keep the project moving toward a real business outcome."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {deliverySteps.map((step, i) => (
              <div key={step.step} className="relative card p-6">
                <span className="font-mono text-xs text-brand-600">{step.step}</span>
                <h3 className="mt-2 text-base font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-1.5 text-sm text-ink-600">{step.description}</p>
                {i < deliverySteps.length - 1 && (
                  <Icon
                    name="arrow-right"
                    size={18}
                    className="absolute -right-2.5 top-1/2 hidden -translate-y-1/2 text-ink-200 lg:block"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/how-we-work" className="btn-ghost">
              See the full delivery model
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================= TECHNOLOGY CAPABILITIES ============================= */}
      <section className="section bg-ink-50">
        <div className="container-content">
          <SectionHeading
            eyebrow="Technology"
            title="A modern, proven technology toolkit."
            description="We work across the modern stack — presented as capabilities, not certifications."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {technologyCapabilities.map((cat) => (
              <div key={cat.category} className="card p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-400">
                  {cat.category}
                </h3>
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
          <div className="mt-8 text-center">
            <Link href="/technology" className="btn-ghost">
              Technology capabilities
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================= DEMONSTRATIONS ============================= */}
      <section className="section">
        <div className="container-content">
          <SectionHeading
            eyebrow="Work"
            title="Solution demonstrations."
            description="Reference builds that show how we approach problems end-to-end. Clearly labelled as Solvopus Demonstrations — replaced with real case studies as projects complete."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {demonstrations.slice(0, 3).map((d) => (
              <Link
                key={d.slug}
                href={`/work/${d.slug}`}
                className="card card-hover group flex flex-col p-6"
              >
                <span className="chip chip-brand self-start">Solvopus Demonstration</span>
                <h3 className="mt-4 text-lg font-semibold text-ink-900">{d.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{d.challenge}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {d.technology.slice(0, 3).map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/work" className="btn-ghost">
              View all demonstrations
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================= INSIGHTS ============================= */}
      <section className="section bg-ink-50">
        <div className="container-content">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Insights"
              title="Thinking on AI, software, data and transformation."
            />
            <Link href="/insights" className="btn-outline shrink-0">
              All insights
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/insights/${p.slug}`}
                className="card card-hover group flex flex-col p-6"
              >
                <span className="chip chip-brand self-start">{p.category}</span>
                <h3 className="mt-4 text-lg font-semibold leading-snug text-ink-900">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{p.excerpt}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-ink-400">
                  <span>{p.author}</span>
                  <span>·</span>
                  <span>{p.readingMinutes} min read</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= FINAL CTA ============================= */}
      <CTASection />
    </>
  );
}
