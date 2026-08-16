/**
 * Centralised, environment-driven site configuration.
 * All public company information is configurable here so it can be changed
 * without code edits. Nothing here is fabricated — empty values mean
 * "not yet set" and the UI hides them accordingly.
 */

function env(key: string, fallback = ""): string {
  const v = process.env[key];
  return v === undefined || v === null ? fallback : v;
}

function envBool(key: string, fallback = false): boolean {
  const v = process.env[key];
  if (v === undefined || v === null) return fallback;
  return v === "true" || v === "1" || v === "yes";
}

export const siteConfig = {
  name: env("APP_NAME", "Solvopus Technologies"),
  tagline: "Technology that solves business problems.",
  secondaryTagline: "Build smarter. Operate better. Grow faster.",
  url: env("APP_URL", "http://localhost:3000"),
  // Contact
  contactEmail: env("PUBLIC_CONTACT_EMAIL", "hello@solvopus.com"),
  salesEmail: env("PUBLIC_SALES_EMAIL", "sales@solvopus.com"),
  careersEmail: env("PUBLIC_CAREERS_EMAIL", "careers@solvopus.com"),
  partnershipsEmail: env("PUBLIC_PARTNERSHIPS_EMAIL", "partners@solvopus.com"),
  phone: env("PUBLIC_PHONE", ""),
  address: env("PUBLIC_ADDRESS", ""),
  hours: env("PUBLIC_HOURS", "Monday – Friday, 9:00 – 18:00 IST"),
  // Social (empty until real accounts exist)
  social: {
    linkedin: env("PUBLIC_LINKEDIN", ""),
    instagram: env("PUBLIC_INSTAGRAM", ""),
    youtube: env("PUBLIC_YOUTUBE", ""),
    x: env("PUBLIC_X", ""),
  },
  // Internal
  emailFrom: env("EMAIL_FROM", "no-reply@solvopus.com"),
  emailSalesTo: env("EMAIL_SALES_TO", "sales@solvopus.com"),
} as const;

export const authConfig = {
  secret: env("AUTH_SECRET", "dev-insecure-secret-change-me"),
  cookieName: env("SESSION_COOKIE_NAME", "solvopus_admin_session"),
  maxAgeHours: Number(env("SESSION_MAX_AGE_HOURS", "12")) || 12,
};

export const storageConfig = {
  provider: env("STORAGE_PROVIDER", "local") as "local" | "s3",
  localDir: env("STORAGE_LOCAL_DIR", "uploads"),
  bucket: env("STORAGE_BUCKET", ""),
  region: env("STORAGE_REGION", ""),
  accessKeyId: env("STORAGE_ACCESS_KEY_ID", ""),
  secretAccessKey: env("STORAGE_SECRET_ACCESS_KEY", ""),
  endpoint: env("STORAGE_ENDPOINT", ""),
  publicBaseUrl: env("STORAGE_PUBLIC_BASE_URL", ""),
};

export const emailConfig = {
  provider: env("EMAIL_PROVIDER", "console") as "console" | "smtp" | "resend" | "ses",
  from: env("EMAIL_FROM", "no-reply@solvopus.com"),
  salesTo: env("EMAIL_SALES_TO", "sales@solvopus.com"),
  smtp: {
    host: env("SMTP_HOST", ""),
    port: Number(env("SMTP_PORT", "587")) || 587,
    user: env("SMTP_USER", ""),
    pass: env("SMTP_PASSWORD", ""),
    secure: envBool("SMTP_SECURE", false),
  },
  resendApiKey: env("RESEND_API_KEY", ""),
  ses: {
    region: env("SES_REGION", "us-east-1"),
    accessKeyId: env("SES_ACCESS_KEY_ID", ""),
    secretAccessKey: env("SES_SECRET_ACCESS_KEY", ""),
  },
};

export const analyticsConfig = {
  provider: env("ANALYTICS_PROVIDER", "none") as
    | "none"
    | "ga"
    | "gtm"
    | "meta"
    | "linkedin",
  id: env("ANALYTICS_ID", ""),
  metaPixelId: env("META_PIXEL_ID", ""),
  linkedinInsightTagId: env("LINKEDIN_INSIGHT_TAG_ID", ""),
  gtmId: env("GTM_ID", ""),
};

export const captchaConfig = {
  provider: env("CAPTCHA_PROVIDER", "none") as "none" | "turnstile" | "recaptcha",
  siteKey: env("CAPTCHA_SITE_KEY", ""),
  secret: env("CAPTCHA_SECRET", ""),
};

export const uploadConfig = {
  maxFileMb: Number(env("UPLOAD_MAX_FILE_MB", "10")) || 10,
  allowedTypes: env("UPLOAD_ALLOWED_TYPES", "pdf,doc,docx,xls,xlsx,csv,png,jpg,jpeg,txt")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean),
};

export const rateLimitConfig = {
  windowMinutes: Number(env("RATE_LIMIT_WINDOW_MINUTES", "15")) || 15,
  maxSubmissions: Number(env("RATE_LIMIT_MAX_SUBMISSIONS", "5")) || 5,
};

export const adminBootstrap = {
  name: env("ADMIN_BOOTSTRAP_NAME", "Solvopus Admin"),
  email: env("ADMIN_BOOTSTRAP_EMAIL", "admin@solvopus.com"),
  password: env("ADMIN_BOOTSTRAP_PASSWORD", "ChangeMeNow!2026"),
};
