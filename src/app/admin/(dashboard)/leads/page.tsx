"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { serviceOptions, budgetRanges } from "@/lib/content";

type Lead = {
  id: string;
  referenceNumber: string;
  status: string;
  priority: string;
  source: string | null;
  fullName: string;
  email: string;
  company: string;
  country: string;
  projectTitle: string;
  budgetRange: string | null;
  timeline: string | null;
  createdAt: string;
  services: string[];
  estimatedValue: string | null;
};

const statusOptions = [
  "NEW", "REVIEW", "CONTACTED", "QUALIFIED", "DISCOVERY", "PROPOSAL", "NEGOTIATION", "WON", "LOST", "ON_HOLD",
];
const priorityOptions = ["LOW", "MEDIUM", "HIGH", "URGENT"];

const statusColor: Record<string, string> = {
  NEW: "bg-brand-50 text-brand-700",
  REVIEW: "bg-ink-100 text-ink-700",
  CONTACTED: "bg-blue-50 text-blue-700",
  QUALIFIED: "bg-indigo-50 text-indigo-700",
  DISCOVERY: "bg-violet-50 text-violet-700",
  PROPOSAL: "bg-amber-50 text-amber-700",
  NEGOTIATION: "bg-orange-50 text-orange-700",
  WON: "bg-emerald-50 text-emerald-700",
  LOST: "bg-red-50 text-red-700",
  ON_HOLD: "bg-ink-100 text-ink-500",
};

const priorityColor: Record<string, string> = {
  LOW: "bg-ink-100 text-ink-600",
  MEDIUM: "bg-blue-50 text-blue-700",
  HIGH: "bg-amber-50 text-amber-700",
  URGENT: "bg-red-50 text-red-700",
};

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [sort, setSort] = useState("createdAt");
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [showFilters, setShowFilters] = useState(false);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("limit", "20");
    if (q) params.set("q", q);
    if (status) params.set("status", status);
    if (priority) params.set("priority", priority);
    if (service) params.set("service", service);
    if (budget) params.set("budget", budget);
    params.set("sort", sort);
    params.set("order", order);
    try {
      const res = await fetch(`/api/admin/leads?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to load");
      const json = await res.json();
      setLeads(json.leads);
      setTotal(json.total);
      setPages(json.pages);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [page, q, status, priority, service, budget, sort, order]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  function applySearch(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);
    fetchLeads();
  }

  function resetFilters() {
    setQ(""); setStatus(""); setPriority(""); setService(""); setBudget("");
    setSort("createdAt"); setOrder("desc"); setPage(1);
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-ink-900">Enquiries</h1>
          <p className="text-sm text-ink-500">{total} total</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters((v) => !v)}
            className="btn-outline"
          >
            <Icon name="filter" size={16} />
            Filters
          </button>
          <a href="/api/admin/export" className="btn-outline">
            <Icon name="download" size={16} />
            Export
          </a>
        </div>
      </div>

      {/* Search */}
      <form onSubmit={applySearch} className="flex gap-2">
        <div className="relative flex-1">
          <Icon name="search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search reference, name, company, email, project…"
            className="input pl-9"
          />
        </div>
        <button type="submit" className="btn-primary">Search</button>
      </form>

      {/* Filters */}
      {showFilters && (
        <div className="card grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label className="label">Status</label>
            <select className="input" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
              <option value="">All</option>
              {statusOptions.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Priority</label>
            <select className="input" value={priority} onChange={(e) => { setPriority(e.target.value); setPage(1); }}>
              <option value="">All</option>
              {priorityOptions.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Service</label>
            <select className="input" value={service} onChange={(e) => { setService(e.target.value); setPage(1); }}>
              <option value="">All</option>
              {serviceOptions.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Budget</label>
            <select className="input" value={budget} onChange={(e) => { setBudget(e.target.value); setPage(1); }}>
              <option value="">All</option>
              {budgetRanges.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Sort</label>
            <select
              className="input"
              value={`${sort}:${order}`}
              onChange={(e) => {
                const [s, o] = e.target.value.split(":");
                setSort(s); setOrder(o as "asc" | "desc"); setPage(1);
              }}
            >
              <option value="createdAt:desc">Newest first</option>
              <option value="createdAt:asc">Oldest first</option>
              <option value="priority:desc">Priority (high→low)</option>
              <option value="priority:asc">Priority (low→high)</option>
              <option value="estimatedValue:desc">Value (high→low)</option>
            </select>
          </div>
          <div className="sm:col-span-2 lg:col-span-5">
            <button onClick={resetFilters} className="btn-ghost">Reset filters</button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <p className="px-6 py-10 text-center text-sm text-ink-400">Loading…</p>
        ) : error ? (
          <p className="px-6 py-10 text-center text-sm text-red-600">{error}</p>
        ) : leads.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-ink-400">No enquiries match your filters.</p>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead className="border-b border-ink-100 bg-ink-50/60 text-left text-xs uppercase tracking-wider text-ink-400">
                <tr>
                  <th className="px-4 py-3">Reference</th>
                  <th className="px-4 py-3">Project</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Budget</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {leads.map((l) => (
                  <tr key={l.id} className="hover:bg-ink-50">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink-700">{l.referenceNumber}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink-900">{l.projectTitle}</p>
                      <p className="text-xs text-ink-400">{l.services.slice(0, 2).join(", ")}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-ink-800">{l.company}</p>
                      <p className="text-xs text-ink-400">{l.country}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusColor[l.status] ?? "bg-ink-100 text-ink-600"}`}>
                        {l.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${priorityColor[l.priority] ?? ""}`}>
                        {l.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-ink-600">{l.budgetRange ?? "—"}</td>
                    <td className="px-4 py-3 text-ink-600">{l.source ?? "direct"}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-ink-500">{new Date(l.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <Link href={`/admin/leads/${l.id}`} className="text-brand-700 hover:underline">
                        Open
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-between border-t border-ink-100 px-4 py-3">
            <p className="text-xs text-ink-400">Page {page} of {pages}</p>
            <div className="flex gap-2">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="btn-ghost disabled:opacity-40">
                Previous
              </button>
              <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages} className="btn-ghost disabled:opacity-40">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
