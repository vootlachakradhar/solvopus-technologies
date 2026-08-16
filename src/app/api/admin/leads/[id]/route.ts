import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import type { LeadStatus, LeadPriority, Prisma } from "@prisma/client";

export const runtime = "nodejs";

const statusValues: LeadStatus[] = [
  "NEW", "REVIEW", "CONTACTED", "QUALIFIED", "DISCOVERY", "PROPOSAL", "NEGOTIATION", "WON", "LOST", "ON_HOLD",
];
const priorityValues: LeadPriority[] = ["LOW", "MEDIUM", "HIGH", "URGENT"];

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const lead = await prisma.lead.findUnique({
    where: { id: params.id },
    include: {
      services: true,
      integrations: true,
      attachments: { orderBy: { uploadedAt: "desc" } },
      notes: { include: { author: { select: { name: true } } }, orderBy: { createdAt: "desc" } },
      activities: { include: { actor: { select: { name: true } } }, orderBy: { createdAt: "desc" } },
      statusHistory: { include: { changedBy: { select: { name: true } } }, orderBy: { createdAt: "desc" } },
      assignedTo: { select: { id: true, name: true } },
    },
  });
  if (!lead) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // record view
  await prisma.leadActivity
    .create({ data: { leadId: lead.id, actorId: user.id, type: "VIEWED", summary: "Viewed in admin" } })
    .catch(() => {});

  return NextResponse.json({
    ...lead,
    estimatedValue: lead.estimatedValue?.toString(),
    contractValue: lead.contractValue?.toString(),
  });
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const lead = await prisma.lead.findUnique({ where: { id: params.id }, select: { id: true, status: true, priority: true, assignedToId: true } });
  if (!lead) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const data: Record<string, unknown> = {};
  type ActivitySeed = {
    type: "STATUS_CHANGE" | "PRIORITY_CHANGE" | "ASSIGN" | "FOLLOW_UP";
    summary: string;
    meta?: Record<string, unknown>;
  };
  const activities: ActivitySeed[] = [];
  const statusHistory: { toStatus: LeadStatus; fromStatus?: LeadStatus; changedById: string; reason?: string }[] = [];

  if (typeof body.status === "string" && statusValues.includes(body.status as LeadStatus) && body.status !== lead.status) {
    data.status = body.status;
    activities.push({ type: "STATUS_CHANGE", summary: `Status: ${lead.status} → ${body.status}`, meta: { from: lead.status, to: body.status } });
    statusHistory.push({ toStatus: body.status as LeadStatus, fromStatus: lead.status, changedById: user.id, reason: typeof body.reason === "string" ? body.reason : undefined });
    if (body.status === "CONTACTED" && !lead.status) {
      data.contactedAt = new Date();
    }
  }
  if (typeof body.priority === "string" && priorityValues.includes(body.priority as LeadPriority) && body.priority !== lead.priority) {
    data.priority = body.priority;
    activities.push({ type: "PRIORITY_CHANGE", summary: `Priority: ${lead.priority} → ${body.priority}` });
  }
  if (typeof body.assignedToId === "string") {
    data.assignedToId = body.assignedToId || null;
    activities.push({ type: "ASSIGN", summary: body.assignedToId ? `Assigned to user ${body.assignedToId}` : "Unassigned" });
  }
  if (body.followUpAt) {
    const d = new Date(String(body.followUpAt));
    if (!Number.isNaN(d.getTime())) {
      data.followUpAt = d;
      activities.push({ type: "FOLLOW_UP", summary: `Follow-up scheduled for ${d.toISOString().slice(0, 10)}` });
    }
  }
  // Won/Lost capture
  if (body.contractValue !== undefined) data.contractValue = body.contractValue === "" || body.contractValue === null ? null : Number(body.contractValue);
  if (body.startDate) data.startDate = new Date(String(body.startDate));
  if (typeof body.projectManager === "string") data.projectManager = body.projectManager || null;
  if (typeof body.serviceCategory === "string") data.serviceCategory = body.serviceCategory || null;
  if (body.expectedCompletion) data.expectedCompletion = new Date(String(body.expectedCompletion));
  if (typeof body.lostReason === "string") data.lostReason = body.lostReason || null;

  const updated = await prisma.lead.update({ where: { id: params.id }, data });

  if (activities.length) {
    await prisma.leadActivity.createMany({
      data: activities.map((a) => ({
        leadId: params.id,
        actorId: user.id,
        type: a.type,
        summary: a.summary,
        meta: (a.meta ?? undefined) as Prisma.InputJsonValue,
      })),
    });
  }
  if (statusHistory.length) {
    await prisma.leadStatusHistory.createMany({ data: statusHistory.map((s) => ({ leadId: params.id, ...s })) });
  }

  await prisma.auditLog.create({
    data: { userId: user.id, action: "lead_update", target: params.id, meta: body as Prisma.InputJsonValue },
  });

  return NextResponse.json({ ...updated, estimatedValue: updated.estimatedValue?.toString(), contractValue: updated.contractValue?.toString() });
}
