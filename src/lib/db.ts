import {
  INITIAL_CASES,
  INITIAL_CLINICS,
  INITIAL_POSTS,
  type BackofficePost,
  type LabCase,
  type PendingClinic,
} from "@/lib/backoffice";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "") || "";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_KEY);
}

async function sbFetch(path: string, init?: RequestInit) {
  return fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });
}

// In-memory fallback stores when Supabase env vars are not yet configured
let memoryCases: LabCase[] = [...INITIAL_CASES];
let memoryClinics: PendingClinic[] = [...INITIAL_CLINICS];

export async function listCases(): Promise<LabCase[]> {
  if (isSupabaseConfigured()) {
    try {
      const res = await sbFetch("cases?select=*&order=created_at.desc");
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows)) {
          return rows.map((r) => ({
            id: r.id,
            clinic: r.clinic_name || "Clínica",
            doctor: r.filled_by || "",
            patient: r.patient_ref,
            deliveryDate: r.delivery_date || "Por confirmar",
            product: r.product,
            type: r.format || "STL",
            lab: r.lab === "las-palmas" ? "NAS Las Palmas" : "NAS Santander",
            date: new Date(r.created_at).toLocaleDateString("es-ES"),
            stage: r.stage,
            reviewedBy: r.reviewed_by,
            opened: Boolean(r.opened),
            files: Array.isArray(r.files) ? r.files : [],
          }));
        }
      }
    } catch {}
  }
  return memoryCases;
}

export async function createCase(input: Omit<LabCase, "id" | "date" | "stage" | "reviewedBy" | "opened">): Promise<LabCase> {
  const id = `CAS-${Math.floor(2085 + Math.random() * 7900)}`;
  const newCase: LabCase = {
    ...input,
    id,
    date: "Hoy",
    stage: "Recibido",
    reviewedBy: "Sin revisar",
    opened: false,
  };
  memoryCases = [newCase, ...memoryCases];
  return newCase;
}

export async function updateCase(id: string, patch: Partial<Pick<LabCase, "stage" | "reviewedBy" | "opened">>): Promise<LabCase | null> {
  if (isSupabaseConfigured()) {
    try {
      await sbFetch(`cases?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify({
          ...(patch.stage !== undefined ? { stage: patch.stage } : {}),
          ...(patch.reviewedBy !== undefined ? { reviewed_by: patch.reviewedBy } : {}),
          ...(patch.opened !== undefined ? { opened: patch.opened } : {}),
        }),
      });
    } catch {}
  }
  let updated: LabCase | null = null;
  memoryCases = memoryCases.map((c) => {
    if (c.id === id) {
      updated = { ...c, ...patch };
      return updated;
    }
    return c;
  });
  return updated;
}

export async function listClinics(): Promise<PendingClinic[]> {
  if (isSupabaseConfigured()) {
    try {
      const res = await sbFetch("clinics?select=*&order=created_at.desc");
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows)) {
          return rows.map((r) => ({
            id: r.id,
            clinic: r.clinic_name,
            doctor: r.doctor_name,
            email: r.email,
            dni: r.dni,
            colegiado: r.colegiado,
            lab: r.lab === "las-palmas" ? "Las Palmas" : "Santander",
            approved: Boolean(r.approved),
          }));
        }
      }
    } catch {}
  }
  return memoryClinics;
}

export async function registerClinic(input: Omit<PendingClinic, "id" | "approved">): Promise<PendingClinic> {
  const newClinic: PendingClinic = {
    ...input,
    id: `cl-${Date.now()}`,
    approved: false,
  };
  if (isSupabaseConfigured()) {
    try {
      await sbFetch("clinics", {
        method: "POST",
        body: JSON.stringify({
          clinic_name: input.clinic,
          doctor_name: input.doctor,
          email: input.email.toLowerCase(),
          dni: input.dni,
          colegiado: input.colegiado,
          lab: input.lab.toLowerCase().includes("palmas") ? "las-palmas" : "santander",
          role: "clinic",
          approved: false,
        }),
      });
    } catch {}
  }
  memoryClinics = [newClinic, ...memoryClinics];
  return newClinic;
}

export async function setClinicApproval(id: string, approved: boolean): Promise<PendingClinic | null> {
  if (isSupabaseConfigured()) {
    try {
      await sbFetch(`clinics?id=eq.${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify({ approved }),
      });
    } catch {}
  }
  let updated: PendingClinic | null = null;
  memoryClinics = memoryClinics.map((c) => {
    if (c.id === id) {
      updated = { ...c, approved };
      return updated;
    }
    return c;
  });
  return updated;
}


let memoryPosts: BackofficePost[] = [...INITIAL_POSTS];
let memoryTarifasConfig: { ipcPercent: number; overrides: Record<string, number> } = {
  ipcPercent: 0,
  overrides: {},
};

export interface AuditEntry {
  id: string;
  actor: string;
  action: string;
  target?: string;
  createdAt: string;
}

let memoryAuditLogs: AuditEntry[] = [];

export async function findClinicByEmail(email: string): Promise<PendingClinic | null> {
  const clean = email.trim().toLowerCase();
  const clinics = await listClinics();
  return clinics.find((c) => c.email.toLowerCase() === clean) || null;
}

export async function listPosts(includeHidden = false): Promise<BackofficePost[]> {
  if (isSupabaseConfigured()) {
    try {
      const res = await sbFetch("posts?select=*&order=updated_at.desc");
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          const mapped: BackofficePost[] = rows.map((r) => ({
            id: r.id,
            kind: r.kind === "course" ? "course" : "news",
            tag: r.tag || "Novedad",
            date: r.date || "Hoy",
            title: r.title,
            slug: r.slug,
            metaTitle: r.meta_title || r.title,
            metaDesc: r.meta_desc || "",
            html: r.html || "",
            image: r.image || undefined,
            status: r.status || "published",
          }));
          return includeHidden ? mapped : mapped.filter((p) => p.status === "published");
        }
      }
    } catch {}
  }
  return includeHidden ? memoryPosts : memoryPosts.filter((p) => p.status === "published");
}

export async function upsertPost(post: BackofficePost): Promise<BackofficePost> {
  if (isSupabaseConfigured()) {
    try {
      await sbFetch("posts", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=representation" },
        body: JSON.stringify({
          id: post.id,
          kind: post.kind,
          tag: post.tag,
          date: post.date,
          title: post.title,
          slug: post.slug,
          meta_title: post.metaTitle,
          meta_desc: post.metaDesc,
          html: post.html,
          image: post.image || null,
          status: post.status,
          updated_at: new Date().toISOString(),
        }),
      });
    } catch {}
  }
  const exists = memoryPosts.some((p) => p.id === post.id);
  memoryPosts = exists ? memoryPosts.map((p) => (p.id === post.id ? post : p)) : [post, ...memoryPosts];
  return post;
}

export async function deletePostPermanent(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    try {
      await sbFetch(`posts?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
    } catch {}
  }
  memoryPosts = memoryPosts.filter((p) => p.id !== id);
}

export async function getTarifasConfig(): Promise<{ ipcPercent: number; overrides: Record<string, number> }> {
  if (isSupabaseConfigured()) {
    try {
      const [settingsRes, overridesRes] = await Promise.all([
        sbFetch("tarifas_settings?id=eq.1&select=ipc_pct"),
        sbFetch("tarifas_overrides?select=product_name,base_price"),
      ]);
      const next = { ...memoryTarifasConfig, overrides: { ...memoryTarifasConfig.overrides } };
      if (settingsRes.ok) {
        const sRows = await settingsRes.json();
        if (Array.isArray(sRows) && sRows[0]?.ipc_pct !== undefined) {
          next.ipcPercent = Number(sRows[0].ipc_pct) || 0;
        }
      }
      if (overridesRes.ok) {
        const oRows = await overridesRes.json();
        if (Array.isArray(oRows)) {
          for (const row of oRows) {
            const parsed = parseFloat(String(row.base_price ?? "").replace(",", "."));
            if (row.product_name && Number.isFinite(parsed)) {
              next.overrides[row.product_name] = parsed;
            }
          }
        }
      }
      return next;
    } catch {}
  }
  return memoryTarifasConfig;
}

export async function saveTarifasConfig(patch: {
  ipcPercent?: number;
  overrides?: Record<string, number>;
}): Promise<{ ipcPercent: number; overrides: Record<string, number> }> {
  if (typeof patch.ipcPercent === "number" && Number.isFinite(patch.ipcPercent)) {
    memoryTarifasConfig.ipcPercent = patch.ipcPercent;
    if (isSupabaseConfigured()) {
      try {
        await sbFetch("tarifas_settings", {
          method: "POST",
          headers: { Prefer: "resolution=merge-duplicates,return=representation" },
          body: JSON.stringify({ id: 1, ipc_pct: patch.ipcPercent, updated_at: new Date().toISOString() }),
        });
      } catch {}
    }
  }
  if (patch.overrides && typeof patch.overrides === "object") {
    memoryTarifasConfig.overrides = { ...patch.overrides };
    if (isSupabaseConfigured()) {
      try {
        const entries = Object.entries(patch.overrides).map(([product_name, val]) => ({
          product_name,
          base_price: String(val),
          updated_at: new Date().toISOString(),
        }));
        if (entries.length > 0) {
          await sbFetch("tarifas_overrides", {
            method: "POST",
            headers: { Prefer: "resolution=merge-duplicates,return=representation" },
            body: JSON.stringify(entries),
          });
        }
      } catch {}
    }
  }
  return memoryTarifasConfig;
}

export async function recordAudit(actor: string, action: string, target?: string): Promise<void> {
  const entry: AuditEntry = {
    id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    actor,
    action,
    target,
    createdAt: new Date().toISOString(),
  };
  memoryAuditLogs = [entry, ...memoryAuditLogs].slice(0, 100);
  if (isSupabaseConfigured()) {
    try {
      await sbFetch("audit_logs", {
        method: "POST",
        body: JSON.stringify({
          actor_email: actor,
          action,
          target_id: target || null,
          created_at: entry.createdAt,
        }),
      });
    } catch {}
  }
}

export async function listAuditLogs(): Promise<AuditEntry[]> {
  if (isSupabaseConfigured()) {
    try {
      const res = await sbFetch("audit_logs?select=*&order=created_at.desc&limit=50");
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0) {
          return rows.map((r) => ({
            id: String(r.id),
            actor: r.actor_email || "sistema",
            action: r.action || "",
            target: r.target_id || undefined,
            createdAt: r.created_at,
          }));
        }
      }
    } catch {}
  }
  return memoryAuditLogs;
}


let memorySiteConfig: Record<string, unknown> = {};

export async function getSiteConfig(): Promise<Record<string, unknown>> {
  if (isSupabaseConfigured()) {
    try {
      const res = await sbFetch("site_config?id=eq.1&select=payload");
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows[0]?.payload && typeof rows[0].payload === "object") {
          return rows[0].payload as Record<string, unknown>;
        }
      }
    } catch {}
  }
  return memorySiteConfig;
}

export async function saveSiteConfig(patch: Record<string, unknown>): Promise<Record<string, unknown>> {
  memorySiteConfig = { ...memorySiteConfig, ...patch };
  if (isSupabaseConfigured()) {
    try {
      await sbFetch("site_config", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=representation" },
        body: JSON.stringify({ id: 1, payload: memorySiteConfig, updated_at: new Date().toISOString() }),
      });
    } catch {}
  }
  return memorySiteConfig;
}
