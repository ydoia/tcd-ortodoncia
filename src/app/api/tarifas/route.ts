import { NextRequest, NextResponse } from "next/server";
import { TCD_TARIFAS } from "@/lib/tarifas";
import { SESSION_COOKIE_NAME, verifySession } from "@/lib/security";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySession(token);
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Acceso restringido a clínicas autorizadas y administradores." },
      { status: 401 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      role: session.role,
      categories: TCD_TARIFAS,
    },
    {
      headers: {
        "Cache-Control": "no-store, private",
      },
    }
  );
}
