import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";

function csvCell(v: unknown): string {
  const s = v == null ? "" : String(v);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export async function GET(_req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    include: { services: { select: { service: true } } },
    take: 5000,
  });

  const headers = [
    "reference", "createdAt", "status", "priority", "source",
    "fullName", "email", "phone", "company", "jobTitle", "country", "city",
    "services", "projectTitle", "projectDescription", "businessProblem",
    "currentProcess", "desiredOutcome", "existingSystem", "existingTechnology",
    "website", "preferredTechnology", "cloudPlatform", "integrations",
    "budgetRange", "timeline", "engagementType", "preferredContactMethod",
    "preferredMeetingTime", "additionalComments", "estimatedValue",
    "contractValue", "lostReason", "assignedToId", "followUpAt",
  ];

  const rows = leads.map((l) =>
    [
      l.referenceNumber,
      l.createdAt.toISOString(),
      l.status,
      l.priority,
      l.source,
      l.fullName,
      l.email,
      l.phone,
      l.company,
      l.jobTitle,
      l.country,
      l.city,
      l.services.map((s) => s.service).join("; "),
      l.projectTitle,
      l.projectDescription,
      l.businessProblem,
      l.currentProcess,
      l.desiredOutcome,
      l.existingSystem,
      l.existingTechnology,
      l.website,
      l.preferredTechnology,
      l.cloudPlatform,
      "", // integrations omitted from export for brevity
      l.budgetRange,
      l.timeline,
      l.engagementType,
      l.preferredContactMethod,
      l.preferredMeetingTime,
      l.additionalComments,
      l.estimatedValue?.toString(),
      l.contractValue?.toString(),
      l.lostReason,
      l.assignedToId,
      l.followUpAt?.toISOString(),
    ]
      .map(csvCell)
      .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="solvopus-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
