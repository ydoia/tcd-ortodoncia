import { NextRequest, NextResponse } from "next/server";
import { getTarifasConfig, recordAudit, saveTarifasConfig } from "@/lib/db";
import { TCD_TARIFAS } from "@/lib/tarifas";
import { SESSION_COOKIE_NAME, isValidOrigin, verifySession } from "@/lib/security";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySession(token);
  if (!session || (session.role !== "admin" && session.approved === false)) {
    return NextResponse.json(
      { ok: false, error: "Acceso restringido a clínicas autorizadas y administradores." },
      { status: 401 }
    );
  }

  const config = await getTarifasConfig();

  return NextResponse.json(
    {
      ok: true,
      role: session.role,
      ipcPercent: config.ipcPercent,
      overrides: config.overrides,
      categories: TCD_TARIFAS,
    },
    {
      headers: {
        "Cache-Control": "no-store, private",
      },
    }
  );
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

  let body: { ipcPercent?: number; overrides?: Record<string, number> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido." }, { status: 400 });
  }

  const saved = await saveTarifasConfig(body);
  await recordAudit(session.email, "tarifas_update", `IPC:${saved.ipcPercent}%`);
  return NextResponse.json({ ok: true, ...saved });
}
