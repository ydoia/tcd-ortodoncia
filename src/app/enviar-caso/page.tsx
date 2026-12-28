"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PRODUCTS, LABS, PLATFORMS } from "@/lib/data";
import { CLINIC_SESSION_KEY } from "@/lib/tarifas";
import { Upload, Check, Arrow, Truck, WhatsApp, File, Phone, MailIcon } from "@/components/Icons";

const PRESCRIPTION_CHECKS: Record<string, string[]> = {
  "Retención": [
    "Placa de retención Superior",
    "Placa de retención Inferior",
    "Retención transparente Superior",
    "Retención transparente Inferior",
    "6×6 Arco lingual Sinterizado sup.",
    "6×6 Arco lingual Alambre sup.",
    "6×6 Arco lingual Sinterizado inf.",
    "6×6 Arco lingual Alambre inf.",
    "3×3 Arco lingual Sinterizado sup.",
    "3×3 Arco lingual Alambre sup.",
    "3×3 Arco lingual Sinterizado inf.",
    "3×3 Arco lingual Alambre inf.",
    "Mantenedor de espacio Sinterizado",
    "Mantenedor de espacio Alambre",
  ],
  "Funcional": ["Bionator", "Twin Block", "Teuscher", "Harvold-Woodside"],
  "Expansión": ["Placa de expansión Superior", "Placa de expansión Inferior", "Bi-hélix", "Quad-Hélix"],
  "Anclaje": [
    "Botón de Nance Sinterizado",
    "Botón de Nance Alambre",
    "Barra Transpalatina Goshgarian Sinterizado",
    "Barra Transpalatina Goshgarian Alambre",
    "Nance-Goshgarian Sinterizado",
    "Nance-Goshgarian Alambre",
  ],
  "Cementado Indirecto": [
    "Posicionamiento Brackets (1 arcada)",
    "Posicionamiento Brackets (2 arcadas)",
    "Diseño de IBT (1 arcada)",
    "Diseño de IBT (2 arcadas)",
    "Impresión IBT (1 arcada)",
    "Impresión IBT (2 arcadas)",
  ],
  "Férulas": [
    "Férula oclusal Nylon Superior",
    "Férula oclusal Nylon Inferior",
    "Férula blanqueamiento Superior",
    "Férula blanqueamiento Inferior",
  ],
  "Disyunción": ["Expansor Rápido Hyrax embandado", "Disyuntor McNamara", "RPE inferior", "Haas"],
  "Modelos": ["Modelos de estudio", "Duplicado de modelos", "Modelos en forma de herradura", "Modelos zocalados"],
  "Sagital": ["Péndulo de Hilgers", "Pendex", "Distal Jet", "Distalizador Fast Back", "Distalizador First Class"],
  "Bandas": [
    "Bandas sinterizadas",
    "Bandas de chapa",
    "Añadir tubos vestibulares",
    "Añadir cajetines linguales",
    "Añadir ganchos",
  ],
  "Alineadores": ["Alineadores 4D SMA", "P.A.D. Superior", "P.A.D. Inferior"],
  "MARPE": [
    "2 Micros",
    "4 Micros",
    "Férula Posicionadora Termoplástica",
    "Férula Posicionadora Impresa",
    "Férula Quirúrgica con guía de inserción",
  ],
  "Apnea / D.A.M.A.-2 ®": ["D.A.M.A.-2 ® Nylon médico", "DDBG regulable en protrusión", "Registro de avance incluido"],
  "Otros": ["Otros aparatos / Diseño a medida"],
};

const PRESCRIPTION_FAMILIES = Object.keys(PRESCRIPTION_CHECKS);

function WizardContent() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("aparato") || "";
  const initialMode = searchParams.get("tipo") === "recogida" ? "recogida" : "digital";

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [mode, setMode] = useState<"digital" | "recogida">(initialMode);
  const [lab, setLab] = useState<string>("santander");
  const [pickupCity, setPickupCity] = useState<"santander" | "las-palmas">("santander");

  // Datos clínica (Paso 2)
  const todayIso = new Date().toISOString().slice(0, 10);
  const [clinic, setClinic] = useState("");
  const [doctor, setDoctor] = useState("");
  const [address, setAddress] = useState("");
  const [colegiado, setColegiado] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [sendDate, setSendDate] = useState(todayIso);

  type FavoriteClinic = {
    id: string;
    clinic: string;
    doctor: string;
    address: string;
    phone: string;
    email: string;
    colegiado: string;
  };
  const [favorites, setFavorites] = useState<FavoriteClinic[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [favMessage, setFavMessage] = useState<string | null>(null);

  // Datos paciente, prescripción y archivos (Paso 3)
  const [patient, setPatient] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [filledBy, setFilledBy] = useState("");
  const [family, setFamily] = useState<string>("MARPE");
  const [selectedChecks, setSelectedChecks] = useState<string[]>([]);
  const [otherAppliances, setOtherAppliances] = useState<string>(initialProduct || "");
  const [orderComment, setOrderComment] = useState<string>("");
  const [doctorPrefs, setDoctorPrefs] = useState("");
  const [files, setFiles] = useState<string[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleCheck = (opt: string) => {
    setSelectedChecks((prev) => (prev.includes(opt) ? prev.filter((x) => x !== opt) : [...prev, opt]));
  };

  // Autorellenar datos de clínica desde perfil registrado + sesión + cargar favoritas
  useEffect(() => {
    try {
      const profileRaw = localStorage.getItem("tcd_clinic_profile_v1");
      if (profileRaw) {
        const p = JSON.parse(profileRaw);
        if (p?.clinic) setClinic(p.clinic);
        if (p?.doctor) setDoctor(p.doctor);
        const fullAddr = [p?.address, p?.postalCode, p?.city, p?.province].filter(Boolean).join(", ");
        if (fullAddr) setAddress(fullAddr);
        if (p?.phone) setPhone(p.phone);
        if (p?.email) setEmail(p.email);
        if (p?.colegiado) setColegiado(p.colegiado);
        if (p?.lab === "santander" || p?.lab === "las-palmas") setLab(p.lab);
      }
      const saved = sessionStorage.getItem(CLINIC_SESSION_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.email) setEmail((prev) => prev || parsed.email);
        if (parsed?.city === "santander" || parsed?.city === "las-palmas") setLab(parsed.city);
      }
      const favRaw = localStorage.getItem("tcd_favorite_clinics_v1");
      if (favRaw) {
        const parsedFavs = JSON.parse(favRaw);
        if (Array.isArray(parsedFavs)) setFavorites(parsedFavs);
      }
    } catch {}
  }, []);

  const addCurrentToFavorites = () => {
    if (!clinic.trim()) {
      setFavMessage("Escribe primero el nombre de la clínica para guardarla.");
      setTimeout(() => setFavMessage(null), 2500);
      return;
    }
    const entry: FavoriteClinic = {
      id: `fav-${Date.now()}`,
      clinic: clinic.trim(),
      doctor: doctor.trim(),
      address: address.trim(),
      phone: phone.trim(),
      email: email.trim(),
      colegiado: colegiado.trim(),
    };
    const next = [entry, ...favorites.filter((f) => f.clinic.toLowerCase() !== entry.clinic.toLowerCase())];
    setFavorites(next);
    try {
      localStorage.setItem("tcd_favorite_clinics_v1", JSON.stringify(next));
    } catch {}
    setFavMessage(`"${entry.clinic}" añadida a favoritas.`);
    setTimeout(() => setFavMessage(null), 2500);
  };

  const applyFavorite = (fav: FavoriteClinic) => {
    setClinic(fav.clinic);
    setDoctor(fav.doctor);
    setAddress(fav.address);
    setPhone(fav.phone);
    setEmail(fav.email);
    setColegiado(fav.colegiado);
    setShowFavorites(false);
  };

  const removeFavorite = (id: string) => {
    const next = favorites.filter((f) => f.id !== id);
    setFavorites(next);
    try {
      localStorage.setItem("tcd_favorite_clinics_v1", JSON.stringify(next));
    } catch {}
  };

  const selectedLab = LABS.find((l) => l.id === lab) || LABS[0];
  const pickupLab = LABS.find((l) => l.id === pickupCity) || LABS[0];
  const pickupLabel = `TCD ${pickupLab.city}`;

  const reqFilesHint = "Arcada superior, inferior, mordida, fotografías y CBCT/DICOM si aplica.";

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setFileError(null);
    const allowed = [".stl", ".ply", ".obj", ".dcm", ".dicom", ".zip", ".pdf", ".jpg", ".jpeg", ".png"];
    const validNames: string[] = [];
    for (const f of Array.from(e.target.files)) {
      const safe = f.name.replace(/[/\\?%*:|"<>]/g, "_").replace(/\.\.+/g, ".").trim();
      const lower = safe.toLowerCase();
      if (!allowed.some((ext) => lower.endsWith(ext))) {
        setFileError(`Formato no permitido (${f.name}). Solo STL, PLY, OBJ, DICOM, ZIP, PDF o imágenes.`);
        continue;
      }
      if (f.size > 50 * 1024 * 1024) {
        setFileError(`El archivo ${f.name} supera el límite de 50 MB.`);
        continue;
      }
      validNames.push(safe);
    }
    if (validNames.length > 0) setFiles((prev) => [...prev, ...validNames]);
  };

  if (submitted) {
    const summaryProduct = otherAppliances.trim() || family;
    const emailSubject = encodeURIComponent(`Nuevo caso digital · ${patient || "Paciente"} · ${clinic || doctor}`);
    const emailBody = encodeURIComponent(
      `Laboratorio: TCD ${selectedLab.city}\nFecha envío: ${sendDate}\nFecha entrega deseada: ${deliveryDate || "A confirmar"}\nClínica: ${clinic}\nDirección: ${address}\nDoctor/a: ${doctor}${colegiado ? ` (Col. ${colegiado})` : ""}\nTeléfono: ${phone}\nEmail: ${email}\nPaciente / ID: ${patient}\nRellenado por: ${filledBy}\nFamilia: ${family}\nOpciones marcadas: ${selectedChecks.join(", ") || "Ninguna"}\nOtros aparatos: ${otherAppliances || "-"}\nComentario de pedido: ${orderComment || "-"}\nPreferencias fijas: ${doctorPrefs || "-"}\nObservaciones de gestión: ${notes || "-"}\nArchivos: ${files.join(", ") || "Adjuntos en plataforma"}`
    );

    return (
      <div className="bg-white rounded-[28px] p-6 sm:p-10 ring-1 ring-black/5 max-w-3xl mx-auto print:rounded-none print:ring-0 print:p-0 print:max-w-none print:text-[11px] print:leading-tight">
        <div className="text-center print:hidden">
          <span className="w-14 h-14 rounded-2xl bg-emerald-500 text-white grid place-items-center mx-auto">
            <Check className="w-7 h-7" />
          </span>
          <p className="tag text-titanium justify-center mt-4">Prescripción registrada</p>
          <h2 className="font-display text-3xl mt-2">Hemos recibido tu caso</h2>
          <p className="text-graphite/60 mt-2 text-sm max-w-md mx-auto">
            El equipo de <strong>TCD {selectedLab.city}</strong> ({selectedLab.email}) revisará la prescripción de <strong>{patient || "tu paciente"}</strong> y confirmará el plazo con <strong>{clinic || "tu clínica"}</strong>.
          </p>
        </div>

        {/* Hoja resumen imprimible compacta estilo gaveta DIN A4 */}
        <div className="mt-6 print:mt-0 border border-graphite/15 rounded-2xl print:rounded-none p-5 print:p-4 text-left space-y-3 print:space-y-2">
          <div className="flex items-center justify-between border-b-2 border-graphite pb-2.5">
            <div>
              <p className="font-display font-bold text-lg print:text-base tracking-tight">TCD ORTODONCIA · HOJA DE TRABAJO</p>
              <p className="text-xs text-graphite/60">Laboratorio destino: <strong>TCD {selectedLab.city}</strong> ({selectedLab.phone})</p>
            </div>
            <div className="text-right text-xs">
              <p><strong>Envío:</strong> {sendDate}</p>
              <p><strong>Entrega clínica:</strong> {deliveryDate || "Por confirmar"}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs border-b border-graphite/10 pb-2.5">
            <div><span className="text-graphite/55">Clínica:</span> <strong>{clinic || "—"}</strong></div>
            <div><span className="text-graphite/55">Doctor/a:</span> <strong>{doctor || "—"}{colegiado ? ` (Col. ${colegiado})` : ""}</strong></div>
            <div className="col-span-2"><span className="text-graphite/55">Dirección entrega:</span> <strong>{address || "—"}</strong></div>
            <div><span className="text-graphite/55">Teléfono contacto:</span> <strong>{phone || "—"}</strong></div>
            <div><span className="text-graphite/55">Email:</span> <strong>{email || "—"}</strong></div>
            <div><span className="text-graphite/55">Paciente / ID:</span> <strong className="uppercase">{patient || "—"}</strong></div>
            <div><span className="text-graphite/55">Rellenado por:</span> <strong>{filledBy || "—"}</strong></div>
          </div>

          <div className="space-y-1.5 text-xs border-b border-graphite/10 pb-2.5">
            <div><span className="text-graphite/55">Familia de prescripción:</span> <strong>{family}</strong></div>
            {selectedChecks.length > 0 && (
              <div><span className="text-graphite/55">Opciones marcadas:</span> <strong>{selectedChecks.join(" · ")}</strong></div>
            )}
            {otherAppliances.trim() && (
              <div><span className="text-graphite/55">Otros aparatos:</span> <strong>{otherAppliances}</strong></div>
            )}
          </div>

          {orderComment.trim() && (
            <div className="text-xs border-b border-graphite/10 pb-2.5">
              <p className="text-graphite/55 font-semibold uppercase text-[10px] mb-0.5">Comentario de pedido</p>
              <p className="whitespace-pre-wrap text-graphite">{orderComment}</p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-bone/60 print:bg-transparent print:border print:border-graphite/15 rounded-xl print:rounded p-2.5">
              <p className="text-graphite/55 font-semibold uppercase text-[10px] mb-0.5">Preferencias fijas del Doctor/a</p>
              <p className="whitespace-pre-wrap">{doctorPrefs.trim() || "Sin indicaciones adicionales."}</p>
            </div>
            <div className="bg-bone/60 print:bg-transparent print:border print:border-graphite/15 rounded-xl print:rounded p-2.5">
              <p className="text-graphite/55 font-semibold uppercase text-[10px] mb-0.5">Observaciones / Gestión</p>
              <p className="whitespace-pre-wrap">{notes.trim() || "Sin observaciones de gestión."}</p>
            </div>
          </div>

          {files.length > 0 && (
            <div className="text-xs pt-1 border-t border-graphite/10 print:hidden">
              <span className="text-graphite/55">Archivos adjuntos ({files.length}):</span>{" "}
              <span className="font-mono">{files.join(", ")}</span>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="btn bg-graphite text-white hover:bg-graphite/90"
          >
            <File className="w-4 h-4" />Imprimir hoja de trabajo (DIN A4)
          </button>
          <a
            href={`mailto:${selectedLab.email}?subject=${emailSubject}&body=${emailBody}`}
            className="btn btn-primary"
          >
            <MailIcon className="w-4 h-4" />Enviar copia a {selectedLab.email}
          </a>
          <a
            href={`https://wa.me/${selectedLab.whatsapp}?text=${encodeURIComponent(`Hola TCD ${selectedLab.city}, acabo de enviar un caso de ${summaryProduct} para el paciente ${patient} (${clinic || doctor}).`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-[#25D366] text-white hover:brightness-95"
          >
            <WhatsApp />Confirmar por WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[28px] p-6 sm:p-10 lg:p-12 ring-1 ring-black/5">
      {/* Selector de modalidad */}
      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-bone mb-8">
        <button
          type="button"
          onClick={() => setMode("digital")}
          className={`py-3.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${mode === "digital" ? "bg-graphite text-white shadow" : "text-graphite/60 hover:text-graphite"}`}
        >
          <Upload className="w-4 h-4" />Enviar caso digital (STL / DICOM)
        </button>
        <button
          type="button"
          onClick={() => setMode("recogida")}
          className={`py-3.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${mode === "recogida" ? "bg-graphite text-white shadow" : "text-graphite/60 hover:text-graphite"}`}
        >
          <Truck className="w-4 h-4" />Solicitar recogida gratuita
        </button>
      </div>

      {/* MODO RECOGIDA FÍSICA (100 % ANALÓGICO: SOLO SEDE -> WHATSAPP / LLAMAR / EMAIL + PDF) */}
      {mode === "recogida" ? (
        <div className="space-y-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber">Envío físico de modelos (todo analógico)</p>
            <h2 className="font-display text-2xl sm:text-3xl mt-1">1. Selecciona tu laboratorio</h2>
            <p className="text-sm text-graphite/60 mt-2">
              Recogida gratuita en pedidos superiores a 50 €. Para modelos físicos, imprime nuestra hoja de prescripción e inclúyela en la caja de transporte.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {LABS.map((l) => {
              const active = pickupCity === l.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setPickupCity(l.id)}
                  className={`text-left p-6 rounded-2xl border-2 transition-all ${active ? "border-amber bg-amber/10 shadow-sm" : "border-graphite/10 hover:border-graphite/30"}`}
                >
                  <p className="text-xs uppercase tracking-widest text-titanium font-semibold">{l.role}</p>
                  <p className="font-display text-2xl mt-1">TCD {l.city}</p>
                  <p className="text-xs text-graphite/60 mt-2">{l.address}</p>
                  <p className="text-xs font-mono font-medium text-graphite/75 mt-3">{l.email} · {l.phone}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl bg-bone p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-titanium">2. Solicita tu mensajero para {pickupLabel}</p>
              <p className="text-sm text-graphite/65 mt-1">
                Elige cómo prefieres avisarnos para que pasemos a recoger los modelos por tu clínica:
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <a
                href={`https://wa.me/${pickupLab.whatsapp}?text=${encodeURIComponent(`Hola ${pickupLabel}, necesito solicitar una recogida gratuita de modelos físicos en mi clínica.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] text-white text-sm font-semibold whitespace-nowrap hover:brightness-95 transition-all"
              >
                <WhatsApp className="w-4 h-4 shrink-0" />WhatsApp directo
              </a>
              <a
                href={`tel:${pickupLab.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-graphite text-white text-sm font-semibold whitespace-nowrap hover:bg-graphite/90 transition-all"
              >
                <Phone className="w-4 h-4 shrink-0" />{pickupLab.phone.replace("+34 ", "")}
              </a>
              <a
                href={`mailto:${pickupLab.email}?subject=${encodeURIComponent(`Solicitud de recogida gratuita · ${pickupLabel}`)}&body=${encodeURIComponent(`Hola equipo de ${pickupLabel},\n\nSolicitamos recogida gratuita de modelos físicos en:\n- Clínica:\n- Dirección:\n- Horario de recogida:\n- Teléfono de contacto:\n`)}`}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white text-graphite ring-1 ring-black/10 text-sm font-semibold whitespace-nowrap hover:bg-amber/20 transition-all"
              >
                <MailIcon className="w-4 h-4 shrink-0" />Pedir por email
              </a>
            </div>

            <div className="pt-4 border-t border-graphite/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-graphite/65">
              <span>Destino email: <strong className="text-graphite">{pickupLab.email}</strong></span>
              <a
                href="/docs/prescripcion-tcd-ortodoncia.pdf"
                download="Prescripcion_TCD_Ortodoncia.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-graphite underline hover:text-amber"
              >
                <File className="w-3.5 h-3.5" />Descargar hoja de prescripción A4 (PDF)
              </a>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Pasos Digitales (Nuevo orden: 1. Laboratorio -> 2. Datos clínica -> 3. Paciente, prescripción y archivos) */}
          <div className="flex flex-wrap items-center gap-3 mb-8 text-xs font-semibold uppercase tracking-widest">
            {[
              [1, "1. Laboratorio destino"],
              [2, "2. Datos de la clínica"],
              [3, "3. Paciente, prescripción y archivos"],
            ].map(([n, label]) => (
              <button
                key={n}
                type="button"
                onClick={() => setStep(n as 1 | 2 | 3)}
                className={`px-4 py-2 rounded-full transition-colors ${step === n ? "bg-amber text-graphite" : "bg-silver/60 text-graphite/50"}`}
              >
                {label}
              </button>
            ))}
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (step < 3) {
                setStep((s) => (s + 1) as 1 | 2 | 3);
                return;
              }
              try {
                await fetch("/api/cases", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    clinic,
                    doctor,
                    email,
                    address,
                    patient,
                    deliveryDate,
                    product: otherAppliances.trim() || family,
                    orderComment,
                    format: "Digital STL / DICOM",
                    lab,
                    files,
                  }),
                });
              } catch {}
              setSubmitted(true);
            }}
            className="space-y-6"
          >
            {/* PASO 1: LABORATORIO DE DESTINO */}
            {step === 1 && (
              <div className="space-y-4">
                <p className="text-sm text-graphite/60">Selecciona el laboratorio de destino para enrutar tu prescripción y archivos:</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {LABS.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLab(l.id)}
                      className={`text-left p-6 rounded-2xl border-2 transition-all ${lab === l.id ? "border-amber bg-amber/5" : "border-graphite/10 hover:border-graphite/30"}`}
                    >
                      <p className="text-xs uppercase tracking-widest text-titanium font-semibold">{l.role}</p>
                      <p className="font-display text-2xl mt-1">TCD {l.city}</p>
                      <p className="text-xs text-graphite/60 mt-2">{l.address}</p>
                      <p className="text-xs font-mono font-medium text-graphite/75 mt-3">{l.email} · {l.phone}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* PASO 2: DATOS DE LA CLÍNICA */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2 relative">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <label className="block text-sm font-semibold">Nombre de la clínica *</label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={addCurrentToFavorites}
                          className="text-xs font-semibold px-3 py-1 rounded-full bg-bone hover:bg-amber/25 text-graphite transition-colors"
                        >
                          + Añadir a favoritas
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowFavorites((v) => !v)}
                          className="text-xs font-semibold px-3 py-1 rounded-full bg-amber/20 hover:bg-amber text-graphite transition-colors flex items-center gap-1"
                        >
                          <span>★</span> Favoritas {favorites.length > 0 ? `(${favorites.length})` : ""}
                        </button>
                      </div>
                    </div>
                    <input
                      required
                      value={clinic}
                      onChange={(e) => setClinic(e.target.value)}
                      placeholder="Clínica Dental..."
                      className="input"
                    />
                    {favMessage && (
                      <p className="text-xs text-emerald-700 font-medium mt-1.5">{favMessage}</p>
                    )}
                    {showFavorites && (
                      <div className="mt-2 rounded-2xl border border-graphite/15 bg-bone/90 p-3 space-y-2">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-titanium">
                          Clínicas favoritas guardadas (clic para autorrellenar)
                        </p>
                        {favorites.length === 0 ? (
                          <p className="text-xs text-graphite/60">
                            Todavía no tienes clínicas favoritas. Rellena los campos y pulsa «+ Añadir a favoritas».
                          </p>
                        ) : (
                          <div className="space-y-1.5">
                            {favorites.map((fav) => (
                              <div
                                key={fav.id}
                                className="flex items-center justify-between gap-2 bg-white rounded-xl px-3 py-2 border border-graphite/10"
                              >
                                <button
                                  type="button"
                                  onClick={() => applyFavorite(fav)}
                                  className="text-left flex-1 hover:text-amber transition-colors"
                                >
                                  <p className="text-xs font-bold text-graphite">{fav.clinic}</p>
                                  <p className="text-[11px] text-graphite/60">
                                    {[fav.doctor, fav.address, fav.phone].filter(Boolean).join(" · ")}
                                  </p>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removeFavorite(fav.id)}
                                  className="text-xs text-rose-600 hover:underline px-2"
                                  title="Quitar de favoritas"
                                >
                                  ×
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Doctor/a responsable *</label>
                    <input required value={doctor} onChange={(e) => setDoctor(e.target.value)} placeholder="Dr. / Dra. ..." className="input" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Fecha de envío al laboratorio *</label>
                    <input
                      required
                      type="date"
                      min={todayIso}
                      value={sendDate}
                      onChange={(e) => setSendDate(e.target.value)}
                      className="input"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold mb-1.5">Dirección de entrega *</label>
                    <input
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Calle, número, código postal, ciudad y provincia (editable para entregas puntuales)"
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Teléfono de contacto para este caso *</label>
                    <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+34 600 000 000" className="input" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Correo electrónico *</label>
                    <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="clinica@ejemplo.com" className="input" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold mb-1.5">Nº de colegiado</label>
                    <input value={colegiado} onChange={(e) => setColegiado(e.target.value)} placeholder="Ej. 39001234 (opcional si ya estás validado)" className="input" />
                  </div>
                </div>
              </div>
            )}

            {/* PASO 3: DATOS DE PACIENTE, PRESCRIPCIÓN Y ARCHIVOS */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Paciente o identificación *</label>
                    <input required value={patient} onChange={(e) => setPatient(e.target.value)} placeholder="Nombre completo o código" className="input" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Fecha de entrega en clínica *</label>
                    <input required type="date" value={deliveryDate} onChange={(e) => setDeliveryDate(e.target.value)} className="input" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Persona que rellena el documento *</label>
                    <input required value={filledBy} onChange={(e) => setFilledBy(e.target.value)} placeholder="Nombre de quien crea el caso" className="input" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Familia de prescripción</label>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESCRIPTION_FAMILIES.map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFamily(f)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${family === f ? "bg-graphite text-white" : "bg-bone text-graphite/70 hover:text-graphite"}`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>

                  <div className="mt-3 rounded-2xl bg-bone/70 border border-graphite/10 p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold uppercase tracking-wider text-titanium">
                        Opciones de {family}
                      </p>
                      {selectedChecks.length > 0 && (
                        <span className="text-xs font-semibold text-graphite">
                          {selectedChecks.length} marcada{selectedChecks.length === 1 ? "" : "s"}
                        </span>
                      )}
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {(PRESCRIPTION_CHECKS[family] || []).map((opt) => {
                        const checked = selectedChecks.includes(opt);
                        return (
                          <label
                            key={opt}
                            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs cursor-pointer border transition-colors ${
                              checked
                                ? "bg-amber/20 border-amber text-graphite font-semibold"
                                : "bg-white border-graphite/10 text-graphite/75 hover:border-graphite/25"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleCheck(opt)}
                              className="accent-graphite"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Otros aparatos</label>
                    <input
                      value={otherAppliances}
                      onChange={(e) => setOtherAppliances(e.target.value)}
                      placeholder="Indica aquí otros aparatos o diseños específicos no listados arriba..."
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Comentario de pedido</label>
                    <textarea
                      rows={4}
                      value={orderComment}
                      onChange={(e) => setOrderComment(e.target.value)}
                      placeholder="Describe las indicaciones técnicas del aparato, piezas, tornillos, color o cualquier detalle del pedido..."
                      className="input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Archivos clínicos (STL, PLY, OBJ, DICOM, fotografías)</label>
                  <label className="border-2 border-dashed border-graphite/15 hover:border-amber rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors bg-bone/50">
                    <Upload className="w-7 h-7 text-amber mb-2" />
                    <span className="font-medium text-sm">Arrastra tus archivos aquí o haz clic para seleccionarlos</span>
                    <span className="text-xs text-graphite/60 mt-1.5 font-medium">{reqFilesHint}</span>
                    <input type="file" multiple onChange={handleFileChange} className="hidden" />
                  </label>
                  {fileError && (
                    <p className="mt-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
                      {fileError}
                    </p>
                  )}
                  {files.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {files.map((f, i) => (
                        <span key={`${f}-${i}`} className="inline-flex items-center gap-1.5 text-xs bg-silver pl-3 pr-2 py-1.5 rounded-full">
                          <File className="w-3.5 h-3.5" />
                          <span>{f}</span>
                          <button
                            type="button"
                            onClick={() => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
                            aria-label={`Eliminar ${f}`}
                            className="ml-1 w-4 h-4 rounded-full bg-graphite/15 hover:bg-rose-600 hover:text-white grid place-items-center text-[11px] leading-none transition-colors"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Preferencias fijas del Doctor/a</label>
                    <textarea
                      rows={3}
                      value={doctorPrefs}
                      onChange={(e) => setDoctorPrefs(e.target.value)}
                      placeholder="Ej.: Soldar siempre tubos en todos los aparatos fijos, bandas sinterizadas siempre que se pueda..."
                      className="input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1.5">Observaciones / anotaciones adicionales</label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ej.: Entregar el viernes antes de las 14:00, luego clínica cerrada."
                      className="input"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-graphite/75 cursor-pointer pt-1">
                  <input required type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-0.5" />
                  <span>
                    <strong>Confirmación y firma de prescripción:</strong> Certifico como facultativo/clínica responsable que los datos y archivos enviados corresponden a una prescripción médica oficial y acepto las condiciones y Política de Privacidad de <strong>{selectedLab.legalEntity}</strong> (TCD {selectedLab.city}).
                  </span>
                </label>
              </div>
            )}

            <div className="pt-4 flex items-center justify-between gap-4 border-t border-graphite/10">
              {step > 1 ? (
                <button type="button" onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)} className="btn btn-ghost">
                  Atrás
                </button>
              ) : <span />}
              <button type="submit" className="btn btn-primary">
                {step < 3 ? "Continuar" : "Enviar caso al laboratorio"}
                <Arrow />
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
}

export default function EnviarCasoPage() {
  return (
    <section className="bg-bone py-16 lg:py-24 print:bg-white print:py-0">
      <div className="max-w-5xl mx-auto px-6 print:px-0 print:max-w-none">
        <div className="mb-10 print:hidden">
          <p className="tag text-titanium">Prescripción y envío de casos</p>
          <h1 className="font-display text-4xl lg:text-5xl mt-3 leading-[1.05]">Enviar caso a TCD Ortodoncia</h1>
          <p className="text-graphite/60 mt-3 max-w-2xl">
            Elige envío digital (STL / DICOM) o recogida física gratuita de modelos en Península y Canarias.
          </p>
        </div>
        <Suspense fallback={<div className="bg-white rounded-[28px] p-12 text-center">Cargando formulario…</div>}>
          <WizardContent />
        </Suspense>
      </div>
    </section>
  );
}
