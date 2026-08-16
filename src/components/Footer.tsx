import Link from "next/link";
import Logo from "./Logo";
import Icon from "./Icon";
import { siteConfig } from "@/lib/config";

const footerNav = {
  Company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/start-a-project", label: "Start a Project" },
  ],
  Services: [
    { href: "/services/software-engineering", label: "Software Development" },
    { href: "/services/ai-intelligent-automation", label: "AI & Automation" },
    { href: "/services/data-analytics", label: "Data & Analytics" },
    { href: "/services/cloud-devops", label: "Cloud & DevOps" },
    { href: "/services/digital-products-saas", label: "SaaS Development" },
    { href: "/services/digital-growth-marketing", label: "Digital Marketing" },
  ],
  Solutions: [
    { href: "/solutions/business-automation", label: "Business Automation" },
    { href: "/solutions/ai-for-business", label: "AI Solutions" },
    { href: "/solutions/digital-customer-experience", label: "Digital Transformation" },
    { href: "/solutions/digital-customer-experience", label: "Customer Experience" },
    { href: "/solutions/data-decision-intelligence", label: "Data Intelligence" },
  ],
  Resources: [
    { href: "/insights", label: "Insights" },
    { href: "/work", label: "Case Studies" },
    { href: "/technology", label: "Technology" },
    { href: "/how-we-work", label: "How We Work" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/cookies", label: "Cookie Policy" },
  ],
};

const socialLinks = [
  { key: "linkedin", href: siteConfig.social.linkedin, icon: "linkedin" as const, label: "LinkedIn" },
  { key: "instagram", href: siteConfig.social.instagram, icon: "instagram" as const, label: "Instagram" },
  { key: "youtube", href: siteConfig.social.youtube, icon: "youtube" as const, label: "YouTube" },
  { key: "x", href: siteConfig.social.x, icon: "x" as const, label: "X" },
].filter((s) => s.href);

export default function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-ink-50">
      <div className="container-content py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-600">
              Technology that solves business problems. We help businesses design, build and scale
              software, AI, data and digital solutions.
            </p>
            <div className="mt-6 space-y-2 text-sm text-ink-600">
              {siteConfig.phone && (
                <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 hover:text-brand-700">
                  <Icon name="phone" size={16} className="text-brand-600" />
                  {siteConfig.phone}
                </a>
              )}
              <a href={`mailto:${siteConfig.contactEmail}`} className="flex items-center gap-2 hover:text-brand-700">
                <Icon name="mail" size={16} className="text-brand-600" />
                {siteConfig.contactEmail}
              </a>
              {siteConfig.address && (
                <p className="flex items-start gap-2">
                  <Icon name="map-pin" size={16} className="mt-0.5 text-brand-600" />
                  {siteConfig.address}
                </p>
              )}
            </div>
            {socialLinks.length > 0 && (
              <div className="mt-6 flex gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-600 transition-colors hover:border-brand-300 hover:text-brand-700"
                  >
                    <Icon name={s.icon} size={18} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Nav columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {Object.entries(footerNav).map(([heading, items]) => (
              <div key={heading}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-400">
                  {heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {items.map((item) => (
                    <li key={item.href + item.label}>
                      <Link
                        href={item.href}
                        className="text-sm text-ink-600 transition-colors hover:text-brand-700"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink-200 pt-8 text-sm text-ink-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Solvopus Technologies. All rights reserved.</p>
          <p className="text-ink-400">Built in India for global businesses.</p>
        </div>
      </div>
    </footer>
  );
}
