import type { Metadata } from "next";
import { analyticsConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Solvopus Technologies uses cookies and similar technologies.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  const analyticsActive = analyticsConfig.provider !== "none";
  return (
    <div className="container-content section">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-display-md text-ink-900">Cookie Policy</h1>
        <p className="mt-3 text-sm text-ink-400">Last updated: {new Date().getFullYear()}</p>

        <div className="prose-content mt-8">
          <p>
            This policy explains how Solvopus Technologies uses cookies and similar technologies.
          </p>

          <h2>What are cookies</h2>
          <p>
            Cookies are small files stored on your device. They help websites function and understand
            how they are used.
          </p>

          <h2>Types we may use</h2>
          <ul>
            <li><strong>Essential</strong> — required for the site to function (for example admin sessions on protected routes).</li>
            <li><strong>Analytics</strong> — used to understand traffic and improve the site, only when analytics is enabled.</li>
          </ul>

          <h2>Analytics</h2>
          <p>
            Analytics is currently {analyticsActive ? "enabled" : "disabled"}. When enabled, the
            configured provider may set its own cookies. We do not hard-code tracking IDs — they are
            configured via environment variables.
          </p>

          <h2>Managing cookies</h2>
          <p>
            You can control or delete cookies through your browser settings. Disabling some cookies
            may affect site functionality.
          </p>

          <h2>Contact</h2>
          <p>For questions about cookies, contact us via the contact page.</p>
        </div>
      </div>
    </div>
  );
}
