"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { LABS, PLATFORMS } from "@/lib/data";
import { CLINIC_SESSION_KEY } from "@/lib/tarifas";
import TarifarioView from "@/components/TarifarioView";
import { Lock, Upload, File, Truck, Arrow, Check, Phone, WhatsApp, Cube } from "@/components/Icons";

function PortalContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("modo") === "alta" ? "alta" : "login";

  const [tab, setTab] = useState<"login" | "alta">(initialTab);
  const [selectedCity, setSelectedCity] = useState<"santander" | "las-palmas">("santander");
  const [clinicEmail, setClinicEmail] = useState("");
  const [clinicPass, setClinicPass] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [showTariffDisclaimer, setShowTariffDisclaimer] = useState(false);
  const [tariffRequestSent, setTariffRequestSent] = useState(false);
  const [occupation, setOccupation] = useState("Ortodoncista");
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.authenticated && data.user?.email) {
          setClinicEmail(data.user.email);
          if (data.user.lab === "santander" || data.user.lab === "las-palmas") setSelectedCity(data.user.lab);
          setIsApproved(data.user.role === "admin" || data.user.approved !== false);
          setLoggedIn(true);
        }
      })
      .catch(() => {});
  }, []);

  const handleClinicLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    const email = clinicEmail.trim() || "clinica@autorizada.es";
    try {
      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: clinicPass || "demo", role: "clinic", lab: selectedCity }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setLoginError(data.error || "No se pudo iniciar sesión.");
        return;
      }
      setClinicEmail(email);
      setIsApproved(data.role === "admin" || data.approved !== false);
      setShowTariffDisclaimer(false);
      setTariffRequestSent(false);
      setLoggedIn(true);
      try {
        sessionStorage.setItem(CLINIC_SESSION_KEY, JSON.stringify({ email, city: selectedCity, approved: data.approved !== false }));
      } catch {}
    } catch {
      setLoginError("Error de conexión al iniciar sesión.");
    }
  };

  const handleRequestTariffs = async () => {
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: clinicEmail,
          clinic: clinicEmail,
          email: clinicEmail,
          lab: selectedCity,
          message: `Solicitud de acceso a tarifas privadas desde el Área de Clínicas.\nCorreo: ${clinicEmail}\nLaboratorio: TCD ${selectedCity === "las-palmas" ? "Las Palmas" : "Santander"}.`,
        }),
      });
    } catch {}
    setTariffRequestSent(true);
  };

  const handleClinicLogout = async () => {
    setLoggedIn(false);
    setClinicPass("");
    try {
      await fetch("/api/auth/session", { method: "DELETE" });
      sessionStorage.removeItem(CLINIC_SESSION_KEY);
    } catch {}
  };

  const activeLab = LABS.find((l) => l.id === selectedCity) || LABS[0];

  return (
    <div className="space-y-12">
      {/* Selector superior de sede (Santander / Las Palmas) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-steel/70 border border-white/10 rounded-3xl p-6">
        <div>
          <p className="text-amber text-xs font-semibold uppercase tracking-[0.2em]">1. Selecciona tu centro de producción</p>
          <p className="text-white/60 text-sm mt-1">Conecta con los técnicos y la plataforma de tu laboratorio asignado.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["santander", "las-palmas"] as const).map((id) => {
            const l = LABS.find((x) => x.id === id)!;
            const active = selectedCity === id;
            return (
              <button
                key={id}
                onClick={() => setSelectedCity(id)}
                className={`px-5 py-3 rounded-2xl text-sm font-semibold transition-all flex items-center gap-2.5 ${active ? "bg-amber text-graphite shadow-lg" : "bg-white/5 text-white/70 hover:bg-white/10"}`}
              >
                <span className={`w-2 h-2 rounded-full ${active ? "bg-graphite" : "bg-emerald-400"}`} />
                TCD {l.city}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accesos directos unificados (sustituyen las antiguas /plataformas/ y /clientes/) */}
      <div className="grid md:grid-cols-3 gap-5">
        <div className="card-dark rounded-3xl p-7 flex flex-col">
          <span className="w-11 h-11 rounded-2xl bg-amber/15 text-amber grid place-items-center"><Cube /></span>
          <p className="text-xs uppercase tracking-widest text-amber mt-5 font-semibold">Plataforma 01 · {activeLab.city}</p>
          <h2 className="font-display text-white text-2xl mt-1">Aparatología General</h2>
          <p className="text-white/55 text-sm mt-2 flex-1">
            Subida de archivos STL, DICOM, fotografías y prescripción para aparatología fija, removible, MARPE y apnea.
          </p>
          <div className="mt-6">
            <Link href="/enviar-caso" className="btn btn-primary !py-2.5 !px-5 text-sm">
              Enviar caso ahora<Arrow />
            </Link>
          </div>
        </div>

        <div className="card-dark rounded-3xl p-7 flex flex-col">
          <span className="w-11 h-11 rounded-2xl bg-amber/15 text-amber grid place-items-center"><Upload /></span>
          <p className="text-xs uppercase tracking-widest text-amber mt-5 font-semibold">Plataforma 02 · Alineadores</p>
          <h2 className="font-display text-white text-2xl mt-1">Perfect Aligner</h2>
          <p className="text-white/55 text-sm mt-2 flex-1">
            Planificación de tratamientos de ortodoncia invisible, revisión de setups 3D y seguimiento de casos con nuestra marca aliada.
          </p>
          <div className="mt-6">
            <a href={PLATFORMS.perfectAligner} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark !py-2.5 !px-4 text-sm">
              Abrir Perfect Aligner<Arrow />
            </a>
          </div>
        </div>

        <div className="card-dark rounded-3xl p-7 flex flex-col">
          <span className="w-11 h-11 rounded-2xl bg-amber/15 text-amber grid place-items-center"><File /></span>
          <p className="text-xs uppercase tracking-widest text-amber mt-5 font-semibold">Descargas clínicas</p>
          <h2 className="font-display text-white text-2xl mt-1">Hoja de prescripción</h2>
          <p className="text-white/55 text-sm mt-2 flex-1">
            ¿Envías modelos físicos? Descarga nuestra hoja de prescripción unificada para adjuntarla en la caja de transporte.
          </p>
          <div className="mt-6">
            <a href="/docs/prescripcion-tcd-ortodoncia.pdf" download="Prescripcion_TCD_Ortodoncia.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors">
              <span>Descargar Hoja Unificada (PDF)</span><Arrow className="w-4 h-4 text-amber" />
            </a>
          </div>
        </div>
      </div>

      {/* Área de cuenta limpia para doctores: Iniciar sesión / Solicitar alta */}
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
        <div className="bg-white text-graphite rounded-[28px] p-7 sm:p-10">
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-bone mb-8">
            {[
              ["login", "Iniciar sesión"],
              ["alta", "Solicitar alta"],
            ].map(([id, label]) => (
              <button
                key={id}
                onClick={() => { setTab(id as "login" | "alta"); setLoggedIn(false); }}
                className={`py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all ${tab === id ? "bg-graphite text-white shadow" : "text-graphite/60 hover:text-graphite"}`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "login" && (
            loggedIn ? (
              <div className="py-4 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="w-12 h-12 rounded-2xl bg-emerald-500 text-white grid place-items-center shrink-0"><Check className="w-6 h-6" /></span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Sesión clínica activa</p>
                      <h3 className="font-display text-2xl leading-tight">{clinicEmail}</h3>
                      <p className="text-graphite/60 text-xs mt-0.5">
                        {isApproved
                          ? `Tarifas privadas desbloqueadas · TCD ${activeLab.city}`
                          : `Cuenta registrada · TCD ${activeLab.city} (tarifas pendientes de aprobación)`}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleClinicLogout}
                    className="text-xs font-semibold text-graphite/55 hover:text-graphite underline shrink-0"
                  >
                    Cerrar sesión
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 pt-2">
                  {isApproved ? (
                    <Link href="/catalogo#tarifas" className="btn btn-primary justify-center text-sm">
                      Ver tarifas en Catálogo<Arrow />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowTariffDisclaimer(true)}
                      className="btn btn-primary justify-center text-sm"
                    >
                      <Lock className="w-4 h-4" />Ver tarifas
                    </button>
                  )}
                  <Link href="/enviar-caso" className="btn bg-bone hover:bg-graphite hover:text-white text-graphite justify-center text-sm">
                    <Upload className="w-4 h-4" />Enviar caso STL
                  </Link>
                </div>

                {!isApproved && showTariffDisclaimer && (
                  <div className="rounded-2xl bg-amber/10 border border-amber/40 p-5 space-y-3">
                    <p className="text-sm text-graphite font-medium">
                      Un administrador revisará sus datos y recibirá un email cuando esté aprobada su solicitud.
                    </p>
                    {tariffRequestSent ? (
                      <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                        <Check className="w-4 h-4" />Solicitud enviada a TCD Ortodoncia. Te avisaremos por email en cuanto quede validada.
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={handleRequestTariffs}
                        className="btn btn-primary !py-2 !px-4 text-xs"
                      >
                        Enviar solicitud<Arrow />
                      </button>
                    )}
                  </div>
                )}

                {isApproved && (
                  <p className="text-xs text-graphite/55">
                    También tienes el tarifario completo desplegado justo debajo o en la sección <strong>Catálogo</strong> mientras tu sesión siga abierta.
                  </p>
                )}
              </div>
            ) : (
              <form onSubmit={handleClinicLogin} className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl">Acceso unificado para clínicas</h3>
                  <p className="text-graphite/60 text-sm mt-1">
                    Introduce tus credenciales de clínica para consultar tarifas privadas, protocolos y casos en <strong>TCD {activeLab.city}</strong>.
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Usuario o correo de la clínica</label>
                  <input
                    required
                    value={clinicEmail}
                    onChange={(e) => setClinicEmail(e.target.value)}
                    placeholder="clinica@ejemplo.com"
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1.5">Contraseña</label>
                  <input
                    required
                    type="password"
                    value={clinicPass}
                    onChange={(e) => setClinicPass(e.target.value)}
                    placeholder="••••••••"
                    className="input"
                  />
                </div>
                {loginError && (
                  <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
                    {loginError}
                  </p>
                )}
                <div className="flex items-center justify-between text-xs text-graphite/60">
                  <label className="flex items-center gap-2"><input type="checkbox" defaultChecked />Recordar mi sesión</label>
                  <button type="button" onClick={() => setTab("alta")} className="text-amber font-semibold hover:underline">¿No tienes cuenta? Solicitar alta</button>
                </div>
                <button type="submit" className="btn btn-primary w-full justify-center">
                  <Lock className="w-4 h-4" />Entrar al área privada
                </button>
              </form>
            )
          )}

          {tab === "alta" && (
            registered ? (
              <div className="py-6 text-center space-y-4">
                <span className="w-14 h-14 rounded-2xl bg-emerald-500 text-white grid place-items-center mx-auto"><Check className="w-7 h-7" /></span>
                <h3 className="font-display text-2xl">Solicitud de alta recibida</h3>
                <p className="text-graphite/60 text-sm max-w-md mx-auto">
                  Tu solicitud se ha remitido a <strong>{activeLab.email}</strong> (TCD {activeLab.city}). Una vez aprobada por el laboratorio, podrás prescribir y consultar las tarifas privadas con el mismo acceso.
                </p>
              </div>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget;
                  const data = new FormData(form);
                  const firstName = String(data.get("firstName") || "").trim();
                  const lastName = String(data.get("lastName") || "").trim();
                  const doctorFull = `${firstName} ${lastName}`.trim();
                  const occ = occupation === "Otros" ? `Otros: ${String(data.get("occupationOther") || "").trim()}` : occupation;
                  const profile = {
                    clinic: String(data.get("clinic") || "").trim(),
                    doctor: doctorFull,
                    firstName,
                    lastName,
                    occupation: occ,
                    address: String(data.get("address") || "").trim(),
                    postalCode: String(data.get("postalCode") || "").trim(),
                    city: String(data.get("city") || "").trim(),
                    province: String(data.get("province") || "").trim(),
                    phone: String(data.get("phone") || "").trim(),
                    colegiado: String(data.get("colegiado") || "").trim(),
                    email: String(data.get("email") || "").trim(),
                    lab: selectedCity,
                  };
                  try {
                    localStorage.setItem("tcd_clinic_profile_v1", JSON.stringify(profile));
                  } catch {}
                  try {
                    await fetch("/api/clinics", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        website: String(data.get("website") || ""),
                        clinic: profile.clinic || doctorFull,
                        doctor: doctorFull,
                        dni: occ,
                        colegiado: profile.colegiado,
                        email: profile.email,
                        lab: selectedCity,
                      }),
                    });
                  } catch {}
                  setRegistered(true);
                }}
                className="space-y-4"
              >
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                <div>
                  <h3 className="font-display text-2xl">Registro de nueva clínica</h3>
                  <p className="text-graphite/60 text-sm mt-1">Exclusivo para profesionales. Las tarifas se desbloquean tras validación del administrador.</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="block text-xs font-semibold mb-1">Nombre *</label><input required name="firstName" className="input" placeholder="Nombre" /></div>
                  <div><label className="block text-xs font-semibold mb-1">Apellidos *</label><input required name="lastName" className="input" placeholder="Apellidos" /></div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold mb-1">Ocupación *</label>
                    <select
                      name="occupation"
                      value={occupation}
                      onChange={(e) => setOccupation(e.target.value)}
                      className="input"
                    >
                      <option value="Ortodoncista">Ortodoncista</option>
                      <option value="Odontólogo">Odontólogo</option>
                      <option value="Neumólogo">Neumólogo</option>
                      <option value="Cirujano maxilofacial">Cirujano maxilofacial</option>
                      <option value="Otros">Otros (especificar)</option>
                    </select>
                  </div>
                  {occupation === "Otros" && (
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold mb-1">Especificar ocupación *</label>
                      <input required name="occupationOther" className="input" placeholder="Indica tu especialidad u ocupación" />
                    </div>
                  )}
                  <div className="sm:col-span-2"><label className="block text-xs font-semibold mb-1">Nombre de la clínica *</label><input required name="clinic" className="input" placeholder="Nombre de la clínica dental" /></div>
                  <div className="sm:col-span-2"><label className="block text-xs font-semibold mb-1">Dirección *</label><input required name="address" className="input" placeholder="Calle, número, piso..." /></div>
                  <div><label className="block text-xs font-semibold mb-1">Código postal *</label><input required name="postalCode" className="input" placeholder="39001" /></div>
                  <div><label className="block text-xs font-semibold mb-1">Ciudad *</label><input required name="city" className="input" placeholder="Santander" /></div>
                  <div><label className="block text-xs font-semibold mb-1">Provincia *</label><input required name="province" className="input" placeholder="Cantabria" /></div>
                  <div><label className="block text-xs font-semibold mb-1">Teléfono *</label><input required name="phone" type="tel" className="input" placeholder="+34 600 000 000" /></div>
                  <div><label className="block text-xs font-semibold mb-1">Número de colegiado *</label><input required name="colegiado" className="input" placeholder="Ej. 39001234" /></div>
                  <div><label className="block text-xs font-semibold mb-1">Correo profesional *</label><input required name="email" type="email" className="input" placeholder="doctor@clinica.com" /></div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold mb-1">Laboratorio asignado</label>
                    <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value as "santander" | "las-palmas")} className="input">
                      <option value="santander">TCD Santander (Península y Europa)</option>
                      <option value="las-palmas">TCD Las Palmas (Canarias)</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary w-full justify-center">Solicitar alta y acceso a tarifas<Arrow /></button>
              </form>
            )
          )}
        </div>

        {/* Contacto directo de la sede elegida */}
        <aside className="card-dark rounded-[28px] p-7 space-y-5">
          <p className="tag text-amber">Tu laboratorio seleccionado</p>
          <h3 className="font-display text-white text-3xl">TCD {activeLab.city}</h3>
          <p className="text-white/60 text-sm">{activeLab.address}</p>
          <div className="space-y-1 text-sm text-white/70">
            {activeLab.hours.map(([d, h]) => (
              <p key={d}><span className="text-white/40">{d}:</span> {h}</p>
            ))}
          </div>
          <div className="pt-4 border-t border-white/10 grid gap-2.5">
            <a href={`tel:${activeLab.phone.replace(/\s/g, "")}`} suppressHydrationWarning className="btn btn-ghost-dark justify-center text-sm"><Phone /><span suppressHydrationWarning>{activeLab.phone}</span></a>
            <a href={`https://wa.me/${activeLab.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn justify-center text-sm bg-[#25D366] text-white"><WhatsApp />WhatsApp directo {activeLab.city}</a>
            <Link href="/enviar-caso?tipo=recogida" className="btn btn-ghost-dark justify-center text-sm"><Truck className="w-4 h-4" />Solicitar recogida gratuita</Link>
          </div>
        </aside>
      </div>

      {/* Tarifario completo a ancho completo solo cuando la clínica está aprobada */}
      {loggedIn && isApproved && <TarifarioView />}
    </div>
  );
}

export default function AccesoPage() {
  return (
    <section className="bg-graphite text-white py-16 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-tech opacity-50" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="tag text-amber">Área de clientes y plataformas</p>
          <h1 className="font-display text-4xl lg:text-5xl mt-3 leading-[1.05]">Portal de clínicas TCD</h1>
          <p className="text-white/60 mt-3">Unificamos tus plataformas digitales, hoja de prescripción, tarifas validadas y contacto directo con Santander y Las Palmas.</p>
        </div>
        <Suspense fallback={<div className="card-dark rounded-3xl p-12 text-center">Cargando portal…</div>}>
          <PortalContent />
        </Suspense>
      </div>
    </section>
  );
}
