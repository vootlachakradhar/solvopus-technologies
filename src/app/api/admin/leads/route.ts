import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import type { LeadStatus, LeadPriority } from "@prisma/client";

export const runtime = "nodejs";

const statusValues: LeadStatus[] = [
  "NEW", "REVIEW", "CONTACTED", "QUALIFIED", "DISCOVERY", "PROPOSAL", "NEGOTIATION", "WON", "LOST", "ON_HOLD",
];
const priorityValues: LeadPriority[] = ["LOW", "MEDIUM", "HIGH", "URGENT"];

export async function GET(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const url = new URL(req.url);
  const sp = url.searchParams;
  const page = Math.max(1, parseInt(sp.get("page") ?? "1", 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(sp.get("limit") ?? "20", 10) || 20));
  const q = sp.get("q")?.trim() || undefined;
  const status = sp.get("status")?.toUpperCase();
  const priority = sp.get("priority")?.toUpperCase();
  const service = sp.get("service") || undefined;
  const budget = sp.get("budget") || undefined;
  const country = sp.get("country") || undefined;
  const source = sp.get("source") || undefined;
  const assignedToId = sp.get("assignedToId") || undefined;
  const from = sp.get("from");
  const to = sp.get("to");
  const sort = sp.get("sort") || "createdAt";
  const order = (sp.get("order") || "desc") === "asc" ? "asc" : "desc";

  const where: Record<string, unknown> = {};
  if (q) {
    where.OR = [
      { referenceNumber: { contains: q, mode: "insensitive" } },
      { fullName: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
      { company: { contains: q, mode: "insensitive" } },
      { projectTitle: { contains: q, mode: "insensitive" } },
    ];
  }
  if (status && statusValues.includes(status as LeadStatus)) where.status = status;
  if (priority && priorityValues.includes(priority as LeadPriority)) where.priority = priority;
  if (service) where.services = { some: { service } };
  if (budget) where.budgetRange = budget;
  if (country) where.country = { contains: country, mode: "insensitive" };
  if (source) where.source = source;
  if (assignedToId) where.assignedToId = assignedToId;
  if (from || to) {
    where.createdAt = {};
    if (from) (where.createdAt as Record<string, unknown>).gte = new Date(from);
    if (to) (where.createdAt as Record<string, unknown>).lte = new Date(to);
  }

  const orderBy: Record<string, "asc" | "desc"> = { [sort]: order };

  const [total, leads] = await Promise.all([
    prisma.lead.count({ where }),
    prisma.lead.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      include: {
        services: { select: { service: true } },
        assignedTo: { select: { id: true, name: true } },
      },
    }),
  ]);

  return NextResponse.json({
    total,
    page,
    limit,
    pages: Math.ceil(total / limit),
    leads: leads.map((l) => ({
      ...l,
      services: l.services.map((s) => s.service),
      estimatedValue: l.estimatedValue?.toString(),
      contractValue: l.contractValue?.toString(),
    })),
  });
}
