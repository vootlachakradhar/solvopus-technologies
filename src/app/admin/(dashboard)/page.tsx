import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

function Stat({
  label,
  value,
  icon,
  tone = "default",
}: {
  label: string;
  value: string | number;
  icon: "mail" | "user" | "check-circle" | "document" | "trending-up" | "chart" | "clock" | "calendar";
  tone?: "default" | "brand" | "green" | "red";
}) {
  const toneCls =
    tone === "brand"
      ? "bg-brand-50 text-brand-700"
      : tone === "green"
      ? "bg-emerald-50 text-emerald-700"
      : tone === "red"
      ? "bg-red-50 text-red-700"
      : "bg-ink-100 text-ink-700";
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-ink-500">{label}</span>
        <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${toneCls}`}>
          <Icon name={icon} size={16} />
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold text-ink-900">{value}</p>
    </div>
  );
}

function BarRow({ label, value, max, color = "bg-brand-500" }: { label: string; value: number; max: number; color?: string }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="w-32 shrink-0 truncate text-sm text-ink-600">{label}</span>
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-ink-100">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="w-8 shrink-0 text-right text-sm font-medium text-ink-800">{value}</span>
    </div>
  );
}

export default async function AdminDashboardPage() {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = new Date(startOfToday);
  startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const [
    total, newCount, qualified, proposals, won, lost,
    todayCount, weekCount, monthCount,
    pipelineAgg, wonAgg,
    recentLeads,
    byMonthLeads,
    byService,
    bySource,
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
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 6, include: { services: { select: { service: true } } } }),
    prisma.lead.findMany({ where: { createdAt: { gte: sixMonthsAgo } }, select: { createdAt: true } }),
    prisma.leadService.groupBy({ by: ["service"], _count: true, orderBy: { _count: { service: "desc" } }, take: 6 }),
    prisma.lead.groupBy({ by: ["source"], _count: true, orderBy: { _count: { source: "desc" } }, take: 6 }),
  ]);

  const months: { label: string; count: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    months.push({
      label: d.toLocaleString("en", { month: "short" }),
      count: byMonthLeads.filter((l) => `${l.createdAt.getFullYear()}-${String(l.createdAt.getMonth() + 1).padStart(2, "0")}` === key).length,
    });
  }
  const maxMonth = Math.max(1, ...months.map((m) => m.count));
  const maxService = Math.max(1, ...byService.map((s) => s._count));
  const maxSource = Math.max(1, ...bySource.map((s) => s._count));
  const closed = won + lost;
  const conversion = closed > 0 ? Math.round((won / closed) * 100) : 0;

  const fmtINR = (v: string | number | null | undefined) => {
    const n = typeof v === "string" ? parseFloat(v) : v;
    if (!n || Number.isNaN(n)) return "₹0";
    return "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  };

  const pipelineValueStr = pipelineAgg._sum.estimatedValue
    ? pipelineAgg._sum.estimatedValue.toString()
    : "0";
  const wonValueStr = wonAgg._sum.contractValue ? wonAgg._sum.contractValue.toString() : "0";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900">Dashboard</h1>
          <p className="text-sm text-ink-500">Overview of enquiries and pipeline.</p>
        </div>
        <Link href="/admin/leads" className="btn-primary">
          View enquiries
          <Icon name="arrow-right" size={16} />
        </Link>
      </div>

      {/* Top stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Total enquiries" value={total} icon="mail" />
        <Stat label="New" value={newCount} icon="mail" tone="brand" />
        <Stat label="Qualified" value={qualified} icon="user" tone="brand" />
        <Stat label="Proposals" value={proposals} icon="document" />
        <Stat label="Won" value={won} icon="check-circle" tone="green" />
        <Stat label="Lost" value={lost} icon="trending-up" tone="red" />
        <Stat label="Conversion" value={`${conversion}%`} icon="chart" />
        <Stat label="Pipeline value" value={fmtINR(pipelineValueStr)} icon="trending-up" tone="brand" />
      </div>

      {/* Period stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Today" value={todayCount} icon="clock" />
        <Stat label="This week" value={weekCount} icon="calendar" />
        <Stat label="This month" value={monthCount} icon="calendar" />
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-base font-semibold text-ink-900">Enquiries by month</h2>
          <div className="mt-6 space-y-3">
            {months.map((m) => (
              <BarRow key={m.label} label={m.label} value={m.count} max={maxMonth} />
            ))}
          </div>
        </div>
        <div className="card p-6">
          <h2 className="text-base font-semibold text-ink-900">Top requested services</h2>
          <div className="mt-6 space-y-3">
            {byService.length === 0 && <p className="text-sm text-ink-400">No data yet.</p>}
            {byService.map((s) => (
              <BarRow key={s.service} label={s.service} value={s._count} max={maxService} color="bg-accent-500" />
            ))}
          </div>
        </div>
        <div className="card p-6">
          <h2 className="text-base font-semibold text-ink-900">Lead sources</h2>
          <div className="mt-6 space-y-3">
            {bySource.length === 0 && <p className="text-sm text-ink-400">No data yet.</p>}
            {bySource.map((s) => (
              <BarRow key={s.source ?? "direct"} label={s.source ?? "direct"} value={s._count} max={maxSource} color="bg-ink-700" />
            ))}
          </div>
        </div>
        <div className="card p-6">
          <h2 className="text-base font-semibold text-ink-900">Pipeline summary</h2>
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between rounded-lg bg-ink-50 px-4 py-3">
              <span className="text-sm text-ink-600">Estimated pipeline value</span>
              <span className="font-semibold text-ink-900">{fmtINR(pipelineValueStr)}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-emerald-50 px-4 py-3">
              <span className="text-sm text-emerald-700">Won contract value</span>
              <span className="font-semibold text-emerald-800">{fmtINR(wonValueStr)}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-brand-50 px-4 py-3">
              <span className="text-sm text-brand-700">Conversion rate</span>
              <span className="font-semibold text-brand-800">{conversion}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent enquiries */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-ink-100 px-6 py-4">
          <h2 className="text-base font-semibold text-ink-900">Recent enquiries</h2>
          <Link href="/admin/leads" className="text-sm font-medium text-brand-700">View all</Link>
        </div>
        {recentLeads.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-ink-400">No enquiries yet.</p>
        ) : (
          <div className="divide-y divide-ink-100">
            {recentLeads.map((l) => (
              <Link
                key={l.id}
                href={`/admin/leads/${l.id}`}
                className="flex items-center justify-between px-6 py-4 hover:bg-ink-50"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink-900">{l.projectTitle}</p>
                  <p className="truncate text-xs text-ink-500">
                    {l.referenceNumber} · {l.company} · {l.fullName}
                  </p>
                </div>
                <div className="ml-4 flex shrink-0 items-center gap-3">
                  <span className="hidden text-xs text-ink-400 sm:block">
                    {l.createdAt.toLocaleDateString()}
                  </span>
                  <Icon name="chevron-right" size={16} className="text-ink-300" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
