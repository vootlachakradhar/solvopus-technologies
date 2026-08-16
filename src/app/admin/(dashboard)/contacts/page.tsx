import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Icon from "@/components/Icon";

export const metadata: Metadata = { title: "Contacts · Admin", robots: { index: false, follow: false } };

export default async function AdminContactsPage() {
  const subs = await prisma.contactSubmission.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">Contact submissions</h1>
        <p className="text-sm text-ink-500">{subs.length} total</p>
      </div>
      <div className="card overflow-hidden">
        {subs.length === 0 ? (
          <p className="px-6 py-10 text-center text-sm text-ink-400">No contact submissions yet.</p>
        ) : (
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm">
              <thead className="border-b border-ink-100 bg-ink-50/60 text-left text-xs uppercase tracking-wider text-ink-400">
                <tr>
                  <th className="px-4 py-3">Reference</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {subs.map((s) => (
                  <tr key={s.id} className="hover:bg-ink-50">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink-700">{s.referenceNumber}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink-900">{s.name}</p>
                      <a href={`mailto:${s.email}`} className="text-xs text-brand-700 hover:underline">{s.email}</a>
                    </td>
                    <td className="px-4 py-3 text-ink-700">{s.company ?? "—"}</td>
                    <td className="px-4 py-3"><span className="chip">{s.enquiryType}</span></td>
                    <td className="max-w-xs truncate px-4 py-3 text-ink-600">{s.message}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-ink-500">{new Date(s.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <p className="text-xs text-ink-400">
        <Icon name="info" size={13} className="mr-1 inline" />
        Detailed project requests are managed in{" "}
        <Link href="/admin/leads" className="text-brand-700 underline">Enquiries</Link>.
      </p>
    </div>
  );
}
