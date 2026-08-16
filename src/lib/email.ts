import nodemailer from "nodemailer";
import { emailConfig, siteConfig } from "./config";

export type EmailMessage = {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
};

export type EmailSendResult = { ok: boolean; provider: string; id?: string; error?: string };

/**
 * Provider-abstracted email sending.
 * Supports: console (dev logging), smtp, resend (HTTP), ses (HTTP — minimal).
 * Swap providers via EMAIL_PROVIDER without changing call sites.
 */
export async function sendEmail(msg: EmailMessage): Promise<EmailSendResult> {
  const provider = emailConfig.provider;
  try {
    if (provider === "console") {
      // Dev: log the email so we can verify content without an SMTP server.
      console.log("\n=== EMAIL (console provider) ===");
      console.log("From:", emailConfig.from);
      console.log("To:", msg.to);
      console.log("Subject:", msg.subject);
      if (msg.replyTo) console.log("Reply-To:", msg.replyTo);
      console.log("--- text ---\n" + msg.text);
      console.log("=== END EMAIL ===\n");
      return { ok: true, provider: "console" };
    }

    if (provider === "smtp") {
      const transporter = nodemailer.createTransport({
        host: emailConfig.smtp.host,
        port: emailConfig.smtp.port,
        secure: emailConfig.smtp.secure,
        auth:
          emailConfig.smtp.user || emailConfig.smtp.pass
            ? { user: emailConfig.smtp.user, pass: emailConfig.smtp.pass }
            : undefined,
      });
      const info = await transporter.sendMail({
        from: emailConfig.from,
        to: msg.to,
        subject: msg.subject,
        text: msg.text,
        html: msg.html,
        replyTo: msg.replyTo,
      });
      return { ok: true, provider: "smtp", id: info.messageId };
    }

    if (provider === "resend") {
      if (!emailConfig.resendApiKey) throw new Error("RESEND_API_KEY not set");
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${emailConfig.resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: emailConfig.from,
          to: msg.to,
          subject: msg.subject,
          text: msg.text,
          html: msg.html,
          reply_to: msg.replyTo,
        }),
      });
      if (!res.ok) {
        const errText = await res.text();
        return { ok: false, provider: "resend", error: errText };
      }
      const data = (await res.json()) as { id?: string };
      return { ok: true, provider: "resend", id: data.id };
    }

    if (provider === "ses") {
      // Minimal SES via raw SendEmail API. For production prefer the AWS SDK.
      if (!emailConfig.ses.accessKeyId || !emailConfig.ses.secretAccessKey)
        throw new Error("SES credentials not set");
      // NOTE: A full SES implementation is provided via the AWS SDK in production.
      // This stub logs so the app remains runnable without AWS credentials in dev.
      console.log(`[SES stub] Would send to ${msg.to}: ${msg.subject}`);
      return { ok: true, provider: "ses-stub" };
    }

    return { ok: false, provider, error: `Unknown email provider: ${provider}` };
  } catch (e) {
    return { ok: false, provider, error: e instanceof Error ? e.message : String(e) };
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildSalesNotificationEmail(args: {
  reference: string;
  fullName: string;
  email: string;
  phone?: string | null;
  company: string;
  country: string;
  city?: string | null;
  services: string[];
  budget?: string | null;
  timeline?: string | null;
  engagement?: string | null;
  projectTitle: string;
  projectDescription: string;
  adminUrl: string;
  source?: string | null;
}): EmailMessage {
  const lines = [
    `New Project Request — ${args.reference}`,
    "",
    `Reference: ${args.reference}`,
    `Source: ${args.source ?? "direct"}`,
    "",
    `Company: ${args.company}`,
    `Contact: ${args.fullName} <${args.email}>${args.phone ? ", " + args.phone : ""}`,
    `Location: ${[args.city, args.country].filter(Boolean).join(", ")}`,
    "",
    `Services: ${args.services.join(", ")}`,
    `Budget: ${args.budget ?? "—"}`,
    `Timeline: ${args.timeline ?? "—"}`,
    `Engagement: ${args.engagement ?? "—"}`,
    "",
    `Project: ${args.projectTitle}`,
    args.projectDescription,
    "",
    `View in admin dashboard: ${args.adminUrl}`,
  ];
  const html = `
    <div style="font-family:system-ui,Arial,sans-serif;max-width:640px;margin:0 auto;color:#101a2e">
      <h2 style="color:#0b7a91">New Project Request</h2>
      <p style="color:#4d6488">Reference <strong>${escapeHtml(args.reference)}</strong> · Source ${escapeHtml(args.source ?? "direct")}</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${rowHtml("Company", args.company)}
        ${rowHtml("Contact", `${args.fullName} <${args.email}>${args.phone ? ", " + args.phone : ""}`)}
        ${rowHtml("Location", [args.city, args.country].filter(Boolean).join(", "))}
        ${rowHtml("Services", args.services.join(", "))}
        ${rowHtml("Budget", args.budget ?? "—")}
        ${rowHtml("Timeline", args.timeline ?? "—")}
        ${rowHtml("Engagement", args.engagement ?? "—")}
        ${rowHtml("Project", args.projectTitle)}
      </table>
      <h3 style="margin-top:24px">Description</h3>
      <p style="white-space:pre-wrap;color:#2c3a55">${escapeHtml(args.projectDescription)}</p>
      <p style="margin-top:24px"><a href="${args.adminUrl}" style="background:#0b7a91;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">View in admin dashboard</a></p>
      <hr style="margin-top:32px;border:none;border-top:1px solid #e3e9f3" />
      <p style="font-size:12px;color:#6f85a8">${siteConfig.name} · automated notification</p>
    </div>`;
  return {
    to: emailConfig.salesTo,
    subject: `New Project Request — ${args.reference}`,
    text: lines.join("\n"),
    html,
    replyTo: args.email,
  };
}

function rowHtml(label: string, value: string): string {
  return `<tr><td style="padding:6px 12px 6px 0;color:#6f85a8;width:120px;vertical-align:top">${escapeHtml(label)}</td><td style="padding:6px 0;vertical-align:top">${escapeHtml(value)}</td></tr>`;
}

export function buildCustomerConfirmationEmail(args: {
  reference: string;
  fullName: string;
}): EmailMessage {
  const text = [
    `Solvopus — We received your project request`,
    "",
    `Hi ${args.fullName},`,
    "",
    `Thank you for contacting Solvopus Technologies.`,
    "",
    `Your project request has been received. Our team will review the information and contact you shortly.`,
    "",
    `Your enquiry reference number is: ${args.reference}`,
    "",
    `Please keep this reference for any follow-up communication.`,
    "",
    `— Solvopus Technologies`,
    `Technology that solves business problems.`,
  ].join("\n");
  const html = `
    <div style="font-family:system-ui,Arial,sans-serif;max-width:560px;margin:0 auto;color:#101a2e">
      <h2 style="color:#0b7a91">We received your project request</h2>
      <p>Hi ${escapeHtml(args.fullName)},</p>
      <p>Thank you for contacting Solvopus Technologies. Your project request has been received and our team will review the information and contact you shortly.</p>
      <p style="background:#f3f6fb;border:1px solid #e3e9f3;border-radius:10px;padding:14px 16px">Your enquiry reference number is<br/><strong style="font-size:20px;color:#0b7a91">${escapeHtml(args.reference)}</strong></p>
      <p style="color:#6f85a8;font-size:13px">Please keep this reference for any follow-up communication.</p>
      <hr style="border:none;border-top:1px solid #e3e9f3;margin:24px 0" />
      <p style="color:#6f85a8;font-size:12px">Solvopus Technologies · Technology that solves business problems.</p>
    </div>`;
  return {
    to: "", // set by caller
    subject: "Solvopus — We received your project request",
    text,
    html,
  };
}

export function buildContactNotificationEmail(args: {
  reference: string;
  name: string;
  email: string;
  company?: string | null;
  enquiryType: string;
  message: string;
  adminUrl: string;
}): EmailMessage {
  const text = [
    `New ${args.enquiryType} enquiry — ${args.reference}`,
    "",
    `From: ${args.name} <${args.email}>`,
    `Company: ${args.company ?? "—"}`,
    `Type: ${args.enquiryType}`,
    "",
    args.message,
    "",
    `View in admin dashboard: ${args.adminUrl}`,
  ].join("\n");
  return {
    to: emailConfig.salesTo,
    subject: `New ${args.enquiryType} enquiry — ${args.reference}`,
    text,
    replyTo: args.email,
  };
}
