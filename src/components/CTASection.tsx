import Link from "next/link";
import Icon from "./Icon";

export default function CTASection({
  title = "Have a business challenge you'd like to solve?",
  subtitle = "Tell us what you're trying to achieve. We'll help you turn it into a clear, buildable plan.",
  primary = { href: "/start-a-project", label: "Start a Project" },
  secondary = { href: "/contact", label: "Talk to an Expert" },
}: {
  title?: string;
  subtitle?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="section">
      <div className="container-content">
        <div className="relative overflow-hidden rounded-3xl bg-ink-950 px-6 py-16 sm:px-12 lg:px-16 lg:py-20">
          {/* decorative grid + glow */}
          <div className="pointer-events-none absolute inset-0 bg-grid-dark [background-size:48px_48px] opacity-40" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-display-md text-white text-balance">{title}</h2>
            <p className="mt-4 text-lg text-ink-200 text-pretty">{subtitle}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href={primary.href} className="btn-primary btn-lg w-full sm:w-auto">
                {primary.label}
                <Icon name="arrow-right" size={16} />
              </Link>
              <Link href={secondary.href} className="btn-light btn-lg w-full sm:w-auto">
                {secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
