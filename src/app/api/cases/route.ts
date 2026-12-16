import { NextRequest, NextResponse } from "next/server";
import { createCase, listCases, updateCase } from "@/lib/db";
import {
  SESSION_COOKIE_NAME,
  checkRateLimit,
  isValidOrigin,
  sanitizeFilename,
  verifySession,
} from "@/lib/security";

export async function GET(req: NextRequest) {
  const session = verifySession(req.cookies.get(SESSION_COOKIE_NAME)?.value);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Acceso restringido a administradores." }, { status: 401 });
  }
  const cases = await listCases();
  return NextResponse.json({ ok: true, cases }, { headers: { "Cache-Control": "no-store, private" } });
}

export async function POST(req: NextRequest) {
  if (!isValidOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Origen no autorizado." }, { status: 403 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = checkRateLimit(`cases:${ip}`, 15, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ ok: false, error: "Demasiados envíos. Espera un minuto." }, { status: 429 });
  }

  let body: {
    website?: string;
    clinic?: string;
    doctor?: string;
    patient?: string;
    deliveryDate?: string;
    product?: string;
    format?: string;
    lab?: string;
    files?: string[];
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Formato inválido." }, { status: 400 });
  }

  // Honeypot anti-bots
  if (body.website && body.website.trim()) {
    return NextResponse.json({ ok: true, id: "CAS-0000" });
  }

  if (!body.clinic?.trim() || !body.patient?.trim()) {
    return NextResponse.json({ ok: false, error: "Clínica y paciente son obligatorios." }, { status: 400 });
  }

  const safeFiles = Array.isArray(body.files)
    ? body.files.slice(0, 12).map((f) => sanitizeFilename(String(f)))
    : [];

  const created = await createCase({
    clinic: body.clinic.trim(),
    doctor: (body.doctor || "Doctor/a").trim(),
    patient: body.patient.trim(),
    deliveryDate: (body.deliveryDate || "Por confirmar").trim(),
    product: (body.product || "Prescripción a medida").trim(),
    type: (body.format || "STL").trim(),
    lab: body.lab === "las-palmas" ? "NAS Las Palmas" : "NAS Santander",
    files: safeFiles,
  });

  return NextResponse.json({ ok: true, case: created });
}

export async function PATCH(req: NextRequest) {
  if (!isValidOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Origen no autorizado." }, { status: 403 });
  }
  const session = verifySession(req.cookies.get(SESSION_COOKIE_NAME)?.value);
  if (!session || session.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Acceso restringido a administradores." }, { status: 401 });
  }

  let body: { id?: string; stage?: string; reviewedBy?: string; opened?: boolean };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Formato inválido." }, { status: 400 });
  }

  if (!body.id) {
    return NextResponse.json({ ok: false, error: "ID de caso requerido." }, { status: 400 });
  }

  const updated = await updateCase(body.id, {
    ...(body.stage !== undefined ? { stage: body.stage } : {}),
    ...(body.reviewedBy !== undefined ? { reviewedBy: body.reviewedBy } : {}),
    ...(body.opened !== undefined ? { opened: body.opened } : {}),
  });

  if (!updated) {
    return NextResponse.json({ ok: false, error: "Caso no encontrado." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, case: updated });
}
