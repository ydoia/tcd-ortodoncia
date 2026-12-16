import { NextRequest, NextResponse } from "next/server";
import { sendTransactionalMail } from "@/lib/mailer";
import { checkRateLimit, isValidOrigin } from "@/lib/security";

export async function POST(req: NextRequest) {
  if (!isValidOrigin(req)) {
    return NextResponse.json({ ok: false, error: "Origen no autorizado." }, { status: 403 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const rl = checkRateLimit(`contact:${ip}`, 8, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ ok: false, error: "Demasiados envíos. Espera un minuto." }, { status: 429 });
  }

  let body: {
    name?: string;
    clinic?: string;
    email?: string;
    phone?: string;
    lab?: string;
    message?: string;
    website?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido." }, { status: 400 });
  }

  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const message = (body.message || "").trim();
  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: "Nombre, email y mensaje son obligatorios." }, { status: 400 });
  }

  const to = body.lab === "las-palmas" ? "cadcam@tcdortodoncia.com" : "cad@tcdortodoncia.com";
  const result = await sendTransactionalMail({
    to,
    replyTo: email,
    subject: `[Web TCD] Nueva consulta de ${name}${body.clinic ? ` (${body.clinic})` : ""}`,
    html: `
      <h2>Nueva consulta desde tcdortodoncia.com</h2>
      <p><strong>Nombre:</strong> ${name}</p>
      <p><strong>Clínica:</strong> ${body.clinic || "—"}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Teléfono:</strong> ${body.phone || "—"}</p>
      <p><strong>Mensaje:</strong><br/>${message.replace(/\n/g, "<br/>")}</p>
    `,
  });

  return NextResponse.json({ ok: true, provider: result.provider });
}
