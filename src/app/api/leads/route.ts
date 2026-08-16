import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { projectRequestSchema, sanitizeString } from "@/lib/validation";
import { generateLeadReference } from "@/lib/reference";
import { estimateValueFromBudget } from "@/lib/budget";
import { sendEmail, buildSalesNotificationEmail, buildCustomerConfirmationEmail } from "@/lib/email";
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
import type { EngagementType, ContactMethod } from "@prisma/client";

export const runtime = "nodejs";

function mapEngagement(e?: string): EngagementType | undefined {
  if (!e) return undefined;
  const map: Record<string, EngagementType> = {
    "Fixed Project": "FIXED_PROJECT",
    "Dedicated Team": "DEDICATED_TEAM",
    "Monthly Retainer": "MONTHLY_RETAINER",
    Consulting: "CONSULTING",
    "Long-term Partnership": "LONG_TERM_PARTNERSHIP",
    "Not Sure": "NOT_SURE",
  };
  return map[e];
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  const rl = checkRateLimit(rateLimitKey(ip, "lead"));
  if (!rl.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429, headers: { "Retry-After": String(Math.ceil((rl.resetAt - Date.now()) / 1000)) } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = projectRequestSchema.safeParse(body);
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

  const reference = await generateLeadReference();
  const ua = req.headers.get("user-agent");
  const referrer = req.headers.get("referer") ?? undefined;
  const utm = parseUtm(Object.fromEntries(new URL(req.url).searchParams));
  const source = deriveSource({ utmSource: utm.utmSource, referrer });
  const estimatedValue = estimateValueFromBudget(d.budgetRange);

  try {
    const lead = await prisma.lead.create({
      data: {
        referenceNumber: reference,
        status: "NEW",
        priority: "MEDIUM",
        source,
        fullName: sanitizeString(d.fullName),
        email: d.email,
        phone: d.phone || null,
        company: sanitizeString(d.company),
        jobTitle: d.jobTitle || null,
        country: sanitizeString(d.country),
        city: d.city || null,
        projectTitle: sanitizeString(d.projectTitle),
        projectDescription: sanitizeString(d.projectDescription),
        businessProblem: d.businessProblem || null,
        currentProcess: d.currentProcess || null,
        desiredOutcome: d.desiredOutcome || null,
        existingSystem: d.existingSystem ?? null,
        existingTechnology: d.existingTechnology || null,
        website: d.website || null,
        preferredTechnology: d.preferredTechnology || null,
        cloudPlatform: d.cloudPlatform || null,
        budgetRange: d.budgetRange || null,
        timeline: d.timeline || null,
        engagementType: mapEngagement(d.engagementType),
        preferredContactMethod: (d.preferredContactMethod as ContactMethod) || null,
        preferredMeetingTime: d.preferredMeetingTime || null,
        additionalComments: d.additionalComments || null,
        consent: d.consent,
        utmSource: utm.utmSource,
        utmMedium: utm.utmMedium,
        utmCampaign: utm.utmCampaign,
        utmTerm: utm.utmTerm,
        utmContent: utm.utmContent,
        landingPage: referrer,
        referrer,
        deviceType: getDeviceType(ua),
        estimatedValue: estimatedValue || null,
        conditionalAnswers: d.conditionalAnswers ?? undefined,
        services: {
          create: d.services.map((s) => ({ service: s })),
        },
        integrations: d.integrations?.length
          ? { create: d.integrations.map((i) => ({ integration: i })) }
          : undefined,
        activities: {
          create: [{ type: "CREATED", summary: "Project request submitted" }],
        },
        statusHistory: {
          create: [{ toStatus: "NEW" }],
        },
      },
    });

    logServerEvent("project_form_completed", { reference, source, services: d.services.length });

    // Send notifications (non-blocking failures don't break the response)
    const adminUrl = `${siteConfig.url}/admin/leads/${lead.id}`;
    const salesEmail = buildSalesNotificationEmail({
      reference,
      fullName: lead.fullName,
      email: lead.email,
      phone: lead.phone,
      company: lead.company,
      country: lead.country,
      city: lead.city,
      services: d.services,
      budget: lead.budgetRange,
      timeline: lead.timeline,
      engagement: d.engagementType,
      projectTitle: lead.projectTitle,
      projectDescription: lead.projectDescription,
      adminUrl,
      source,
    });
    const customerEmail = buildCustomerConfirmationEmail({
      reference,
      fullName: lead.fullName,
    });
    customerEmail.to = lead.email;

    await Promise.allSettled([sendEmail(salesEmail), sendEmail(customerEmail)]);

    return NextResponse.json(
      { id: lead.id, reference: lead.referenceNumber },
      { status: 201 }
    );
  } catch (e) {
    console.error("Lead creation failed:", e);
    return NextResponse.json(
      { error: "We couldn't submit your request right now. Please try again or contact us directly." },
      { status: 500 }
    );
  }
}
