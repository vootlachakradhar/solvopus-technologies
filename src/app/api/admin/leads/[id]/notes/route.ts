import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body: { content?: string; isInternal?: boolean; followUpAt?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const content = (body.content || "").trim();
  if (content.length < 1) {
    return NextResponse.json({ error: "Note cannot be empty" }, { status: 422 });
  }

  const lead = await prisma.lead.findUnique({ where: { id: params.id }, select: { id: true } });
  if (!lead) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const note = await prisma.leadNote.create({
    data: {
      leadId: params.id,
      authorId: user.id,
      content,
      isInternal: body.isInternal !== false,
    },
  });

  await prisma.leadActivity.create({
    data: { leadId: params.id, actorId: user.id, type: "NOTE", summary: "Note added", meta: { noteId: note.id } },
  });

  if (body.followUpAt) {
    const d = new Date(body.followUpAt);
    if (!Number.isNaN(d.getTime())) {
      await prisma.lead.update({ where: { id: params.id }, data: { followUpAt: d } });
      await prisma.leadActivity.create({
        data: { leadId: params.id, actorId: user.id, type: "FOLLOW_UP", summary: `Follow-up scheduled for ${d.toISOString().slice(0, 10)}` },
      });
    }
  }

  return NextResponse.json(note, { status: 201 });
}
