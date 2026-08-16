"use client";

import { useMemo, useRef, useState } from "react";
import Icon from "./Icon";
import {
  serviceOptions,
  integrationOptions,
  cloudPlatforms,
  budgetRanges,
  timelines,
  engagementTypes,
} from "@/lib/content";

type Status = "idle" | "submitting" | "success" | "error";

const steps = [
  { n: 1, label: "About You" },
  { n: 2, label: "Your Need" },
  { n: 3, label: "Project" },
  { n: 4, label: "Technology" },
  { n: 5, label: "Budget" },
  { n: 6, label: "Files" },
  { n: 7, label: "Contact" },
];

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  country: string;
  city: string;
  services: string[];
  projectTitle: string;
  projectDescription: string;
  businessProblem: string;
  currentProcess: string;
  desiredOutcome: string;
  existingSystem: "yes" | "no" | "";
  existingTechnology: string;
  website: string;
  preferredTechnology: string;
  cloudPlatform: string;
  integrations: string[];
  budgetRange: string;
  timeline: string;
  engagementType: string;
  preferredContactMethod: "EMAIL" | "PHONE" | "VIDEO_CALL" | "";
  preferredMeetingTime: string;
  additionalComments: string;
  consent: boolean;
  // conditional
  mobilePlatforms: string[];
  ecommercePlatform: string;
  aiUseCase: string;
  cloudGoal: string;
};

const initialState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  jobTitle: "",
  country: "",
  city: "",
  services: [],
  projectTitle: "",
  projectDescription: "",
  businessProblem: "",
  currentProcess: "",
  desiredOutcome: "",
  existingSystem: "",
  existingTechnology: "",
  website: "",
  preferredTechnology: "",
  cloudPlatform: "",
  integrations: [],
  budgetRange: "",
  timeline: "",
  engagementType: "",
  preferredContactMethod: "",
  preferredMeetingTime: "",
  additionalComments: "",
  consent: false,
  mobilePlatforms: [],
  ecommercePlatform: "",
  aiUseCase: "",
  cloudGoal: "",
};

function Field({
  id,
  label,
  required,
  error,
  children,
  help,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  help?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {help && <p className="help-text">{help}</p>}
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

const inputCls = "input";
const errCls = "input input-error";

export default function ProjectRequestForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState("");
  const [reference, setReference] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [fileErrors, setFileErrors] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  const toggleArray = (key: "services" | "integrations" | "mobilePlatforms", value: string) => {
    setData((d) => {
      const arr = d[key];
      return {
        ...d,
        [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
      };
    });
  };

  const hasService = (s: string) => data.services.includes(s);

  // Conditional fields
  const showMobile = hasService("Mobile Application");
  const showEcommerce = hasService("Website / E-commerce");
  const showAi = hasService("AI / Generative AI") || hasService("AI Agent / Automation");
  const showCloud = hasService("Cloud / DevOps");

  function validateStep(s: number): boolean {
    const e: Record<string, string> = {};
    if (s === 1) {
      if (data.fullName.trim().length < 2) e.fullName = "Enter your full name";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = "Enter a valid email";
      if (data.company.trim().length < 2) e.company = "Enter your company name";
      if (data.country.trim().length < 2) e.country = "Select your country";
    }
    if (s === 2) {
      if (data.services.length === 0) e.services = "Select at least one service";
    }
    if (s === 3) {
      if (data.projectTitle.trim().length < 3) e.projectTitle = "Enter a project title";
      if (data.projectDescription.trim().length < 20)
        e.projectDescription = "Please describe your project in a bit more detail";
    }
    if (s === 7) {
      if (!data.consent) e.consent = "You must agree to be contacted";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(7, s + 1));
  }
  function back() {
    setStep((s) => Math.max(1, s - 1));
  }

  function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const chosen = Array.from(e.target.files ?? []);
    const errs: string[] = [];
    const ok: File[] = [];
    const allowed = ["pdf", "doc", "docx", "xls", "xlsx", "csv", "png", "jpg", "jpeg", "txt"];
    const maxMb = 10;
    for (const f of chosen) {
      const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
      if (!allowed.includes(ext)) {
        errs.push(`${f.name}: type not allowed`);
        continue;
      }
      if (f.size > maxMb * 1024 * 1024) {
        errs.push(`${f.name}: exceeds ${maxMb}MB`);
        continue;
      }
      ok.push(f);
    }
    setFiles((prev) => [...prev, ...ok].slice(0, 10));
    setFileErrors(errs);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function removeFile(idx: number) {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  }

  async function submit() {
    if (!validateStep(7)) return;
    setStatus("submitting");
    setSubmitError("");
    try {
      // Build conditional answers
      const conditionalAnswers: Record<string, unknown> = {};
      if (showMobile) conditionalAnswers.mobilePlatforms = data.mobilePlatforms;
      if (showEcommerce) conditionalAnswers.ecommercePlatform = data.ecommercePlatform;
      if (showAi) conditionalAnswers.aiUseCase = data.aiUseCase;
      if (showCloud) conditionalAnswers.cloudGoal = data.cloudGoal;

      const payload: Record<string, unknown> = {
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        company: data.company,
        jobTitle: data.jobTitle,
        country: data.country,
        city: data.city,
        services: data.services,
        projectTitle: data.projectTitle,
        projectDescription: data.projectDescription,
        businessProblem: data.businessProblem,
        currentProcess: data.currentProcess,
        desiredOutcome: data.desiredOutcome,
        existingSystem: data.existingSystem === "yes" ? true : data.existingSystem === "no" ? false : undefined,
        existingTechnology: data.existingTechnology,
        website: data.website,
        preferredTechnology: data.preferredTechnology,
        cloudPlatform: data.cloudPlatform || undefined,
        integrations: data.integrations,
        budgetRange: data.budgetRange || undefined,
        timeline: data.timeline || undefined,
        engagementType: data.engagementType || undefined,
        preferredContactMethod: data.preferredContactMethod || undefined,
        preferredMeetingTime: data.preferredMeetingTime,
        additionalComments: data.additionalComments,
        consent: data.consent,
        conditionalAnswers,
      };

      // Submit lead first
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not submit request");

      // Upload files if any
      if (files.length > 0 && json.id) {
        for (const f of files) {
          const fd = new FormData();
          fd.append("file", f);
          fd.append("leadId", json.id);
          await fetch("/api/uploads", { method: "POST", body: fd });
        }
      }

      setReference(json.reference);
      setStatus("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setStatus("error");
      setSubmitError(
        err instanceof Error
          ? err.message
          : "We couldn't submit your request right now. Please try again or contact us directly."
      );
    }
  }

  const progress = useMemo(() => Math.round((step / 7) * 100), [step]);

  if (status === "success") {
    return (
      <div className="card p-8 text-center sm:p-12">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-700">
          <Icon name="check-circle" size={30} />
        </div>
        <h1 className="mt-5 text-2xl font-semibold text-ink-900">
          Thank you for contacting Solvopus.
        </h1>
        <p className="mt-3 text-ink-600">
          Your project request has been received. Our team will review the information and contact
          you shortly.
        </p>
        <p className="mt-6 inline-block rounded-xl bg-ink-50 px-5 py-3 text-sm text-ink-700">
          Your enquiry reference number is
          <br />
          <span className="font-mono text-lg font-semibold text-brand-700">{reference}</span>
        </p>
        <p className="mt-6 text-xs text-ink-400">
          Please keep this reference for any follow-up communication.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="/" className="btn-outline">Back to home</a>
          <a href="/services" className="btn-ghost">Explore services</a>
        </div>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      {/* Progress header */}
      <div className="border-b border-ink-100 bg-ink-50/60 px-6 py-5 sm:px-8">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-ink-700">
            Step <span className="text-brand-700">{step}</span> of 7
          </p>
          <p className="text-xs text-ink-400">{steps[step - 1]?.label}</p>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-ink-100">
          <div
            className="h-full rounded-full bg-brand-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-4 hidden gap-1 overflow-x-auto sm:flex scrollbar-thin">
          {steps.map((s) => (
            <button
              key={s.n}
              type="button"
              onClick={() => s.n < step && setStep(s.n)}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                s.n === step
                  ? "bg-brand-600 text-white"
                  : s.n < step
                  ? "bg-brand-50 text-brand-700 hover:bg-brand-100"
                  : "bg-ink-100 text-ink-400"
              }`}
              disabled={s.n > step}
            >
              <span className="font-mono">{String(s.n).padStart(2, "0")}</span>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {/* STEP 1 — ABOUT YOU */}
        {step === 1 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="fullName" label="Full name" required error={errors.fullName}>
              <input
                id="fullName"
                className={errors.fullName ? errCls : inputCls}
                value={data.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                autoComplete="name"
              />
            </Field>
            <Field id="email" label="Work email" required error={errors.email}>
              <input
                id="email"
                type="email"
                className={errors.email ? errCls : inputCls}
                value={data.email}
                onChange={(e) => set("email", e.target.value)}
                autoComplete="email"
              />
            </Field>
            <Field id="phone" label="Phone number">
              <input
                id="phone"
                type="tel"
                className={inputCls}
                value={data.phone}
                onChange={(e) => set("phone", e.target.value)}
                autoComplete="tel"
              />
            </Field>
            <Field id="company" label="Company name" required error={errors.company}>
              <input
                id="company"
                className={errors.company ? errCls : inputCls}
                value={data.company}
                onChange={(e) => set("company", e.target.value)}
                autoComplete="organization"
              />
            </Field>
            <Field id="jobTitle" label="Job title">
              <input
                id="jobTitle"
                className={inputCls}
                value={data.jobTitle}
                onChange={(e) => set("jobTitle", e.target.value)}
              />
            </Field>
            <Field id="country" label="Country" required error={errors.country}>
              <input
                id="country"
                className={errors.country ? errCls : inputCls}
                value={data.country}
                onChange={(e) => set("country", e.target.value)}
                placeholder="India"
                autoComplete="country-name"
              />
            </Field>
            <Field id="city" label="City">
              <input
                id="city"
                className={inputCls}
                value={data.city}
                onChange={(e) => set("city", e.target.value)}
              />
            </Field>
          </div>
        )}

        {/* STEP 2 — YOUR NEED */}
        {step === 2 && (
          <div>
            <p className="text-sm text-ink-600">
              What do you need? Select all that apply.
            </p>
            {errors.services && <p className="error-text">{errors.services}</p>}
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {serviceOptions.map((s) => {
                const active = hasService(s);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleArray("services", s)}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-sm transition-all ${
                      active
                        ? "border-brand-500 bg-brand-50 text-brand-800 ring-1 ring-brand-200"
                        : "border-ink-200 bg-white text-ink-700 hover:border-ink-300"
                    }`}
                    aria-pressed={active}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        active ? "border-brand-600 bg-brand-600 text-white" : "border-ink-300"
                      }`}
                    >
                      {active && <Icon name="check" size={13} />}
                    </span>
                    {s}
                  </button>
                );
              })}
            </div>

            {/* Conditional fields */}
            {(showMobile || showEcommerce || showAi || showCloud) && (
              <div className="mt-6 rounded-xl border border-brand-100 bg-brand-50/40 p-5">
                <p className="text-sm font-semibold text-brand-800">A few follow-up questions</p>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  {showMobile && (
                    <Field id="mobilePlatforms" label="Mobile platforms">
                      <div className="flex flex-wrap gap-2">
                        {["iOS", "Android", "Both"].map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => toggleArray("mobilePlatforms", p)}
                            className={`chip ${
                              data.mobilePlatforms.includes(p) ? "chip-brand" : ""
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </Field>
                  )}
                  {showEcommerce && (
                    <Field id="ecommercePlatform" label="E-commerce platform">
                      <select
                        id="ecommercePlatform"
                        className={inputCls}
                        value={data.ecommercePlatform}
                        onChange={(e) => set("ecommercePlatform", e.target.value)}
                      >
                        <option value="">Select…</option>
                        <option>Shopify</option>
                        <option>WooCommerce</option>
                        <option>Custom</option>
                        <option>Other</option>
                      </select>
                    </Field>
                  )}
                  {showAi && (
                    <Field id="aiUseCase" label="What is the AI use case?" help="e.g. support assistant, document processing, recommendations">
                      <input
                        id="aiUseCase"
                        className={inputCls}
                        value={data.aiUseCase}
                        onChange={(e) => set("aiUseCase", e.target.value)}
                      />
                    </Field>
                  )}
                  {showCloud && (
                    <Field id="cloudGoal" label="What is the cloud goal?" help="e.g. migration, scalability, cost optimisation">
                      <input
                        id="cloudGoal"
                        className={inputCls}
                        value={data.cloudGoal}
                        onChange={(e) => set("cloudGoal", e.target.value)}
                      />
                    </Field>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 3 — PROJECT */}
        {step === 3 && (
          <div className="grid gap-5">
            <Field id="projectTitle" label="Project title" required error={errors.projectTitle}>
              <input
                id="projectTitle"
                className={errors.projectTitle ? errCls : inputCls}
                value={data.projectTitle}
                onChange={(e) => set("projectTitle", e.target.value)}
                placeholder="e.g. Customer support AI assistant"
              />
            </Field>
            <Field
              id="projectDescription"
              label="Project description"
              required
              error={errors.projectDescription}
              help="Tell us what you are trying to build or improve, the problem you are facing, and what outcome you want to achieve."
            >
              <textarea
                id="projectDescription"
                rows={6}
                className={`${errors.projectDescription ? errCls : inputCls} resize-y`}
                value={data.projectDescription}
                onChange={(e) => set("projectDescription", e.target.value)}
                maxLength={8000}
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-3">
              <Field id="businessProblem" label="Business problem">
                <textarea
                  id="businessProblem"
                  rows={3}
                  className={`${inputCls} resize-y`}
                  value={data.businessProblem}
                  onChange={(e) => set("businessProblem", e.target.value)}
                />
              </Field>
              <Field id="currentProcess" label="Current process / system">
                <textarea
                  id="currentProcess"
                  rows={3}
                  className={`${inputCls} resize-y`}
                  value={data.currentProcess}
                  onChange={(e) => set("currentProcess", e.target.value)}
                />
              </Field>
              <Field id="desiredOutcome" label="Desired outcome">
                <textarea
                  id="desiredOutcome"
                  rows={3}
                  className={`${inputCls} resize-y`}
                  value={data.desiredOutcome}
                  onChange={(e) => set("desiredOutcome", e.target.value)}
                />
              </Field>
            </div>
          </div>
        )}

        {/* STEP 4 — TECHNOLOGY */}
        {step === 4 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="existingSystem" label="Do you have an existing system?">
              <div className="flex gap-2">
                {(["yes", "no"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => set("existingSystem", v)}
                    className={`chip capitalize ${data.existingSystem === v ? "chip-brand" : ""}`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </Field>
            <Field id="website" label="Existing website" help="https://…">
              <input
                id="website"
                className={inputCls}
                value={data.website}
                onChange={(e) => set("website", e.target.value)}
                placeholder="https://example.com"
              />
            </Field>
            <Field id="existingTechnology" label="Existing technology">
              <input
                id="existingTechnology"
                className={inputCls}
                value={data.existingTechnology}
                onChange={(e) => set("existingTechnology", e.target.value)}
                placeholder="e.g. PHP, .NET, Salesforce"
              />
            </Field>
            <Field id="preferredTechnology" label="Preferred technology">
              <input
                id="preferredTechnology"
                className={inputCls}
                value={data.preferredTechnology}
                onChange={(e) => set("preferredTechnology", e.target.value)}
                placeholder="e.g. React, Node.js, Python"
              />
            </Field>
            <Field id="cloudPlatform" label="Cloud platform">
              <select
                id="cloudPlatform"
                className={inputCls}
                value={data.cloudPlatform}
                onChange={(e) => set("cloudPlatform", e.target.value)}
              >
                <option value="">Select…</option>
                {cloudPlatforms.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field id="integrations" label="Integration requirements">
              <div className="flex flex-wrap gap-2">
                {integrationOptions.map((i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => toggleArray("integrations", i)}
                    className={`chip ${data.integrations.includes(i) ? "chip-brand" : ""}`}
                  >
                    {i}
                  </button>
                ))}
              </div>
            </Field>
          </div>
        )}

        {/* STEP 5 — BUDGET / SCALE */}
        {step === 5 && (
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="budgetRange" label="Estimated budget">
              <div className="grid gap-2">
                {budgetRanges.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => set("budgetRange", b)}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-sm transition-all ${
                      data.budgetRange === b
                        ? "border-brand-500 bg-brand-50 text-brand-800"
                        : "border-ink-200 hover:border-ink-300"
                    }`}
                  >
                    {b}
                    {data.budgetRange === b && <Icon name="check" size={15} className="text-brand-600" />}
                  </button>
                ))}
              </div>
            </Field>
            <div className="grid gap-6">
              <Field id="timeline" label="Expected timeline">
                <select
                  id="timeline"
                  className={inputCls}
                  value={data.timeline}
                  onChange={(e) => set("timeline", e.target.value)}
                >
                  <option value="">Select…</option>
                  {timelines.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
              <Field id="engagementType" label="Engagement type">
                <select
                  id="engagementType"
                  className={inputCls}
                  value={data.engagementType}
                  onChange={(e) => set("engagementType", e.target.value)}
                >
                  <option value="">Select…</option>
                  {engagementTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </Field>
            </div>
          </div>
        )}

        {/* STEP 6 — FILES */}
        {step === 6 && (
          <div>
            <p className="text-sm text-ink-600">
              Optionally upload requirement documents, wireframes, screenshots, architecture or
              RFP/RFQ files. Allowed: PDF, DOC/DOCX, XLS/XLSX, CSV, PNG, JPG, TXT. Max 10MB each,
              up to 10 files.
            </p>
            <div className="mt-4 rounded-xl border-2 border-dashed border-ink-200 bg-ink-50/50 p-8 text-center">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                id="file-input"
                onChange={onFiles}
                accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.png,.jpg,.jpeg,.txt"
              />
              <label htmlFor="file-input" className="cursor-pointer">
                <Icon name="upload" size={28} className="mx-auto text-brand-600" />
                <p className="mt-3 text-sm font-medium text-ink-800">Click to choose files</p>
                <p className="mt-1 text-xs text-ink-400">or drag and drop (file picker)</p>
              </label>
            </div>

            {fileErrors.length > 0 && (
              <div className="mt-4 space-y-1">
                {fileErrors.map((e, i) => (
                  <p key={i} className="error-text">{e}</p>
                ))}
              </div>
            )}

            {files.length > 0 && (
              <ul className="mt-4 space-y-2">
                {files.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-ink-200 bg-white px-3.5 py-2.5 text-sm"
                  >
                    <span className="flex items-center gap-2.5 truncate text-ink-700">
                      <Icon name="file" size={16} className="shrink-0 text-brand-600" />
                      <span className="truncate">{f.name}</span>
                      <span className="shrink-0 text-xs text-ink-400">
                        {(f.size / 1024).toFixed(0)} KB
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(i)}
                      className="text-ink-400 hover:text-red-600"
                      aria-label={`Remove ${f.name}`}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* STEP 7 — CONTACT / FINAL */}
        {step === 7 && (
          <div className="grid gap-5">
            <Field id="preferredContactMethod" label="Preferred contact method">
              <div className="flex flex-wrap gap-2">
                {[
                  { v: "EMAIL", l: "Email" },
                  { v: "PHONE", l: "Phone" },
                  { v: "VIDEO_CALL", l: "Video Call" },
                ].map((o) => (
                  <button
                    key={o.v}
                    type="button"
                    onClick={() => set("preferredContactMethod", o.v as FormState["preferredContactMethod"])}
                    className={`chip ${data.preferredContactMethod === o.v ? "chip-brand" : ""}`}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </Field>
            <Field id="preferredMeetingTime" label="Preferred meeting time">
              <input
                id="preferredMeetingTime"
                className={inputCls}
                value={data.preferredMeetingTime}
                onChange={(e) => set("preferredMeetingTime", e.target.value)}
                placeholder="e.g. Weekday mornings IST"
              />
            </Field>
            <Field id="additionalComments" label="Additional comments">
              <textarea
                id="additionalComments"
                rows={4}
                className={`${inputCls} resize-y`}
                value={data.additionalComments}
                onChange={(e) => set("additionalComments", e.target.value)}
              />
            </Field>
            <div>
              <label className="flex items-start gap-3 text-sm text-ink-600">
                <input
                  type="checkbox"
                  checked={data.consent}
                  onChange={(e) => set("consent", e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-400"
                />
                <span>
                  I agree to the Solvopus{" "}
                  <a href="/privacy" className="text-brand-700 underline">Privacy Policy</a> and
                  consent to being contacted regarding my enquiry.
                </span>
              </label>
              {errors.consent && <p className="error-text">{errors.consent}</p>}
            </div>
          </div>
        )}

        {/* Error */}
        {submitError && (
          <div className="mt-6 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
            <Icon name="alert" size={18} className="mt-0.5 shrink-0" />
            <span>{submitError}</span>
          </div>
        )}

        {/* Nav buttons */}
        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={back}
            disabled={step === 1 || status === "submitting"}
            className="btn-ghost disabled:opacity-40"
          >
            Back
          </button>
          {step < 7 ? (
            <button type="button" onClick={next} className="btn-primary">
              Continue
              <Icon name="arrow-right" size={16} />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              className="btn-primary"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? (
                <>
                  <Icon name="spinner" size={16} className="animate-spin" />
                  Submitting…
                </>
              ) : (
                <>
                  Submit Project Request
                  <Icon name="arrow-right" size={16} />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
