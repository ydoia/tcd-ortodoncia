import { NextRequest, NextResponse } from "next/server";
import { findClinicByEmail, recordAudit } from "@/lib/db";
import {
  SESSION_COOKIE_NAME,
  checkRateLimit,
  isValidOrigin,
  signSession,
  verifySession,
} from "@/lib/security";

const ADMIN_ACCOUNTS = [
  { email: "alberto@tcdortodoncia.com", pass: process.env.ADMIN_DEFAULT_PASS || "tcd2026", name: "Alberto" },
  { email: "juan@tcdortodoncia.com", pass: process.env.ADMIN_DEFAULT_PASS || "tcd2026", name: "Juan Luis" },
  { email: "administracion@tcdortodoncia.com", pass: process.env.ADMIN_DEFAULT_PASS || "tcd2026", name: "Cristina" },
];

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = verifySession(token);
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, user: session });
}

export async function POST(req: NextRequest) {
  if (!isValidOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Origen no autorizado." }, { status: 403 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = checkRateLimit(`auth:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, error: "Demasiados intentos. Espera un minuto antes de volver a intentarlo." },
      { status: 429 }
    );
  }

  let body: { email?: string; password?: string; role?: "admin" | "clinic"; lab?: "santander" | "las-palmas" };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Cuerpo JSON inválido." }, { status: 400 });
  }

  const cleanEmail = (body.email || "").trim().toLowerCase();
  const cleanPass = (body.password || "").trim();
  const requestedRole = body.role === "admin" ? "admin" : "clinic";

  if (!cleanEmail || !cleanPass) {
    return NextResponse.json({ ok: false, error: "Correo y contraseña obligatorios." }, { status: 400 });
  }

  let name = cleanEmail.split("@")[0] || "Clínica";
  if (requestedRole === "admin") {
    const match = ADMIN_ACCOUNTS.find((a) => a.email === cleanEmail && a.pass === cleanPass);
    if (!match) {
      return NextResponse.json({ ok: false, error: "Credenciales de administrador incorrectas." }, { status: 401 });
    }
    name = match.name;
  } else {
    const clinic = await findClinicByEmail(cleanEmail);
    if (clinic) {
      if (!clinic.approved) {
        return NextResponse.json(
          { ok: false, error: "Tu clínica está pendiente de validación por TCD Ortodoncia." },
          { status: 403 }
        );
      }
      name = clinic.doctor || clinic.clinic || name;
    }
  }

  await recordAudit(cleanEmail, `login_${requestedRole}`);

  const token = signSession({
    email: cleanEmail,
    name,
    role: requestedRole,
    lab: body.lab === "las-palmas" ? "las-palmas" : "santander",
  });

  const res = NextResponse.json({ ok: true, role: requestedRole, email: cleanEmail, name });
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return res;
}

export async function DELETE(req: NextRequest) {
  if (!isValidOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Origen no autorizado." }, { status: 403 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE_NAME);
  return res;
}
