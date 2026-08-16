import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { readFile } from "@/lib/storage";

export const runtime = "nodejs";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const att = await prisma.leadAttachment.findUnique({ where: { id: params.id } });
  if (!att) return NextResponse.json({ error: "Not found" }, { status: 404 });

  try {
    const buf = await readFile(att.storageKey, att.storageProvider);
    return new NextResponse(new Uint8Array(buf), {
      status: 200,
      headers: {
        "Content-Type": att.mimeType || "application/octet-stream",
        "Content-Length": String(buf.length),
        "Content-Disposition": `attachment; filename="${encodeURIComponent(att.originalName)}"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (e) {
    console.error("File read failed:", e);
    return NextResponse.json({ error: "File could not be read" }, { status: 500 });
  }
}
