"use client";

import { useState } from "react";
import Icon from "./Icon";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [reference, setReference] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Something went wrong");
      }
      setReference(json.reference);
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  if (status === "success") {
    return (
      <div className="card p-8 text-center">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <Icon name="check-circle" size={26} />
        </div>
        <h2 className="mt-4 text-xl font-semibold text-ink-900">Thank you for contacting Solvopus.</h2>
        <p className="mt-2 text-ink-600">
          Your enquiry has been received. Our team will review it and contact you shortly.
        </p>
        <p className="mt-4 rounded-lg bg-ink-50 px-4 py-3 text-sm text-ink-700">
          Reference number: <span className="font-mono font-semibold text-brand-700">{reference}</span>
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-ghost mt-6"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">Name <span className="text-red-500">*</span></label>
          <input id="name" name="name" type="text" className="input" required maxLength={120} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="company" className="label">Company</label>
          <input id="company" name="company" type="text" className="input" maxLength={160} autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="email" className="label">Email <span className="text-red-500">*</span></label>
          <input id="email" name="email" type="email" className="input" required maxLength={254} autoComplete="email" />
        </div>
        <div>
          <label htmlFor="phone" className="label">Phone</label>
          <input id="phone" name="phone" type="tel" className="input" maxLength={32} autoComplete="tel" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="enquiryType" className="label">Enquiry type</label>
          <select id="enquiryType" name="enquiryType" className="input" defaultValue="GENERAL">
            <option value="GENERAL">General enquiry</option>
            <option value="SALES">Sales / project</option>
            <option value="PARTNERSHIP">Partnership</option>
            <option value="CAREERS">Careers</option>
            <option value="SUPPORT">Support</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="label">Message <span className="text-red-500">*</span></label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className="input resize-y"
            required
            maxLength={4000}
            placeholder="How can we help?"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-ink-600">
            <input
              type="checkbox"
              name="consent"
              value="true"
              required
              className="mt-0.5 h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-400"
            />
            <span>
              I agree to the Solvopus{" "}
              <a href="/privacy" className="text-brand-700 underline">Privacy Policy</a> and consent to
              being contacted regarding my enquiry.
            </span>
          </label>
        </div>
      </div>

      {error && (
        <div className="mt-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
          <Icon name="alert" size={18} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn-primary" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Icon name="spinner" size={16} className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send Enquiry
              <Icon name="arrow-right" size={16} />
            </>
          )}
        </button>
        <p className="text-xs text-ink-400">
          For detailed project requirements, use{" "}
          <a href="/start-a-project" className="text-brand-700 underline">Start a Project</a>.
        </p>
      </div>
    </form>
  );
}
