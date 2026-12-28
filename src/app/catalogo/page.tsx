"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { CLINIC_SESSION_KEY } from "@/lib/tarifas";
import { useSiteConfig } from "@/lib/siteConfig";
import TarifarioView from "@/components/TarifarioView";
import { Lock, Check } from "@/components/Icons";

function CatalogContent() {
  const { catalogoPage } = useSiteConfig();
  const [clinicEmail, setClinicEmail] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.authenticated && data.user?.email && (data.user.role === "admin" || data.user.approved !== false)) {
          setClinicEmail(data.user.email);
        }
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    setClinicEmail(null);
    try {
      await fetch("/api/auth/session", { method: "DELETE" });
      sessionStorage.removeItem(CLINIC_SESSION_KEY);
    } catch {}
  };

  if (clinicEmail) {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-emerald-950 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-emerald-500 text-white grid place-items-center shrink-0"><Check className="w-4 h-4" /></span>
            <p className="text-sm text-white/90">
              Sesión clínica activa (<strong className="text-amber">{clinicEmail}</strong>) · Tarifas oficiales desbloqueadas.
            </p>
          </div>
          <button type="button" onClick={handleLogout} className="text-xs font-semibold text-white/70 hover:text-white underline self-start sm:self-auto">
            Cerrar sesión
          </button>
        </div>
        <TarifarioView />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-graphite text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-white/80">
          <strong className="text-amber">{catalogoPage.bannerHighlight}</strong> {catalogoPage.bannerText}
        </p>
        <Link href="/acceso?modo=alta" className="btn btn-ghost-dark !py-2 !px-4 text-xs shrink-0">
          <Lock className="w-3.5 h-3.5" />Ver tarifas (Alta clínica)
        </Link>
      </div>
      <TarifarioView publicMode />
    </div>
  );
}

function CatalogHeader() {
  const { catalogoPage } = useSiteConfig();
  return (
    <div className="max-w-2xl mb-10">
      <p className="tag text-titanium">{catalogoPage.tag}</p>
      <h1 className="font-display text-4xl lg:text-5xl mt-3 leading-[1.05]">{catalogoPage.title}</h1>
      <p className="text-graphite/60 mt-3">{catalogoPage.subtitle}</p>
    </div>
  );
}

export default function CatalogoPage() {
  return (
    <section className="bg-bone py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <CatalogHeader />
        <Suspense fallback={<div className="bg-white rounded-3xl p-12 text-center">Cargando catálogo…</div>}>
          <CatalogContent />
        </Suspense>
      </div>
    </section>
  );
}
