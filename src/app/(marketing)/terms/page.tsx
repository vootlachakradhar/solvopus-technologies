import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for the use of the Solvopus Technologies website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="container-content section">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-display-md text-ink-900">Terms &amp; Conditions</h1>
        <p className="mt-3 text-sm text-ink-400">Last updated: {new Date().getFullYear()}</p>

        <div className="prose-content mt-8">
          <p>
            These terms govern your use of the Solvopus Technologies website. By using the site you
            agree to these terms.
          </p>

          <h2>Use of the website</h2>
          <p>
            You agree to use the website lawfully and not to misuse forms, attempt to overload or
            disrupt the service, or submit misleading or unlawful content.
          </p>

          <h2>Enquiries and proposals</h2>
          <p>
            Submitting an enquiry does not create a contract. Any engagement is governed by a
            separate written agreement. Information you submit is handled in line with our{" "}
            <a href="/privacy" className="text-brand-700 underline">Privacy Policy</a>.
          </p>

          <h2>Intellectual property</h2>
          <p>
            Website content — including text, design, logos and visuals — is owned by Solvopus
            Technologies or its licensors and may not be reproduced without permission.
          </p>

          <h2>No warranties</h2>
          <p>
            The website is provided &ldquo;as is&rdquo;. We make reasonable efforts to keep
            information accurate and current but do not warrant that all content is complete or
            error-free.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the extent permitted by law, Solvopus is not liable for indirect or consequential
            losses arising from use of the website.
          </p>

          <h2>Changes</h2>
          <p>We may update these terms from time to time. Continued use constitutes acceptance.</p>

          <h2>Contact</h2>
          <p>For questions about these terms, email {siteConfig.contactEmail}.</p>
        </div>
      </div>
    </div>
  );
}
