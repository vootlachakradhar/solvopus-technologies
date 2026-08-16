import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactSchema, sanitizeString } from "@/lib/validation";
import { generateContactReference } from "@/lib/reference";
import { sendEmail, buildContactNotificationEmail } from "@/lib/email";
import { logServerEvent } from "@/lib/analytics";
import { siteConfig } from "@/lib/config";
import {
  checkRateLimit,
  rateLimitKey,
  getClientIp,
  getDeviceType,
  deriveSource,
  parseUtm,
} from "@/lib/rate-limit";
import type { EnquiryType } from "@prisma/client";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  const rl = checkRateLimit(rateLimitKey(ip, "contact"));
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        issues: parsed.error.issues.map((i) => ({ field: i.path.join("."), message: i.message })),
      },
      { status: 422 }
    );
  }
  const d = parsed.data;

  const reference = await generateContactReference();
  const ua = req.headers.get("user-agent");
  const referrer = req.headers.get("referer") ?? undefined;
  const utm = parseUtm(Object.fromEntries(new URL(req.url).searchParams));
  const source = deriveSource({ utmSource: utm.utmSource, referrer });

  try {
    const sub = await prisma.contactSubmission.create({
      data: {
        referenceNumber: reference,
        name: sanitizeString(d.name),
        company: d.company || null,
        email: d.email,
        phone: d.phone || null,
        enquiryType: (d.enquiryType as EnquiryType) ?? "GENERAL",
        message: sanitizeString(d.message),
        consent: d.consent,
        utmSource: utm.utmSource,
        utmMedium: utm.utmMedium,
        utmCampaign: utm.utmCampaign,
        landingPage: referrer,
        referrer,
        deviceType: getDeviceType(ua),
      },
    });

    logServerEvent("contact_form_submitted", { reference, source, type: d.enquiryType });

    const adminUrl = `${siteConfig.url}/admin/contacts/${sub.id}`;
    const email = buildContactNotificationEmail({
      reference,
      name: sub.name,
      email: sub.email,
      company: sub.company,
      enquiryType: sub.enquiryType,
      message: sub.message,
      adminUrl,
    });
    await Promise.allSettled([sendEmail(email)]);

    return NextResponse.json({ id: sub.id, reference: sub.referenceNumber }, { status: 201 });
  } catch (e) {
    console.error("Contact submission failed:", e);
    return NextResponse.json(
      { error: "We couldn't submit your enquiry right now. Please try again or email us directly." },
      { status: 500 }
    );
  }
}
