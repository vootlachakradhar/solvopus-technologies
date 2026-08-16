import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(_req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const [
    total,
    newCount,
    qualified,
    proposals,
    won,
    lost,
    todayCount,
    weekCount,
    monthCount,
    pipelineValueAgg,
    wonValueAgg,
    byMonthRaw,
    byServiceRaw,
    byBudgetRaw,
    bySourceRaw,
    byStatusRaw,
  ] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({ where: { status: "NEW" } }),
    prisma.lead.count({ where: { status: "QUALIFIED" } }),
    prisma.lead.count({ where: { status: "PROPOSAL" } }),
    prisma.lead.count({ where: { status: "WON" } }),
    prisma.lead.count({ where: { status: "LOST" } }),
    prisma.lead.count({ where: { createdAt: { gte: startOfToday } } }),
    prisma.lead.count({ where: { createdAt: { gte: startOfWeek } } }),
    prisma.lead.count({ where: { createdAt: { gte: startOfMonth } } }),
    prisma.lead.aggregate({ _sum: { estimatedValue: true }, where: { status: { in: ["NEW", "REVIEW", "CONTACTED", "QUALIFIED", "DISCOVERY", "PROPOSAL", "NEGOTIATION"] } } }),
    prisma.lead.aggregate({ _sum: { contractValue: true }, where: { status: "WON" } }),
    prisma.lead.findMany({
      where: { createdAt: { gte: sixMonthsAgo } },
      select: { createdAt: true, status: true, services: { select: { service: true } }, budgetRange: true, source: true },
    }),
    prisma.leadService.groupBy({ by: ["service"], _count: true, orderBy: { _count: { service: "desc" } }, take: 10 }),
    prisma.lead.groupBy({ by: ["budgetRange"], _count: true }),
    prisma.lead.groupBy({ by: ["source"], _count: true, orderBy: { _count: { source: "desc" } } }),
    prisma.lead.groupBy({ by: ["status"], _count: true }),
  ]);

  // Enquiries by month (last 6 months)
  const months: { label: string; key: string; count: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = d.toLocaleString("en", { month: "short" });
    const count = byMonthRaw.filter((l) => {
      const lk = `${l.createdAt.getFullYear()}-${String(l.createdAt.getMonth() + 1).padStart(2, "0")}`;
      return lk === key;
    }).length;
    months.push({ label, key, count });
  }

  // Conversion: won / (won + lost)
  const closed = won + lost;
  const conversion = closed > 0 ? Math.round((won / closed) * 100) : 0;

  return NextResponse.json({
    counts: {
      total,
      new: newCount,
      qualified,
      proposals,
      won,
      lost,
      today: todayCount,
      week: weekCount,
      month: monthCount,
    },
    pipelineValue: pipelineValueAgg._sum.estimatedValue?.toString() ?? "0",
    wonValue: wonValueAgg._sum.contractValue?.toString() ?? "0",
    conversion,
    charts: {
      byMonth: months,
      byService: byServiceRaw.map((s) => ({ service: s.service, count: s._count })),
      byBudget: byBudgetRaw.map((b) => ({ budget: b.budgetRange ?? "Not specified", count: b._count })),
      bySource: bySourceRaw.map((s) => ({ source: s.source ?? "direct", count: s._count })),
      byStatus: byStatusRaw.map((s) => ({ status: s.status, count: s._count })),
    },
  });
}
