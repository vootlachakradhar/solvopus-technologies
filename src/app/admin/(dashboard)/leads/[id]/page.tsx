"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Icon from "@/components/Icon";

type Attachment = { id: string; originalName: string; mimeType: string; sizeBytes: number; uploadedAt: string };
type Note = { id: string; content: string; isInternal: boolean; createdAt: string; author: { name: string | null } | null };
type Activity = { id: string; type: string; summary: string; createdAt: string; actor: { name: string | null } | null };
type StatusHistory = { id: string; fromStatus: string | null; toStatus: string; reason: string | null; createdAt: string; changedBy: { name: string | null } | null };

type Lead = {
  id: string;
  referenceNumber: string;
  status: string;
  priority: string;
  source: string | null;
  fullName: string;
  email: string;
  phone: string | null;
  company: string;
  jobTitle: string | null;
  country: string;
  city: string | null;
  projectTitle: string;
  projectDescription: string;
  businessProblem: string | null;
  currentProcess: string | null;
  desiredOutcome: string | null;
  existingSystem: boolean | null;
  existingTechnology: string | null;
  website: string | null;
  preferredTechnology: string | null;
  cloudPlatform: string | null;
  budgetRange: string | null;
  timeline: string | null;
  engagementType: string | null;
  preferredContactMethod: string | null;
  preferredMeetingTime: string | null;
  additionalComments: string | null;
  consent: boolean;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  landingPage: string | null;
  referrer: string | null;
  deviceType: string | null;
  createdAt: string;
  followUpAt: string | null;
  contractValue: string | null;
  startDate: string | null;
  projectManager: string | null;
  serviceCategory: string | null;
  expectedCompletion: string | null;
  lostReason: string | null;
  estimatedValue: string | null;
  conditionalAnswers: Record<string, unknown> | null;
  services: { service: string }[];
  integrations: { integration: string }[];
  attachments: Attachment[];
  notes: Note[];
  activities: Activity[];
  statusHistory: StatusHistory[];
  assignedTo: { id: string; name: string } | null;
};

const statusOptions = ["NEW", "REVIEW", "CONTACTED", "QUALIFIED", "DISCOVERY", "PROPOSAL", "NEGOTIATION", "WON", "LOST", "ON_HOLD"];
const priorityOptions = ["LOW", "MEDIUM", "HIGH", "URGENT"];
const lostReasons = ["Budget", "Timeline", "Competitor", "No Response", "Requirement Changed", "Other"];

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  if (value == null || value === "" || value === false) return null;
  return (
    <div className="flex gap-3 py-2">
      <span className="w-40 shrink-0 text-sm text-ink-400">{label}</span>
      <span className="text-sm text-ink-800">{value}</span>
    </div>
  );
}

export default function LeadDetailPage() {
  const params = useParams<{ id: string }>();
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [followUp, setFollowUp] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/leads/${params.id}`);
      if (!res.ok) throw new Error("Not found");
      const json = await res.json();
      setLead(json);
      setFollowUp(json.followUpAt ? json.followUpAt.slice(0, 10) : "");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    load();
  }, [load]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  }

  async function savePatch(fields: Record<string, unknown>) {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/leads/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (!res.ok) {
        const j = await res.json();
        throw new Error(j.error || "Failed to save");
      }
      await load();
      showToast("Saved");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  async function addNote() {
    if (!note.trim()) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/leads/${params.id}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: note, followUpAt: followUp || undefined }),
      });
      if (!res.ok) throw new Error("Failed to add note");
      setNote("");
      await load();
      showToast("Note added");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Failed to add note");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="py-10 text-center text-ink-400">Loading…</p>;
  if (error || !lead)
    return (
      <div className="py-10 text-center">
        <p className="text-red-600">{error || "Not found"}</p>
        <Link href="/admin/leads" className="btn-ghost mt-4">Back to enquiries</Link>
      </div>
    );

  const isWon = lead.status === "WON";
  const isLost = lead.status === "LOST";

  return (
    <div className="space-y-5">
      {toast && (
        <div className="fixed right-6 top-6 z-50 rounded-lg bg-ink-900 px-4 py-2.5 text-sm text-white shadow-lift">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/admin/leads" className="text-sm text-ink-500 hover:text-brand-700">← All enquiries</Link>
          <h1 className="mt-1 text-xl font-semibold text-ink-900">{lead.projectTitle}</h1>
          <p className="font-mono text-xs text-ink-400">{lead.referenceNumber}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`mailto:${lead.email}`} className="btn-outline"><Icon name="mail" size={15} /> Email</a>
          {lead.phone && <a href={`tel:${lead.phone}`} className="btn-outline"><Icon name="phone" size={15} /> Call</a>}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: details */}
        <div className="space-y-5 lg:col-span-8">
          {/* Management controls */}
          <div className="card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">Manage</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label">Status</label>
                <select
                  className="input"
                  value={lead.status}
                  onChange={(e) => savePatch({ status: e.target.value })}
                  disabled={saving}
                >
                  {statusOptions.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Priority</label>
                <select
                  className="input"
                  value={lead.priority}
                  onChange={(e) => savePatch({ priority: e.target.value })}
                  disabled={saving}
                >
                  {priorityOptions.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Follow-up date</label>
                <input
                  type="date"
                  className="input"
                  value={followUp}
                  onChange={(e) => setFollowUp(e.target.value)}
                  onBlur={() => savePatch({ followUpAt: followUp || null })}
                />
              </div>
            </div>

            {isWon && (
              <div className="mt-4 grid gap-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 sm:grid-cols-2">
                <div>
                  <label className="label">Contract value (INR)</label>
                  <input type="number" className="input" defaultValue={lead.contractValue ?? ""} onBlur={(e) => savePatch({ contractValue: e.target.value })} />
                </div>
                <div>
                  <label className="label">Start date</label>
                  <input type="date" className="input" defaultValue={lead.startDate ? lead.startDate.slice(0, 10) : ""} onBlur={(e) => savePatch({ startDate: e.target.value || null })} />
                </div>
                <div>
                  <label className="label">Project manager</label>
                  <input type="text" className="input" defaultValue={lead.projectManager ?? ""} onBlur={(e) => savePatch({ projectManager: e.target.value })} />
                </div>
                <div>
                  <label className="label">Service category</label>
                  <input type="text" className="input" defaultValue={lead.serviceCategory ?? ""} onBlur={(e) => savePatch({ serviceCategory: e.target.value })} />
                </div>
                <div className="sm:col-span-2">
                  <label className="label">Expected completion</label>
                  <input type="date" className="input" defaultValue={lead.expectedCompletion ? lead.expectedCompletion.slice(0, 10) : ""} onBlur={(e) => savePatch({ expectedCompletion: e.target.value || null })} />
                </div>
              </div>
            )}

            {isLost && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50/50 p-4">
                <label className="label">Lost reason</label>
                <select
                  className="input"
                  value={lead.lostReason ?? ""}
                  onChange={(e) => savePatch({ lostReason: e.target.value })}
                >
                  <option value="">Select…</option>
                  {lostReasons.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>
            )}
          </div>

          {/* Project details */}
          <div className="card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">Project</h2>
            <div className="mt-3 divide-y divide-ink-100">
              <Row label="Title" value={lead.projectTitle} />
              <div className="py-2">
                <p className="mb-1 text-sm text-ink-400">Description</p>
                <p className="whitespace-pre-wrap text-sm text-ink-800">{lead.projectDescription}</p>
              </div>
              <Row label="Business problem" value={lead.businessProblem} />
              <Row label="Current process" value={lead.currentProcess} />
              <Row label="Desired outcome" value={lead.desiredOutcome} />
              <Row label="Services" value={lead.services.map((s) => s.service).join(", ")} />
              <Row label="Budget" value={lead.budgetRange} />
              <Row label="Timeline" value={lead.timeline} />
              <Row label="Engagement" value={lead.engagementType?.replace("_", " ")} />
            </div>
          </div>

          {/* Technology */}
          <div className="card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">Technology</h2>
            <div className="mt-3 divide-y divide-ink-100">
              <Row label="Existing system" value={lead.existingSystem == null ? "—" : lead.existingSystem ? "Yes" : "No"} />
              <Row label="Existing technology" value={lead.existingTechnology} />
              <Row label="Website" value={lead.website ? <a href={lead.website} target="_blank" rel="noreferrer" className="text-brand-700 underline">{lead.website}</a> : null} />
              <Row label="Preferred technology" value={lead.preferredTechnology} />
              <Row label="Cloud platform" value={lead.cloudPlatform} />
              <Row label="Integrations" value={lead.integrations.map((i) => i.integration).join(", ")} />
              {lead.conditionalAnswers && Object.keys(lead.conditionalAnswers).length > 0 && (
                <Row label="Conditional answers" value={
                  <pre className="overflow-x-auto text-xs text-ink-700">{JSON.stringify(lead.conditionalAnswers, null, 2)}</pre>
                } />
              )}
            </div>
          </div>

          {/* Files */}
          <div className="card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">Files ({lead.attachments.length})</h2>
            {lead.attachments.length === 0 ? (
              <p className="mt-3 text-sm text-ink-400">No files uploaded.</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {lead.attachments.map((a) => (
                  <li key={a.id} className="flex items-center justify-between rounded-lg border border-ink-100 px-3.5 py-2.5">
                    <span className="flex items-center gap-2.5 truncate text-sm text-ink-700">
                      <Icon name="file" size={16} className="shrink-0 text-brand-600" />
                      <span className="truncate">{a.originalName}</span>
                      <span className="shrink-0 text-xs text-ink-400">{(a.sizeBytes / 1024).toFixed(0)} KB</span>
                    </span>
                    <a href={`/api/admin/files/${a.id}`} className="text-brand-700 hover:underline">
                      <Icon name="download" size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Notes */}
          <div className="card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">Notes</h2>
            <div className="mt-4">
              <textarea
                rows={3}
                className="input resize-y"
                placeholder="Add an internal note…"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <div className="mt-2 flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs text-ink-500">
                  Follow-up:
                  <input type="date" className="input h-8 w-auto py-1 text-xs" value={followUp} onChange={(e) => setFollowUp(e.target.value)} />
                </label>
                <button onClick={addNote} disabled={saving || !note.trim()} className="btn-primary">
                  Add note
                </button>
              </div>
            </div>
            <ul className="mt-4 space-y-3">
              {lead.notes.map((n) => (
                <li key={n.id} className="rounded-lg border border-ink-100 bg-ink-50/50 p-3.5">
                  <p className="whitespace-pre-wrap text-sm text-ink-800">{n.content}</p>
                  <p className="mt-2 text-xs text-ink-400">
                    {n.author?.name ?? "System"} · {new Date(n.createdAt).toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: contact + source + timeline */}
        <div className="space-y-5 lg:col-span-4">
          <div className="card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">Contact</h2>
            <div className="mt-3 divide-y divide-ink-100">
              <Row label="Name" value={lead.fullName} />
              <Row label="Email" value={<a href={`mailto:${lead.email}`} className="text-brand-700 underline">{lead.email}</a>} />
              <Row label="Phone" value={lead.phone} />
              <Row label="Company" value={lead.company} />
              <Row label="Job title" value={lead.jobTitle} />
              <Row label="Country" value={lead.country} />
              <Row label="City" value={lead.city} />
              <Row label="Preferred contact" value={lead.preferredContactMethod?.replace("_", " ")} />
              <Row label="Meeting time" value={lead.preferredMeetingTime} />
              <Row label="Additional" value={lead.additionalComments} />
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">Lead source</h2>
            <div className="mt-3 divide-y divide-ink-100">
              <Row label="Source" value={<span className="chip chip-brand">{lead.source ?? "direct"}</span>} />
              <Row label="UTM source" value={lead.utmSource} />
              <Row label="UTM medium" value={lead.utmMedium} />
              <Row label="UTM campaign" value={lead.utmCampaign} />
              <Row label="Landing page" value={lead.landingPage ? <a href={lead.landingPage} target="_blank" rel="noreferrer" className="break-all text-brand-700 underline">{lead.landingPage}</a> : null} />
              <Row label="Referrer" value={lead.referrer} />
              <Row label="Device" value={lead.deviceType} />
              <Row label="Created" value={new Date(lead.createdAt).toLocaleString()} />
              <Row label="Est. value" value={lead.estimatedValue ? "₹" + Number(lead.estimatedValue).toLocaleString("en-IN") : null} />
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-400">Timeline</h2>
            <ol className="mt-4 space-y-3">
              {lead.activities.map((a) => (
                <li key={a.id} className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                  <div>
                    <p className="text-sm text-ink-800">{a.summary}</p>
                    <p className="text-xs text-ink-400">
                      {a.actor?.name ?? "System"} · {new Date(a.createdAt).toLocaleString()}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
