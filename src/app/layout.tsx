import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Analytics, { AnalyticsNoScript } from "@/components/Analytics";
import { siteConfig } from "@/lib/config";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#080d1a" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Solvopus Technologies — Technology that solves business problems",
    template: "%s · Solvopus Technologies",
  },
  description:
    "Solvopus Technologies helps businesses design, build and scale software, AI, data and digital solutions that solve real business problems.",
  keywords: [
    "software development company India",
    "AI solutions",
    "digital transformation",
    "cloud services",
    "data engineering",
    "SaaS development",
    "digital marketing",
    "IT consulting",
  ],
  applicationName: "Solvopus Technologies",
  authors: [{ name: "Solvopus Technologies" }],
  creator: "Solvopus Technologies",
  publisher: "Solvopus Technologies",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: "Solvopus Technologies",
    title: "Solvopus Technologies — Technology that solves business problems",
    description:
      "We help businesses design, build and scale software, AI, data and digital solutions that solve real business problems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Solvopus Technologies",
    description:
      "Technology that solves business problems. Software, AI, data and digital solutions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Solvopus Technologies",
  url: siteConfig.url,
  description:
    "Technology solutions company focused on helping businesses solve complex problems through software, data, AI and digital technologies.",
  slogan: "Technology that solves business problems.",
  email: siteConfig.contactEmail,
  sameAs: [siteConfig.social.linkedin, siteConfig.social.x, siteConfig.social.youtube].filter(
    Boolean
  ),
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Solvopus Technologies",
  url: siteConfig.url,
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteConfig.url}/insights?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-white font-sans text-ink-900 antialiased">
        <AnalyticsNoScript />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
