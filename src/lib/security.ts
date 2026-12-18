import crypto from "crypto";
import type { NextRequest } from "next/server";

export const SESSION_COOKIE_NAME = "tcd_session";
const DEV_FALLBACK_SECRET = "tcd-dev-only-secret-change-in-production-2026";

function getSecret(): string {
  return process.env.SESSION_SECRET || DEV_FALLBACK_SECRET;
}

export interface SessionPayload {
  email: string;
  name: string;
  role: "admin" | "clinic";
  lab?: "santander" | "las-palmas";
  approved?: boolean;
  exp: number;
}

/** Sign a session payload using HMAC-SHA256 for HttpOnly cookie storage. */
export function signSession(payload: Omit<SessionPayload, "exp">, ttlSeconds = 60 * 60 * 12): string {
  const full: SessionPayload = { ...payload, exp: Math.floor(Date.now() / 1000) + ttlSeconds };
  const data = Buffer.from(JSON.stringify(full)).toString("base64url");
  const sig = crypto.createHmac("sha256", getSecret()).update(data).digest("base64url");
  return `${data}.${sig}`;
}

/** Verify and decode an HMAC-SHA256 signed session token. Returns null if invalid or expired. */
export function verifySession(token: string | undefined | null): SessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const expected = crypto.createHmac("sha256", getSecret()).update(data).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as SessionPayload;
    if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) return null;
    return decoded;
  } catch {
    return null;
  }
}

// In-memory sliding window rate limiter (resets on cold start; pair with Upstash/Supabase in multi-region prod).
const rateStore = new Map<string, number[]>();

export function checkRateLimit(key: string, maxRequests = 10, windowMs = 60_000): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const timestamps = (rateStore.get(key) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    rateStore.set(key, timestamps);
    return { allowed: false, remaining: 0 };
  }
  timestamps.push(now);
  rateStore.set(key, timestamps);
  return { allowed: true, remaining: maxRequests - timestamps.length };
}

export const ALLOWED_CLINICAL_EXTENSIONS = [
  ".stl",
  ".ply",
  ".obj",
  ".dcm",
  ".dicom",
  ".zip",
  ".pdf",
  ".jpg",
  ".jpeg",
  ".png",
] as const;

export const MAX_CLINICAL_FILE_BYTES = 50 * 1024 * 1024; // 50 MB

export function sanitizeFilename(raw: string): string {
  return raw
    .replace(/[/\\?%*:|"<>]/g, "_")
    .replace(/\.\.+/g, ".")
    .trim()
    .slice(0, 120);
}

export function validateClinicalFile(name: string, sizeBytes: number): { ok: boolean; safeName: string; error?: string } {
  const safeName = sanitizeFilename(name);
  const lower = safeName.toLowerCase();
  const hasValidExt = ALLOWED_CLINICAL_EXTENSIONS.some((ext) => lower.endsWith(ext));
  if (!hasValidExt) {
    return {
      ok: false,
      safeName,
      error: `Formato no permitido (${name}). Solo STL, PLY, OBJ, DICOM, ZIP, PDF o imágenes.`,
    };
  }
  if (sizeBytes > MAX_CLINICAL_FILE_BYTES) {
    return {
      ok: false,
      safeName,
      error: `El archivo ${name} supera el límite de 50 MB.`,
    };
  }
  return { ok: true, safeName };
}

/** Verify Origin/Referer against Host header to prevent cross-site CSRF on state-changing routes. */
export function isValidOrigin(req: NextRequest): boolean {
  const host = req.headers.get("host")?.toLowerCase();
  if (!host) return true;
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const source = origin || referer;
  if (!source) return true; // Same-origin curl/server calls without Origin header
  try {
    const url = new URL(source);
    return url.host.toLowerCase() === host;
  } catch {
    return false;
  }
}

/** Strip executable tags, inline event handlers and dangerous URIs from rich HTML before rendering. */
export function sanitizeRichHtml(dirty: string): string {
  return dirty
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<\/?(?:iframe|object|embed|form|input|button|meta|link|style)[^>]*>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(["'])\s*(?:javascript:|vbscript:|data:text\/html)[^"']*\2/gi, '$1="#"');
}
