import { NextRequest, NextResponse } from "next/server";
import type { BackofficePost } from "@/lib/backoffice";
import { deletePostPermanent, listPosts, recordAudit, upsertPost } from "@/lib/db";
import { sanitizeRichHtml } from "@/lib/sanitize";
import { SESSION_COOKIE_NAME, checkRateLimit, isValidOrigin, verifySession } from "@/lib/security";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySession(token);
  const includeHidden = session?.role === "admin";
  const posts = await listPosts(includeHidden);
  return NextResponse.json({ ok: true, posts }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  if (!isValidOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Origen no autorizado." }, { status: 403 });
  }
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySession(token);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Solo administradores." }, { status: 401 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = checkRateLimit(`posts:${ip}`, 30, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ ok: false, error: "Límite de peticiones alcanzado." }, { status: 429 });
  }

  let body: BackofficePost;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido." }, { status: 400 });
  }

  if (!body?.id || !body?.title) {
    return NextResponse.json({ ok: false, error: "Datos del artículo incompletos." }, { status: 400 });
  }

  const sanitized: BackofficePost = {
    ...body,
    html: sanitizeRichHtml(body.html || ""),
  };
  const saved = await upsertPost(sanitized);
  await recordAudit(session.email, "post_upsert", saved.id);
  return NextResponse.json({ ok: true, post: saved });
}

export async function DELETE(req: NextRequest) {
  if (!isValidOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Origen no autorizado." }, { status: 403 });
  }
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySession(token);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Solo administradores." }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json({ ok: false, error: "Falta id." }, { status: 400 });
  }

  await deletePostPermanent(id);
  await recordAudit(session.email, "post_delete", id);
  return NextResponse.json({ ok: true });
}
