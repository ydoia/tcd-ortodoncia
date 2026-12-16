import { INITIAL_CASES, INITIAL_CLINICS, type LabCase, type PendingClinic } from "@/lib/backoffice";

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
