import { NextRequest, NextResponse } from "next/server";
import { getSiteConfig, recordAudit, saveSiteConfig } from "@/lib/db";
import { SESSION_COOKIE_NAME, isValidOrigin, verifySession } from "@/lib/security";

export async function GET() {
  const config = await getSiteConfig();
  return NextResponse.json({ ok: true, config }, { headers: { "Cache-Control": "no-store" } });
}

export async function PATCH(req: NextRequest) {
  if (!isValidOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Origen no autorizado." }, { status: 403 });
  }
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySession(token);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Solo administradores." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido." }, { status: 400 });
  }

  const saved = await saveSiteConfig(body);
  await recordAudit(session.email, "site_config_update");
  return NextResponse.json({ ok: true, config: saved });
}
