import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured, listAuditLogs } from "@/lib/db";
import { SESSION_COOKIE_NAME, verifySession } from "@/lib/security";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySession(token);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Solo administradores." }, { status: 401 });
  }

  const auditLogs = await listAuditLogs();

  return NextResponse.json(
    {
      ok: true,
      checks: {
        sessionSecretConfigured: Boolean(process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 16),
        adminPassCustom: Boolean(process.env.ADMIN_DEFAULT_PASS && process.env.ADMIN_DEFAULT_PASS !== "tcd2026"),
        supabaseConfigured: isSupabaseConfigured(),
        mailerConfigured: Boolean(process.env.RESEND_API_KEY),
        seoIndexEnabled: process.env.NEXT_PUBLIC_ALLOW_INDEX === "true",
      },
      auditLogs: auditLogs.slice(0, 20),
    },
    { headers: { "Cache-Control": "no-store, private" } }
  );
}
