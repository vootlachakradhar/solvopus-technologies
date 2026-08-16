import { z } from "zod";
import {
  serviceOptions,
  integrationOptions,
  cloudPlatforms,
  budgetRanges,
  timelines,
  engagementTypes,
} from "./content";
import { uploadConfig } from "./config";

// Reuse option arrays for enums
const serviceEnum = z.enum(serviceOptions as [string, ...string[]]);
const integrationEnum = z.enum(integrationOptions as [string, ...string[]]);
const cloudEnum = z.enum(cloudPlatforms as [string, ...string[]]);
const budgetEnum = z.enum(budgetRanges as [string, ...string[]]);
const timelineEnum = z.enum(timelines as [string, ...string[]]);
const engagementEnum = z.enum(engagementTypes as [string, ...string[]]);

const emailSchema = z.string().trim().toLowerCase().email().max(254);
const phoneSchema = z
  .string()
  .trim()
  .max(32)
  .regex(/^[+()\-\s0-9]*$/, "Enter a valid phone number")
  .optional()
  .or(z.literal(""));
const urlSchema = z
  .string()
  .trim()
  .max(2048)
  .url("Enter a valid URL")
  .optional()
  .or(z.literal(""));

export const projectRequestSchema = z.object({
  // Step 1
  fullName: z.string().trim().min(2, "Enter your full name").max(120),
  email: emailSchema,
  phone: phoneSchema,
  company: z.string().trim().min(2, "Enter your company name").max(160),
  jobTitle: z.string().trim().max(120).optional().or(z.literal("")),
  country: z.string().trim().min(2, "Select your country").max(120),
  city: z.string().trim().max(120).optional().or(z.literal("")),
  // Step 2
  services: z.array(serviceEnum).min(1, "Select at least one service"),
  // Step 3
  projectTitle: z.string().trim().min(3, "Enter a project title").max(200),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please describe your project in a bit more detail")
    .max(8000),
  businessProblem: z.string().trim().max(4000).optional().or(z.literal("")),
  currentProcess: z.string().trim().max(4000).optional().or(z.literal("")),
  desiredOutcome: z.string().trim().max(4000).optional().or(z.literal("")),
  // Step 4
  existingSystem: z.boolean().optional(),
  existingTechnology: z.string().trim().max(2000).optional().or(z.literal("")),
  website: urlSchema,
  preferredTechnology: z.string().trim().max(2000).optional().or(z.literal("")),
  cloudPlatform: cloudEnum.optional(),
  integrations: z.array(integrationEnum).optional(),
  // Step 5
  budgetRange: budgetEnum.optional(),
  timeline: timelineEnum.optional(),
  engagementType: engagementEnum.optional(),
  // Step 6 — files handled separately
  // Step 7
  preferredContactMethod: z.enum(["EMAIL", "PHONE", "VIDEO_CALL"]).optional(),
  preferredMeetingTime: z.string().trim().max(200).optional().or(z.literal("")),
  additionalComments: z.string().trim().max(4000).optional().or(z.literal("")),
  consent: z.boolean().refine((v) => v === true, "You must agree to be contacted"),
  // Conditional answers (mobile platforms, ecommerce platform, ai/cloud specifics)
  conditionalAnswers: z.record(z.string(), z.any()).optional(),
});

// Contact form consent comes as a string "true" from FormData-style submissions
export const contactConsentHelper = (v: unknown) => v === true || v === "true";

export type ProjectRequestInput = z.infer<typeof projectRequestSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(120),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  email: emailSchema,
  phone: phoneSchema,
  enquiryType: z.enum(["GENERAL", "SALES", "PARTNERSHIP", "CAREERS", "SUPPORT"]),
  message: z.string().trim().min(10, "Tell us a bit more").max(4000),
  consent: z
    .union([z.boolean(), z.literal("true"), z.literal("false")])
    .transform((v) => v === true || v === "true")
    .refine((v) => v === true, "You must agree to be contacted"),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const adminLoginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Enter your password").max(200),
});

// File validation
export function validateUploadedFile(file: {
  name: string;
  type: string;
  size: number;
}): { ok: true; ext: string } | { ok: false; error: string } {
  // returns { ok: true, ext } on success
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!uploadConfig.allowedTypes.includes(ext)) {
    return { ok: false, error: `File type .${ext} is not allowed` };
  }
  const maxBytes = uploadConfig.maxFileMb * 1024 * 1024;
  if (file.size > maxBytes) {
    return { ok: false, error: `File exceeds the ${uploadConfig.maxFileMb}MB limit` };
  }
  if (file.size === 0) {
    return { ok: false, error: "File is empty" };
  }
  return { ok: true, ext };
}

export function sanitizeString(s: string): string {
  // Basic sanitisation — strip control characters. HTML is escaped on render.
  return s.replace(/[\u0000-\u001F\u007F]/g, "");
}
