import { NextRequest, NextResponse } from "next/server";
import { listClinics, registerClinic, setClinicApproval } from "@/lib/db";
import {
  SESSION_COOKIE_NAME,
  checkRateLimit,
  isValidOrigin,
  verifySession,
} from "@/lib/security";

export async function GET(req: NextRequest) {
  const session = verifySession(req.cookies.get(SESSION_COOKIE_NAME)?.value);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Acceso restringido a administradores." }, { status: 401 });
  }
  const clinics = await listClinics();
  return NextResponse.json({ ok: true, clinics }, { headers: { "Cache-Control": "no-store, private" } });
}

export async function POST(req: NextRequest) {
  if (!isValidOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Origen no autorizado." }, { status: 403 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = checkRateLimit(`clinics:${ip}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ ok: false, error: "Demasiadas solicitudes. Espera un minuto." }, { status: 429 });
  }

  let body: {
    website?: string;
    clinic?: string;
    doctor?: string;
    email?: string;
    dni?: string;
    colegiado?: string;
    lab?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Formato inválido." }, { status: 400 });
  }

  if (body.website && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  if (!body.clinic?.trim() || !body.doctor?.trim() || !body.email?.trim() || !body.dni?.trim() || !body.colegiado?.trim()) {
    return NextResponse.json({ ok: false, error: "Todos los campos obligatorios deben completarse." }, { status: 400 });
  }

  const created = await registerClinic({
    clinic: body.clinic.trim(),
    doctor: body.doctor.trim(),
    email: body.email.trim().toLowerCase(),
    dni: body.dni.trim().toUpperCase(),
    colegiado: body.colegiado.trim(),
    lab: body.lab === "las-palmas" ? "Las Palmas" : "Santander",
  });

  return NextResponse.json({ ok: true, clinic: created });
}

export async function PATCH(req: NextRequest) {
  if (!isValidOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Origen no autorizado." }, { status: 403 });
  }
  const session = verifySession(req.cookies.get(SESSION_COOKIE_NAME)?.value);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Acceso restringido a administradores." }, { status: 401 });
  }

  let body: { id?: string; approved?: boolean };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Formato inválido." }, { status: 400 });
  }

  if (!body.id || typeof body.approved !== "boolean") {
    return NextResponse.json({ ok: false, error: "ID y estado de aprobación requeridos." }, { status: 400 });
  }

  const updated = await setClinicApproval(body.id, body.approved);
  if (!updated) {
    return NextResponse.json({ ok: false, error: "Clínica no encontrada." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, clinic: updated });
}
