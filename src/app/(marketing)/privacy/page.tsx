import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Solvopus Technologies collects, uses and protects personal information.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="container-content section">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-display-md text-ink-900">Privacy Policy</h1>
        <p className="mt-3 text-sm text-ink-400">Last updated: {new Date().getFullYear()}</p>

        <div className="prose-content mt-8">
          <p>
            Solvopus Technologies (&ldquo;Solvopus&rdquo;, &ldquo;we&rdquo;) respects your privacy.
            This policy explains how we collect, use and protect personal information when you use
            our website and services.
          </p>

          <h2>Information we collect</h2>
          <ul>
            <li>Contact details you provide via forms (name, email, phone, company, location).</li>
            <li>Project requirements you choose to share, including uploaded files.</li>
            <li>Communication history when you correspond with us.</li>
            <li>Usage data such as pages visited, referrer and device type, including UTM parameters where present.</li>
          </ul>

          <h2>How we use information</h2>
          <ul>
            <li>To respond to enquiries and provide proposals or services.</li>
            <li>To understand how visitors find and use our website.</li>
            <li>To improve our services and content.</li>
            <li>For legitimate business operations, including records and security.</li>
          </ul>

          <h2>Legal basis and your rights</h2>
          <p>
            We process personal information on the basis of your consent, our legitimate interests
            in responding to enquiries, and to fulfil any agreements we enter into with you. You may
            request access to, correction of, or deletion of your personal information by contacting
            us at {siteConfig.contactEmail}.
          </p>

          <h2>Data sharing</h2>
          <p>
            We do not sell personal information. We may share it with service providers who process
            data on our behalf (for example hosting, email or analytics) under appropriate
            confidentiality and security obligations, or where required by law.
          </p>

          <h2>Data security</h2>
          <p>
            We apply security-conscious engineering practices including encryption in transit,
            access controls and secure storage. Uploaded project files are not served publicly and
            are accessed only by authorised personnel.
          </p>

          <h2>Data retention</h2>
          <p>
            We retain enquiry and project information for as long as reasonably necessary to respond
            to your request and for our legitimate business records, after which it is deleted or
            anonymised.
          </p>

          <h2>Cookies</h2>
          <p>
            See our <a href="/cookies" className="text-brand-700 underline">Cookie Policy</a> for
            details on how we use cookies and similar technologies.
          </p>

          <h2>Contact</h2>
          <p>
            For privacy questions, email {siteConfig.contactEmail}.
          </p>
        </div>
      </div>
    </div>
  );
}
