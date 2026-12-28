-- =============================================================================
-- TCD ORTODONCIA (SIKKER SVAR S.L.) · Esquema Postgres + RLS (Supabase EU)
-- Coste: 0 €/mes en Plan Free (Frankfurt / eu-central-1)
-- =============================================================================

create extension if not exists "pgcrypto";

-- 1. Clínicas y usuarios (vinculado a auth.users de Supabase)
create table if not exists public.clinics (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete set null,
  clinic_name text not null,
  doctor_name text not null,
  email text not null unique,
  dni text not null,
  colegiado text not null,
  phone text,
  lab text not null check (lab in ('santander', 'las-palmas')),
  role text not null default 'clinic' check (role in ('clinic', 'admin')),
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

-- 2. Casos clínicos y prescripciones (metadatos en BD, STL/DICOM en NAS Synology)
create table if not exists public.cases (
  id text primary key, -- ej. CAS-2085
  clinic_id uuid not null references public.clinics(id) on delete cascade,
  patient_ref text not null, -- seudonimizado por código o iniciales (RGPD)
  delivery_date date,
  filled_by text not null,
  lab text not null check (lab in ('santander', 'las-palmas')),
  family text not null,
  checks jsonb not null default '[]'::jsonb,
  product text not null,
  format text not null,
  doctor_prefs text,
  notes text,
  files jsonb not null default '[]'::jsonb, -- rutas relativas en Synology NAS
  stage text not null default 'Recibido' check (stage in ('Recibido', 'En diseño CAD', 'Producción 8h', 'Enviado', 'Con errores')),
  reviewed_by text not null default 'Sin revisar',
  opened boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Tarifas (% IPC global y overrides por referencia)
create table if not exists public.tarifas_settings (
  id int primary key default 1,
  ipc_pct numeric(6,2) not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.tarifas_overrides (
  product_name text primary key,
  base_price text not null,
  updated_at timestamptz not null default now()
);

-- 4. Registro de auditoría RGPD (quién aprueba clínicas o descarga archivos)
create table if not exists public.audit_logs (
  id bigint generated always as identity primary key,
  actor_email text not null,
  action text not null,
  target_id text,
  created_at timestamptz not null default now()
);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================================================
alter table public.clinics enable row level security;
alter table public.cases enable row level security;
alter table public.tarifas_settings enable row level security;
alter table public.tarifas_overrides enable row level security;
alter table public.audit_logs enable row level security;

create or replace function public.is_admin()
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.clinics
    where auth_user_id = auth.uid() and role = 'admin' and approved = true
  );
$$;

-- Clínicas: cada clínica ve solo su fila; admin ve y gestiona todas
create policy "clinics_read_own" on public.clinics
  for select using (auth_user_id = auth.uid() or public.is_admin());
create policy "clinics_insert_self" on public.clinics
  for insert with check (auth_user_id = auth.uid() and role = 'clinic' and approved = false);
create policy "clinics_admin_all" on public.clinics
  for all using (public.is_admin());

-- Casos: una clínica aprobada lee/crea solo sus casos; admin gestiona todos
create policy "cases_clinic_read_own" on public.cases
  for select using (
    exists (
      select 1 from public.clinics c
      where c.id = cases.clinic_id and c.auth_user_id = auth.uid() and c.approved = true
    ) or public.is_admin()
  );
create policy "cases_clinic_insert_own" on public.cases
  for insert with check (
    exists (
      select 1 from public.clinics c
      where c.id = cases.clinic_id and c.auth_user_id = auth.uid() and c.approved = true
    )
  );
create policy "cases_admin_all" on public.cases
  for all using (public.is_admin());

-- Tarifas: solo lectura para clínicas aprobadas o admin; escritura solo admin
create policy "tarifas_approved_read" on public.tarifas_settings
  for select using (
    exists (select 1 from public.clinics where auth_user_id = auth.uid() and approved = true)
    or public.is_admin()
  );
create policy "tarifas_overrides_approved_read" on public.tarifas_overrides
  for select using (
    exists (select 1 from public.clinics where auth_user_id = auth.uid() and approved = true)
    or public.is_admin()
  );
create policy "tarifas_admin_write" on public.tarifas_settings
  for all using (public.is_admin());
create policy "tarifas_overrides_admin_write" on public.tarifas_overrides
  for all using (public.is_admin());

-- Auditoría: solo admin lee
create policy "audit_admin_read" on public.audit_logs
  for select using (public.is_admin());

-- 5. Cursos y Noticias (Backoffice editorial)
create table if not exists public.posts (
  id text primary key,
  kind text not null check (kind in ('course', 'news')),
  tag text not null default 'Novedad',
  date text not null default 'Hoy',
  title text not null,
  slug text not null unique,
  meta_title text,
  meta_desc text,
  html text not null default '',
  image text,
  status text not null default 'published' check (status in ('published', 'draft', 'trash')),
  updated_at timestamptz not null default now()
);

alter table public.posts enable row level security;

create policy "posts_public_read" on public.posts
  for select using (status = 'published' or public.is_admin());
create policy "posts_admin_all" on public.posts
  for all using (public.is_admin());


-- 6. Configuración editable de la web (textos, cifras, fotos, logo y legales)
create table if not exists public.site_config (
  id int primary key default 1,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.site_config enable row level security;

create policy "site_config_public_read" on public.site_config
  for select using (true);
create policy "site_config_admin_all" on public.site_config
  for all using (public.is_admin());
