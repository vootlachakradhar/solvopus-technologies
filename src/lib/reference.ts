import { prisma } from "./prisma";

/**
 * Generate a unique, human-readable reference number: SOL-YYYY-NNNNNN
 * Sequence is scoped per year, padded to 6 digits.
 */
export async function generateLeadReference(date = new Date()): Promise<string> {
  const year = date.getUTCFullYear();
  // Find the highest existing sequence for this year
  const prefix = `SOL-${year}-`;
  const last = await prisma.lead.findFirst({
    where: { referenceNumber: { startsWith: prefix } },
    orderBy: { referenceNumber: "desc" },
    select: { referenceNumber: true },
  });
  let next = 1;
  if (last) {
    const parts = last.referenceNumber.split("-");
    const n = parseInt(parts[parts.length - 1], 10);
    if (!Number.isNaN(n)) next = n + 1;
  }
  return `${prefix}${String(next).padStart(6, "0")}`;
}

export async function generateContactReference(date = new Date()): Promise<string> {
  const year = date.getUTCFullYear();
  const prefix = `CON-${year}-`;
  const last = await prisma.contactSubmission.findFirst({
    where: { referenceNumber: { startsWith: prefix } },
    orderBy: { referenceNumber: "desc" },
    select: { referenceNumber: true },
  });
  let next = 1;
  if (last) {
    const parts = last.referenceNumber.split("-");
    const n = parseInt(parts[parts.length - 1], 10);
    if (!Number.isNaN(n)) next = n + 1;
  }
  return `${prefix}${String(next).padStart(6, "0")}`;
}
