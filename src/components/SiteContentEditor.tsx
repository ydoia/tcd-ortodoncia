"use client";
import { useState, useEffect } from "react";
import { SOLUTIONS } from "@/lib/data";
import { LEGAL_PAGES } from "@/lib/legal";
import {
  DEFAULT_SITE_CONFIG,
  SITE_CONFIG_STORAGE_KEY,
  mergeSiteConfig,
  type SiteConfig,
} from "@/lib/siteConfig";

export type ContentTab =
  | "general"
  | "home"
  | "soluciones"
  | "laboratorios"
  | "nosotros"
  | "flujo"
  | "catalogo"
  | "legal";

interface Props {
  initialTab?: ContentTab;
  onToast: (msg: string) => void;
}

const TABS: { id: ContentTab; label: string; previewHref: string }[] = [
  { id: "general", label: "Marca, Menú y Footer", previewHref: "/" },
  { id: "home", label: "Portada (Home)", previewHref: "/" },
  { id: "soluciones", label: "Soluciones (7)", previewHref: "/soluciones" },
  { id: "laboratorios", label: "Laboratorios", previewHref: "/laboratorios" },
  { id: "nosotros", label: "Nosotros", previewHref: "/nosotros" },
  { id: "flujo", label: "Flujo Digital", previewHref: "/flujo-digital" },
  { id: "catalogo", label: "Catálogo", previewHref: "/catalogo" },
  { id: "legal", label: "Textos Legales", previewHref: "/legal/aviso-legal" },
];

function compressImageToDataUrl(file: File, maxWidth = 960): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("No se pudo leer el archivo."));
    reader.onload = () => {
      const src = String(reader.result || "");
      if (file.type === "image/svg+xml" || file.size < 80_000) {
        resolve(src);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(src);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.onerror = () => resolve(src);
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

function ImageField({
  label,
  value,
  fallback,
  onChange,
  onReset,
  onUploaded,
}: {
  label: string;
  value: string;
  fallback?: string;
  onChange: (next: string) => void;
  onReset?: () => void;
  onUploaded?: (next: string) => void;
}) {
  const preview = value || fallback || "";
  return (
    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center gap-3.5">
      {preview && (
        <img
          src={preview}
          alt={label}
          className="w-24 h-16 rounded-lg object-cover ring-1 ring-black/10 shrink-0 bg-white"
        />
      )}
      <div className="flex-1 min-w-0 space-y-1.5">
        <p className="text-xs font-semibold text-slate-700">{label}</p>
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={value.startsWith("data:") ? "(Imagen subida y lista)" : value}
            readOnly={value.startsWith("data:")}
            onChange={(e) => onChange(e.target.value)}
            placeholder={fallback || "URL de imagen o sube archivo..."}
            className="input !py-1.5 text-xs flex-1 min-w-[160px] bg-white"
          />
          <label className="px-3 py-1.5 rounded-lg bg-graphite text-white text-xs font-semibold cursor-pointer hover:bg-amber hover:text-graphite transition-colors shrink-0">
            Subir foto
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (!f) return;
                try {
                  const dataUrl = await compressImageToDataUrl(f);
                  onChange(dataUrl);
                  onUploaded?.(dataUrl);
                } catch {}
              }}
            />
          </label>
          {onReset && value && value !== fallback && (
            <button
              type="button"
              onClick={onReset}
              className="text-xs text-rose-600 hover:underline px-1"
            >
              Original
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SiteContentEditor({ initialTab = "general", onToast }: Props) {
  const [tab, setTab] = useState<ContentTab>(initialTab);
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [selectedSolSlug, setSelectedSolSlug] = useState<string>(SOLUTIONS[0].slug);
  const [saving, setSaving] = useState(false);
  const [newScanner, setNewScanner] = useState("");

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SITE_CONFIG_STORAGE_KEY);
      if (saved) setConfig(mergeSiteConfig(JSON.parse(saved)));
    } catch {}

    fetch("/api/site-config")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.ok && d.config && Object.keys(d.config).length > 0) {
          setConfig(mergeSiteConfig(d.config));
        }
      })
      .catch(() => {});
  }, []);

  const persistConfig = async (next: SiteConfig, okMsg = "Cambios guardados y aplicados en toda la web.") => {
    setSaving(true);
    let storedLocal = true;
    try {
      localStorage.setItem(SITE_CONFIG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      storedLocal = false;
    }
    try {
      const res = await fetch("/api/site-config", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      if (!res.ok) throw new Error();
      onToast(
        storedLocal
          ? okMsg
          : "Guardado en servidor. La imagen es muy pesada para el caché local de este navegador."
      );
    } catch {
      onToast(
        storedLocal
          ? "Guardado en este navegador. Pulsa Guardar de nuevo si no ves el cambio en otro dispositivo."
          : "La imagen es demasiado grande para guardarse. Prueba con una foto más ligera (JPG/WebP)."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async () => {
    await persistConfig(config);
  };

  const handleResetAll = () => {
    if (!window.confirm("¿Restaurar TODOS los textos y fotos de la web a los valores originales de fábrica?")) return;
    setConfig(DEFAULT_SITE_CONFIG);
    try {
      localStorage.setItem(SITE_CONFIG_STORAGE_KEY, JSON.stringify(DEFAULT_SITE_CONFIG));
    } catch {}
    fetch("/api/site-config", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(DEFAULT_SITE_CONFIG),
    }).catch(() => {});
    onToast("Todos los contenidos han sido restaurados a los valores originales.");
  };

  const activeTabInfo = TABS.find((t) => t.id === tab) || TABS[0];

  const baseSol = SOLUTIONS.find((s) => s.slug === selectedSolSlug) || SOLUTIONS[0];
  const solOv = config.solutions[selectedSolSlug] || {};

  const patchSol = (patch: Partial<SiteConfig["solutions"][string]>) => {
    setConfig((c) => ({
      ...c,
      solutions: {
        ...c.solutions,
        [selectedSolSlug]: { ...(c.solutions[selectedSolSlug] || {}), ...patch },
      },
    }));
  };

  return (
    <div className="max-w-5xl space-y-6">
      {/* Barra superior de acciones y pestañas */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-graphite">Gestor Integral de Contenidos Web</h2>
            <p className="text-xs text-slate-500">
              Edita textos, cifras, menú, fotos, soluciones, sedes, testimonios, FAQs y legales de toda la web sin tocar código.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={activeTabInfo.previewHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
            >
              Ver página ↗
            </a>
            <button
              type="button"
              onClick={handleResetAll}
              className="px-3.5 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold transition-colors"
            >
              Restaurar fábrica
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="btn btn-primary !py-2 !px-5 text-xs"
            >
              {saving ? "Guardando..." : "Guardar cambios en la web"}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                tab === t.id
                  ? "bg-graphite text-white shadow-xs"
                  : "bg-slate-50 border border-slate-200/70 text-slate-600 hover:bg-slate-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. MARCA, MENÚ Y FOOTER */}
      {tab === "general" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-5">
            <h3 className="font-display text-base font-semibold">Identidad y barra superior</h3>
            <ImageField
              label="Logo corporativo personalizado (déjalo vacío para mantener el logo oficial TCD)"
              value={config.logoUrl}
              onChange={(v) => setConfig((c) => ({ ...c, logoUrl: v }))}
              onUploaded={(v) => {
                const next = { ...config, logoUrl: v };
                setConfig(next);
                void persistConfig(next, "Logo guardado automáticamente.");
              }}
              onReset={() => {
                const next = { ...config, logoUrl: "" };
                setConfig(next);
                void persistConfig(next, "Logo restaurado.");
              }}
            />
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">Aviso barra superior (junto a los teléfonos)</label>
              <input
                value={config.topBarNotice}
                onChange={(e) => setConfig((c) => ({ ...c, topBarNotice: e.target.value }))}
                className="input text-sm"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div>
              <h3 className="font-display text-base font-semibold">Etiquetas del menú principal y botones</h3>
              <p className="text-xs text-slate-500 mt-0.5">Por ejemplo, cambia «Catálogo» por «Listado» y se actualizará en el menú, móvil y pie de página.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {(
                [
                  ["soluciones", "Pestaña Soluciones"],
                  ["catalogo", "Pestaña Catálogo"],
                  ["flujoDigital", "Pestaña Flujo digital"],
                  ["laboratorios", "Pestaña Laboratorios"],
                  ["formacion", "Pestaña Formación"],
                  ["nosotros", "Pestaña Nosotros"],
                  ["acceso", "Botón Acceso clínicas"],
                  ["enviarCaso", "Botón Enviar caso"],
                ] as const
              ).map(([k, lbl]) => (
                <div key={k}>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">{lbl}</label>
                  <input
                    value={config.navLabels[k]}
                    onChange={(e) =>
                      setConfig((c) => ({ ...c, navLabels: { ...c.navLabels, [k]: e.target.value } }))
                    }
                    className="input !py-2 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-display text-base font-semibold">Pie de página (Footer) y Redes Sociales</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Titular CTA pre-footer</label>
                <input
                  value={config.footer.preTitle}
                  onChange={(e) => setConfig((c) => ({ ...c, footer: { ...c.footer, preTitle: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Subtítulo CTA pre-footer</label>
                <input
                  value={config.footer.preSubtitle}
                  onChange={(e) => setConfig((c) => ({ ...c, footer: { ...c.footer, preSubtitle: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Descripción corporativa del footer</label>
                <textarea
                  rows={2}
                  value={config.footer.brandDesc}
                  onChange={(e) => setConfig((c) => ({ ...c, footer: { ...c.footer, brandDesc: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Texto de Copyright</label>
                <input
                  value={config.footer.copyright}
                  onChange={(e) => setConfig((c) => ({ ...c, footer: { ...c.footer, copyright: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              {(
                [
                  ["linkedin", "URL LinkedIn"],
                  ["facebook", "URL Facebook"],
                  ["youtube", "URL YouTube"],
                  ["vimeo", "URL Vimeo"],
                ] as const
              ).map(([k, lbl]) => (
                <div key={k}>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">{lbl}</label>
                  <input
                    value={config.footer[k]}
                    onChange={(e) => setConfig((c) => ({ ...c, footer: { ...c.footer, [k]: e.target.value } }))}
                    className="input !py-2 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. PORTADA (HOME) */}
      {tab === "home" && (
        <div className="space-y-6">
          {/* Hero */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-display text-base font-semibold">Portada Principal (Hero)</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Etiqueta superior</label>
                <input
                  value={config.hero.tag}
                  onChange={(e) => setConfig((c) => ({ ...c, hero: { ...c.hero, tag: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Titular línea 1 (blanco)</label>
                <input
                  value={config.hero.titleLine1}
                  onChange={(e) => setConfig((c) => ({ ...c, hero: { ...c.hero, titleLine1: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Titular línea 2 (dorado destacado)</label>
                <input
                  value={config.hero.titleHighlight}
                  onChange={(e) => setConfig((c) => ({ ...c, hero: { ...c.hero, titleHighlight: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Párrafo introductorio</label>
                <textarea
                  rows={3}
                  value={config.hero.subtitle}
                  onChange={(e) => setConfig((c) => ({ ...c, hero: { ...c.hero, subtitle: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Botón principal</label>
                <input
                  value={config.hero.primaryCta}
                  onChange={(e) => setConfig((c) => ({ ...c, hero: { ...c.hero, primaryCta: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Botón secundario</label>
                <input
                  value={config.hero.secondaryCta}
                  onChange={(e) => setConfig((c) => ({ ...c, hero: { ...c.hero, secondaryCta: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Pie de foto tarjeta</label>
                <input
                  value={config.hero.cardCaption}
                  onChange={(e) => setConfig((c) => ({ ...c, hero: { ...c.hero, cardCaption: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Tiempo tarjeta flotante</label>
                <input
                  value={config.hero.productionTime}
                  onChange={(e) => setConfig((c) => ({ ...c, hero: { ...c.hero, productionTime: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div className="sm:col-span-2 grid sm:grid-cols-3 gap-3">
                {(["badge1", "badge2", "badge3"] as const).map((b, i) => (
                  <div key={b}>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Destacado {i + 1}</label>
                    <input
                      value={config.hero[b]}
                      onChange={(e) => setConfig((c) => ({ ...c, hero: { ...c.hero, [b]: e.target.value } }))}
                      className="input !py-1.5 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
            <ImageField
              label="Foto principal de la portada"
              value={config.hero.image}
              fallback={DEFAULT_SITE_CONFIG.hero.image}
              onChange={(v) => setConfig((c) => ({ ...c, hero: { ...c.hero, image: v } }))}
              onUploaded={(v) => {
                const next = { ...config, hero: { ...config.hero, image: v } };
                setConfig(next);
                void persistConfig(next, "Foto de portada guardada automáticamente.");
              }}
              onReset={() => {
                const next = { ...config, hero: { ...config.hero, image: DEFAULT_SITE_CONFIG.hero.image } };
                setConfig(next);
                void persistConfig(next, "Foto de portada restaurada.");
              }}
            />
          </div>

          {/* 4 Estadísticas / Cifras */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div>
              <h3 className="font-display text-base font-semibold">Cifras clave (Portada y Nosotros)</h3>
              <p className="text-xs text-slate-500 mt-0.5">Cambia aquí por ejemplo «4» por «7» países con clínicas cliente, años de experiencia u horas.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {config.stats.map((st, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 grid grid-cols-[90px_70px_1fr] gap-2.5 items-end">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Número</label>
                    <input
                      type="number"
                      value={st.value}
                      onChange={(e) => {
                        const next = config.stats.map((x, i) => (i === idx ? { ...x, value: Number(e.target.value) || 0 } : x));
                        setConfig((c) => ({ ...c, stats: next }));
                      }}
                      className="input !py-1.5 text-xs bg-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Sufijo</label>
                    <input
                      value={st.suffix}
                      onChange={(e) => {
                        const next = config.stats.map((x, i) => (i === idx ? { ...x, suffix: e.target.value } : x));
                        setConfig((c) => ({ ...c, stats: next }));
                      }}
                      placeholder="+ / h"
                      className="input !py-1.5 text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">Etiqueta</label>
                    <input
                      value={st.label}
                      onChange={(e) => {
                        const next = config.stats.map((x, i) => (i === idx ? { ...x, label: e.target.value } : x));
                        setConfig((c) => ({ ...c, stats: next }));
                      }}
                      className="input !py-1.5 text-xs bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Por qué TCD */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-display text-base font-semibold">Sección «Por qué TCD» (Ventajas y foto)</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Titular</label>
                <input
                  value={config.advantages.title}
                  onChange={(e) => setConfig((c) => ({ ...c, advantages: { ...c.advantages, title: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Etiqueta</label>
                <input
                  value={config.advantages.tag}
                  onChange={(e) => setConfig((c) => ({ ...c, advantages: { ...c.advantages, tag: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Descripción</label>
                <textarea
                  rows={2}
                  value={config.advantages.subtitle}
                  onChange={(e) => setConfig((c) => ({ ...c, advantages: { ...c.advantages, subtitle: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
            </div>
            <ImageField
              label="Foto de la sección Por qué TCD"
              value={config.advantages.image}
              fallback={DEFAULT_SITE_CONFIG.advantages.image}
              onChange={(v) => setConfig((c) => ({ ...c, advantages: { ...c.advantages, image: v } }))}
              onUploaded={(v) => {
                const next = { ...config, advantages: { ...config.advantages, image: v } };
                setConfig(next);
                void persistConfig(next, "Foto de Por qué TCD guardada automáticamente.");
              }}
              onReset={() => {
                const next = { ...config, advantages: { ...config.advantages, image: DEFAULT_SITE_CONFIG.advantages.image } };
                setConfig(next);
                void persistConfig(next, "Foto de Por qué TCD restaurada.");
              }}
            />
            <div className="grid sm:grid-cols-2 gap-3">
              {config.advantages.items.map((it, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2">
                  <input
                    value={it.t}
                    onChange={(e) => {
                      const items = config.advantages.items.map((x, i) => (i === idx ? { ...x, t: e.target.value } : x));
                      setConfig((c) => ({ ...c, advantages: { ...c.advantages, items } }));
                    }}
                    className="input !py-1.5 text-xs font-semibold bg-white"
                  />
                  <input
                    value={it.d}
                    onChange={(e) => {
                      const items = config.advantages.items.map((x, i) => (i === idx ? { ...x, d: e.target.value } : x));
                      setConfig((c) => ({ ...c, advantages: { ...c.advantages, items } }));
                    }}
                    className="input !py-1.5 text-xs bg-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bloque Apnea DAMA */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-display text-base font-semibold">Bloque destacado Apnea (D.A.M.A. TCD®)</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Titular</label>
                <input
                  value={config.damaFeature.title}
                  onChange={(e) => setConfig((c) => ({ ...c, damaFeature: { ...c.damaFeature, title: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Título tarjeta patente</label>
                <input
                  value={config.damaFeature.patentTitle}
                  onChange={(e) => setConfig((c) => ({ ...c, damaFeature: { ...c.damaFeature, patentTitle: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Texto descriptivo</label>
                <textarea
                  rows={2}
                  value={config.damaFeature.subtitle}
                  onChange={(e) => setConfig((c) => ({ ...c, damaFeature: { ...c.damaFeature, subtitle: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
            </div>
            <ImageField
              label="Foto bloque Apnea"
              value={config.damaFeature.image}
              fallback={DEFAULT_SITE_CONFIG.damaFeature.image}
              onChange={(v) => setConfig((c) => ({ ...c, damaFeature: { ...c.damaFeature, image: v } }))}
              onUploaded={(v) => {
                const next = { ...config, damaFeature: { ...config.damaFeature, image: v } };
                setConfig(next);
                void persistConfig(next, "Foto del bloque Apnea guardada automáticamente.");
              }}
              onReset={() => {
                const next = { ...config, damaFeature: { ...config.damaFeature, image: DEFAULT_SITE_CONFIG.damaFeature.image } };
                setConfig(next);
                void persistConfig(next, "Foto del bloque Apnea restaurada.");
              }}
            />
          </div>

          {/* Testimonios */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold">Testimonios de doctores ({config.testimonials.length})</h3>
              <button
                type="button"
                onClick={() =>
                  setConfig((c) => ({
                    ...c,
                    testimonials: [...c.testimonials, { quote: "Nuevo testimonio...", name: "Dr. / Dra.", role: "Clínica · Ciudad" }],
                  }))
                }
                className="px-3 py-1.5 rounded-lg bg-graphite text-white text-xs font-semibold hover:bg-amber hover:text-graphite"
              >
                + Añadir testimonio
              </button>
            </div>
            <div className="space-y-3">
              {config.testimonials.map((t, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2">
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-[11px] font-bold uppercase text-slate-400">Testimonio #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setConfig((c) => ({ ...c, testimonials: c.testimonials.filter((_, i) => i !== idx) }))}
                      className="text-xs text-rose-600 hover:underline"
                    >
                      Borrar
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={t.quote}
                    onChange={(e) => {
                      const next = config.testimonials.map((x, i) => (i === idx ? { ...x, quote: e.target.value } : x));
                      setConfig((c) => ({ ...c, testimonials: next }));
                    }}
                    className="input text-xs bg-white"
                  />
                  <div className="grid sm:grid-cols-2 gap-2">
                    <input
                      value={t.name}
                      onChange={(e) => {
                        const next = config.testimonials.map((x, i) => (i === idx ? { ...x, name: e.target.value } : x));
                        setConfig((c) => ({ ...c, testimonials: next }));
                      }}
                      placeholder="Nombre"
                      className="input !py-1.5 text-xs bg-white"
                    />
                    <input
                      value={t.role}
                      onChange={(e) => {
                        const next = config.testimonials.map((x, i) => (i === idx ? { ...x, role: e.target.value } : x));
                        setConfig((c) => ({ ...c, testimonials: next }));
                      }}
                      placeholder="Especialidad · Ciudad"
                      className="input !py-1.5 text-xs bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold">Preguntas Frecuentes · FAQ ({config.faqs.length})</h3>
              <button
                type="button"
                onClick={() =>
                  setConfig((c) => ({ ...c, faqs: [...c.faqs, { q: "Nueva pregunta frecuente", a: "Respuesta..." }] }))
                }
                className="px-3 py-1.5 rounded-lg bg-graphite text-white text-xs font-semibold hover:bg-amber hover:text-graphite"
              >
                + Añadir pregunta
              </button>
            </div>
            <div className="space-y-3">
              {config.faqs.map((f, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-bold uppercase text-slate-400">Pregunta #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setConfig((c) => ({ ...c, faqs: c.faqs.filter((_, i) => i !== idx) }))}
                      className="text-xs text-rose-600 hover:underline"
                    >
                      Borrar
                    </button>
                  </div>
                  <input
                    value={f.q}
                    onChange={(e) => {
                      const next = config.faqs.map((x, i) => (i === idx ? { ...x, q: e.target.value } : x));
                      setConfig((c) => ({ ...c, faqs: next }));
                    }}
                    className="input !py-1.5 text-xs font-semibold bg-white"
                  />
                  <textarea
                    rows={2}
                    value={f.a}
                    onChange={(e) => {
                      const next = config.faqs.map((x, i) => (i === idx ? { ...x, a: e.target.value } : x));
                      setConfig((c) => ({ ...c, faqs: next }));
                    }}
                    className="input text-xs bg-white"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* CTA Final */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
            <h3 className="font-display text-base font-semibold">Llamada a la acción final (Portada)</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                value={config.finalCta.tag}
                onChange={(e) => setConfig((c) => ({ ...c, finalCta: { ...c.finalCta, tag: e.target.value } }))}
                placeholder="Etiqueta"
                className="input text-xs"
              />
              <input
                value={config.finalCta.title}
                onChange={(e) => setConfig((c) => ({ ...c, finalCta: { ...c.finalCta, title: e.target.value } }))}
                placeholder="Titular"
                className="input text-xs"
              />
              <textarea
                rows={2}
                value={config.finalCta.subtitle}
                onChange={(e) => setConfig((c) => ({ ...c, finalCta: { ...c.finalCta, subtitle: e.target.value } }))}
                className="input text-xs sm:col-span-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. SOLUCIONES (7 PÁGINAS COMPLETAS) */}
      {tab === "soluciones" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-display text-base font-semibold">Cabecera de la página /soluciones</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                value={config.solucionesPage.tag}
                onChange={(e) => setConfig((c) => ({ ...c, solucionesPage: { ...c.solucionesPage, tag: e.target.value } }))}
                placeholder="Etiqueta"
                className="input text-xs"
              />
              <input
                value={config.solucionesPage.title}
                onChange={(e) => setConfig((c) => ({ ...c, solucionesPage: { ...c.solucionesPage, title: e.target.value } }))}
                placeholder="Título"
                className="input text-xs"
              />
              <textarea
                rows={2}
                value={config.solucionesPage.subtitle}
                onChange={(e) => setConfig((c) => ({ ...c, solucionesPage: { ...c.solucionesPage, subtitle: e.target.value } }))}
                className="input text-xs sm:col-span-2"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-5">
            <div>
              <h3 className="font-display text-base font-semibold">Editar cada Solución (Foto, Vídeo, Textos, Bullets y Ficha)</h3>
              <p className="text-xs text-slate-500 mt-0.5">Selecciona la solución que quieras modificar (ej. Retenedor diseño digital, Alineadores 4D, D.A.M.A.-2…).</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SOLUTIONS.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => setSelectedSolSlug(s.slug)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    selectedSolSlug === s.slug
                      ? "bg-amber text-graphite shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {config.solutions[s.slug]?.name || s.name}
                </button>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-4">
              <ImageField
                label={`Foto principal de «${solOv.name || baseSol.name}»`}
                value={solOv.image || ""}
                fallback={baseSol.image}
                onChange={(v) => patchSol({ image: v })}
                onUploaded={(v) => {
                  const next = {
                    ...config,
                    solutions: {
                      ...config.solutions,
                      [selectedSolSlug]: { ...(config.solutions[selectedSolSlug] || {}), image: v },
                    },
                  };
                  setConfig(next);
                  void persistConfig(next, `Foto de «${solOv.name || baseSol.name}» guardada automáticamente.`);
                }}
                onReset={() => {
                  const next = {
                    ...config,
                    solutions: {
                      ...config.solutions,
                      [selectedSolSlug]: { ...(config.solutions[selectedSolSlug] || {}), image: "" },
                    },
                  };
                  setConfig(next);
                  void persistConfig(next, "Foto restaurada.");
                }}
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Nombre / Título</label>
                  <input
                    value={solOv.name ?? baseSol.name}
                    onChange={(e) => patchSol({ name: e.target.value })}
                    className="input text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Etiqueta corta (badge)</label>
                  <input
                    value={solOv.short ?? baseSol.short}
                    onChange={(e) => patchSol({ short: e.target.value })}
                    className="input text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Resumen corto (tarjeta portada)</label>
                  <input
                    value={solOv.claim ?? baseSol.claim}
                    onChange={(e) => patchSol({ claim: e.target.value })}
                    className="input text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Descripción completa</label>
                  <textarea
                    rows={3}
                    value={solOv.intro ?? baseSol.intro}
                    onChange={(e) => patchSol({ intro: e.target.value })}
                    className="input text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Puntos clave / Qué incluye (una línea por punto)</label>
                  <textarea
                    rows={4}
                    value={(solOv.bullets ?? baseSol.bullets).join("\n")}
                    onChange={(e) =>
                      patchSol({
                        bullets: e.target.value.split("\n").map((l) => l.trim()).filter(Boolean),
                      })
                    }
                    className="input text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Vídeo MP4 (opcional, ruta o URL)</label>
                  <input
                    value={solOv.video ?? baseSol.video ?? ""}
                    onChange={(e) => patchSol({ video: e.target.value })}
                    placeholder="/assets/tcd/...mp4 (vacío = muestra foto)"
                    className="input text-xs font-mono"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. LABORATORIOS (SEDES) */}
      {tab === "laboratorios" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
            <h3 className="font-display text-base font-semibold">Cabecera de /laboratorios</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                value={config.laboratoriosPage.tag}
                onChange={(e) => setConfig((c) => ({ ...c, laboratoriosPage: { ...c.laboratoriosPage, tag: e.target.value } }))}
                className="input text-xs"
              />
              <input
                value={config.laboratoriosPage.title}
                onChange={(e) => setConfig((c) => ({ ...c, laboratoriosPage: { ...c.laboratoriosPage, title: e.target.value } }))}
                className="input text-xs"
              />
              <textarea
                rows={2}
                value={config.laboratoriosPage.subtitle}
                onChange={(e) => setConfig((c) => ({ ...c, laboratoriosPage: { ...c.laboratoriosPage, subtitle: e.target.value } }))}
                className="input text-xs sm:col-span-2"
              />
            </div>
          </div>

          {config.labs.map((lab, idx) => (
            <div key={lab.id} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="font-display text-base font-semibold">Sede: TCD {lab.city}</h3>
              <ImageField
                label={`Foto del laboratorio TCD ${lab.city}`}
                value={lab.image}
                fallback={DEFAULT_SITE_CONFIG.labs[idx]?.image}
                onChange={(v) => {
                  const labs = config.labs.map((x, i) => (i === idx ? { ...x, image: v } : x));
                  setConfig((c) => ({ ...c, labs }));
                }}
                onReset={() => {
                  const labs = config.labs.map((x, i) => (i === idx ? { ...x, image: DEFAULT_SITE_CONFIG.labs[idx]?.image || "" } : x));
                  setConfig((c) => ({ ...c, labs }));
                }}
              />
              <div className="grid sm:grid-cols-2 gap-3">
                {(
                  [
                    ["city", "Nombre ciudad / sede"],
                    ["role", "Etiqueta / Rol"],
                    ["address", "Dirección completa"],
                    ["hoursText", "Horarios (separa líneas con |)"],
                    ["phone", "Teléfono fijo"],
                    ["mobile", "Teléfono móvil"],
                    ["whatsapp", "WhatsApp (sin +, ej. 34652481463)"],
                    ["email", "Correo laboratorio"],
                    ["legalEntity", "Razón social / Entidad legal"],
                  ] as const
                ).map(([field, lbl]) => (
                  <div key={field} className={field === "address" || field === "hoursText" ? "sm:col-span-2" : ""}>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">{lbl}</label>
                    <input
                      value={lab[field]}
                      onChange={(e) => {
                        const labs = config.labs.map((x, i) => (i === idx ? { ...x, [field]: e.target.value } : x));
                        setConfig((c) => ({ ...c, labs }));
                      }}
                      className="input !py-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 5. NOSOTROS */}
      {tab === "nosotros" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-display text-base font-semibold">Quiénes somos (/nosotros)</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Etiqueta superior</label>
                <input
                  value={config.nosotros.tag}
                  onChange={(e) => setConfig((c) => ({ ...c, nosotros: { ...c.nosotros, tag: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Titular principal</label>
                <input
                  value={config.nosotros.title}
                  onChange={(e) => setConfig((c) => ({ ...c, nosotros: { ...c.nosotros, title: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Texto de presentación</label>
                <textarea
                  rows={4}
                  value={config.nosotros.intro}
                  onChange={(e) => setConfig((c) => ({ ...c, nosotros: { ...c.nosotros, intro: e.target.value } }))}
                  className="input text-xs"
                />
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <ImageField
                label="Foto principal de equipo (cabecera /nosotros)"
                value={config.nosotros.heroImage}
                fallback={DEFAULT_SITE_CONFIG.nosotros.heroImage}
                onChange={(v) => setConfig((c) => ({ ...c, nosotros: { ...c.nosotros, heroImage: v } }))}
                onUploaded={(v) => {
                  const next = { ...config, nosotros: { ...config.nosotros, heroImage: v } };
                  setConfig(next);
                  void persistConfig(next, "Foto principal de Nosotros guardada automáticamente.");
                }}
                onReset={() => {
                  const next = { ...config, nosotros: { ...config.nosotros, heroImage: DEFAULT_SITE_CONFIG.nosotros.heroImage } };
                  setConfig(next);
                  void persistConfig(next, "Foto restaurada.");
                }}
              />
              <ImageField
                label="Foto galería izquierda (instalaciones)"
                value={config.nosotros.galleryImage1}
                fallback={DEFAULT_SITE_CONFIG.nosotros.galleryImage1}
                onChange={(v) => setConfig((c) => ({ ...c, nosotros: { ...c.nosotros, galleryImage1: v } }))}
                onUploaded={(v) => {
                  const next = { ...config, nosotros: { ...config.nosotros, galleryImage1: v } };
                  setConfig(next);
                  void persistConfig(next, "Foto de galería guardada automáticamente.");
                }}
                onReset={() => {
                  const next = { ...config, nosotros: { ...config.nosotros, galleryImage1: DEFAULT_SITE_CONFIG.nosotros.galleryImage1 } };
                  setConfig(next);
                  void persistConfig(next, "Foto restaurada.");
                }}
              />
              <ImageField
                label="Foto galería derecha (técnicos trabajando)"
                value={config.nosotros.galleryImage2}
                fallback={DEFAULT_SITE_CONFIG.nosotros.galleryImage2}
                onChange={(v) => setConfig((c) => ({ ...c, nosotros: { ...c.nosotros, galleryImage2: v } }))}
                onUploaded={(v) => {
                  const next = { ...config, nosotros: { ...config.nosotros, galleryImage2: v } };
                  setConfig(next);
                  void persistConfig(next, "Foto de galería guardada automáticamente.");
                }}
                onReset={() => {
                  const next = { ...config, nosotros: { ...config.nosotros, galleryImage2: DEFAULT_SITE_CONFIG.nosotros.galleryImage2 } };
                  setConfig(next);
                  void persistConfig(next, "Foto restaurada.");
                }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-display text-base font-semibold">Bloque «Trabaja con nosotros» (#empleo)</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                value={config.nosotros.jobsTitle}
                onChange={(e) => setConfig((c) => ({ ...c, nosotros: { ...c.nosotros, jobsTitle: e.target.value } }))}
                className="input text-xs sm:col-span-2"
              />
              <textarea
                rows={2}
                value={config.nosotros.jobsDesc}
                onChange={(e) => setConfig((c) => ({ ...c, nosotros: { ...c.nosotros, jobsDesc: e.target.value } }))}
                className="input text-xs sm:col-span-2"
              />
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Email empleo Santander</label>
                <input
                  value={config.nosotros.jobsEmailSantander}
                  onChange={(e) => setConfig((c) => ({ ...c, nosotros: { ...c.nosotros, jobsEmailSantander: e.target.value } }))}
                  className="input !py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Email empleo Las Palmas</label>
                <input
                  value={config.nosotros.jobsEmailLasPalmas}
                  onChange={(e) => setConfig((c) => ({ ...c, nosotros: { ...c.nosotros, jobsEmailLasPalmas: e.target.value } }))}
                  className="input !py-2 text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. FLUJO DIGITAL */}
      {tab === "flujo" && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-5">
          <h3 className="font-display text-base font-semibold">Flujo Digital y Escáneres (/flujo-digital)</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Etiqueta</label>
              <input
                value={config.flujoDigital.tag}
                onChange={(e) => setConfig((c) => ({ ...c, flujoDigital: { ...c.flujoDigital, tag: e.target.value } }))}
                className="input text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Titular principal</label>
              <input
                value={config.flujoDigital.title}
                onChange={(e) => setConfig((c) => ({ ...c, flujoDigital: { ...c.flujoDigital, title: e.target.value } }))}
                className="input text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">Párrafo introductorio</label>
              <textarea
                rows={3}
                value={config.flujoDigital.subtitle}
                onChange={(e) => setConfig((c) => ({ ...c, flujoDigital: { ...c.flujoDigital, subtitle: e.target.value } }))}
                className="input text-xs"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-100">
            <label className="block text-xs font-semibold text-slate-600">Marcas de escáneres compatibles (también en la cinta animada de portada)</label>
            <div className="flex flex-wrap gap-2">
              {config.flujoDigital.scanners.map((sc) => (
                <span key={sc} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                  {sc}
                  <button
                    type="button"
                    onClick={() =>
                      setConfig((c) => ({
                        ...c,
                        flujoDigital: {
                          ...c.flujoDigital,
                          scanners: c.flujoDigital.scanners.filter((x) => x !== sc),
                        },
                      }))
                    }
                    className="text-rose-500 hover:text-rose-700"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 max-w-sm">
              <input
                value={newScanner}
                onChange={(e) => setNewScanner(e.target.value)}
                placeholder="Añadir marca (ej. Trios 5)..."
                className="input !py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newScanner.trim()) return;
                  setConfig((c) => ({
                    ...c,
                    flujoDigital: { ...c.flujoDigital, scanners: [...c.flujoDigital.scanners, newScanner.trim()] },
                  }));
                  setNewScanner("");
                }}
                className="px-3.5 py-1.5 rounded-xl bg-graphite text-white text-xs font-semibold hover:bg-amber hover:text-graphite"
              >
                + Añadir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. CATÁLOGO */}
      {tab === "catalogo" && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <h3 className="font-display text-base font-semibold">Cabecera y aviso de /catalogo</h3>
          <p className="text-xs text-slate-500">Para cambiar precios o añadir/borrar referencias concretas, usa la pestaña «Tarifas (% IPC)» del menú lateral.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Etiqueta superior</label>
              <input
                value={config.catalogoPage.tag}
                onChange={(e) => setConfig((c) => ({ ...c, catalogoPage: { ...c.catalogoPage, tag: e.target.value } }))}
                className="input text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Título de la página</label>
              <input
                value={config.catalogoPage.title}
                onChange={(e) => setConfig((c) => ({ ...c, catalogoPage: { ...c.catalogoPage, title: e.target.value } }))}
                className="input text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1">Subtítulo</label>
              <textarea
                rows={2}
                value={config.catalogoPage.subtitle}
                onChange={(e) => setConfig((c) => ({ ...c, catalogoPage: { ...c.catalogoPage, subtitle: e.target.value } }))}
                className="input text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Texto destacado del aviso (dorado)</label>
              <input
                value={config.catalogoPage.bannerHighlight}
                onChange={(e) => setConfig((c) => ({ ...c, catalogoPage: { ...c.catalogoPage, bannerHighlight: e.target.value } }))}
                className="input text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Resto del aviso de portes</label>
              <input
                value={config.catalogoPage.bannerText}
                onChange={(e) => setConfig((c) => ({ ...c, catalogoPage: { ...c.catalogoPage, bannerText: e.target.value } }))}
                className="input text-xs"
              />
            </div>
          </div>
        </div>
      )}

      {/* 8. TEXTOS LEGALES */}
      {tab === "legal" && (
        <div className="space-y-5">
          {(
            [
              ["aviso-legal", "Aviso Legal (/legal/aviso-legal)"],
              ["privacidad", "Política de Privacidad (/legal/privacidad)"],
              ["cookies", "Política de Cookies (/legal/cookies)"],
            ] as const
          ).map(([slugKey, lbl]) => {
            const base = LEGAL_PAGES[slugKey];
            const ov = config.legalOverrides[slugKey] || {};
            return (
              <div key={slugKey} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold">{lbl}</h3>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setConfig((c) => ({
                          ...c,
                          legalOverrides: {
                            ...c.legalOverrides,
                            [slugKey]: { title: base.title, body: base.body.join("\n\n") },
                          },
                        }))
                      }
                      className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-amber/30 text-xs font-semibold text-slate-700"
                    >
                      Cargar texto oficial actual
                    </button>
                    {(ov.title || ov.body) && (
                      <button
                        type="button"
                        onClick={() =>
                          setConfig((c) => {
                            const next = { ...c.legalOverrides };
                            delete next[slugKey];
                            return { ...c, legalOverrides: next };
                          })
                        }
                        className="text-xs text-rose-600 hover:underline px-2"
                      >
                        Restaurar original
                      </button>
                    )}
                  </div>
                </div>
                <input
                  value={ov.title ?? base.title}
                  onChange={(e) =>
                    setConfig((c) => ({
                      ...c,
                      legalOverrides: {
                        ...c.legalOverrides,
                        [slugKey]: { ...ov, title: e.target.value },
                      },
                    }))
                  }
                  className="input text-xs font-semibold"
                />
                <textarea
                  rows={6}
                  value={ov.body ?? ""}
                  onChange={(e) =>
                    setConfig((c) => ({
                      ...c,
                      legalOverrides: {
                        ...c.legalOverrides,
                        [slugKey]: { ...ov, body: e.target.value },
                      },
                    }))
                  }
                  placeholder="Pulsa «Cargar texto oficial actual» para editar sobre el documento vigente, o deja vacío para mantener el original..."
                  className="input text-xs font-mono"
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
