import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { saveFile } from "@/lib/storage";
import { validateUploadedFile } from "@/lib/validation";
import { checkRateLimit, rateLimitKey, getClientIp } from "@/lib/rate-limit";
import { logServerEvent } from "@/lib/analytics";

export const runtime = "nodejs";

// Allow larger bodies for uploads (Next.js default body size limit applies at route level).
// For very large files, configure bodyParser sizeLimit in next.config or use streaming.
export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  const rl = checkRateLimit(rateLimitKey(ip, "upload"), { max: 30 });
  if (!rl.allowed) {
    return NextResponse.json({ error: "Too many uploads. Please slow down." }, { status: 429 });
  }

  const form = await req.formData();
  const file = form.get("file");
  const leadId = String(form.get("leadId") ?? "");

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }
  if (!leadId) {
    return NextResponse.json({ error: "Missing leadId" }, { status: 400 });
  }

  // Verify the lead exists (uploads happen right after lead creation)
  const lead = await prisma.lead.findUnique({ where: { id: leadId }, select: { id: true } });
  if (!lead) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }

  const validation = validateUploadedFile({ name: file.name, type: file.type, size: file.size });
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 422 });
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const stored = await saveFile({
      buffer,
      originalName: file.name,
      mimeType: file.type || "application/octet-stream",
      leadId,
    });

    const attachment = await prisma.leadAttachment.create({
      data: {
        leadId,
        originalName: file.name,
        storedName: stored.storedName,
        mimeType: stored.mimeType,
        sizeBytes: stored.size,
        storageKey: stored.storageKey,
        storageProvider: stored.storageProvider,
      },
    });

    await prisma.leadActivity.create({
      data: {
        leadId,
        type: "FILE_UPLOAD",
        summary: `File uploaded: ${file.name}`,
        meta: { attachmentId: attachment.id, size: stored.size },
      },
    });

    logServerEvent("file_uploaded", { leadId, name: file.name, size: stored.size });

    return NextResponse.json({ id: attachment.id, name: file.name }, { status: 201 });
  } catch (e) {
    console.error("Upload failed:", e);
    return NextResponse.json({ error: "Could not store the file" }, { status: 500 });
  }
}
