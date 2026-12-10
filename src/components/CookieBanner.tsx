"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const COOKIE_CONSENT_KEY = "tcd_cookie_consent_v1";
const OPEN_PREFS_EVENT = "tcd:open-cookie-prefs";

interface CookiePrefs {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
}

export function OpenCookiePrefsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_PREFS_EVENT))}
      className="hover:text-white transition-colors"
    >
      Configurar cookies
    </button>
  );
}

/** Discrete RGPD cookie consent bar with inline preference panel aligned with /legal/cookies. */
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [configuring, setConfiguring] = useState(false);
  const [prefs, setPrefs] = useState<CookiePrefs>({
    necessary: true,
    preferences: true,
    analytics: false,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!saved) setVisible(true);
      else {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          setPrefs({ necessary: true, preferences: Boolean(parsed.preferences), analytics: Boolean(parsed.analytics) });
        }
      }
    } catch {}

    const onOpen = () => {
      setConfiguring(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_PREFS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PREFS_EVENT, onOpen);
  }, []);

  const save = (next: CookiePrefs) => {
    try { localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(next)); } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-[420px] z-40 bg-[#14161a]/95 backdrop-blur-md text-white border border-white/15 rounded-2xl p-5 shadow-2xl space-y-3.5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber">Preferencias de privacidad</p>
          <p className="text-xs text-white/75 leading-relaxed">
            Usamos cookies técnicas necesarias para tu sesión de clínica y selección de laboratorio. Puedes aceptarlas o elegir tus preferencias en{" "}
            <Link href="/legal/cookies" className="text-amber underline hover:text-white">
              Política de Cookies
            </Link>.
          </p>
        </div>
      </div>

      {configuring && (
        <div className="pt-2 border-t border-white/10 space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-3 py-2.5">
            <div>
              <p className="font-semibold text-white">Técnicas y de sesión</p>
              <p className="text-[11px] text-white/50">Acceso a tarifas privadas, sede y formulario.</p>
            </div>
            <span className="text-[11px] font-semibold text-emerald-400 shrink-0">Siempre activas</span>
          </div>

          <label className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-3 py-2.5 cursor-pointer hover:bg-white/[0.07] transition-colors">
            <div>
              <p className="font-semibold text-white">Preferencias de interfaz</p>
              <p className="text-[11px] text-white/50">Recuerda tu laboratorio y filtros de catálogo.</p>
            </div>
            <input
              type="checkbox"
              checked={prefs.preferences}
              onChange={(e) => setPrefs((p) => ({ ...p, preferences: e.target.checked }))}
              className="accent-amber w-4 h-4 shrink-0"
            />
          </label>

          <label className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-3 py-2.5 cursor-pointer hover:bg-white/[0.07] transition-colors">
            <div>
              <p className="font-semibold text-white">Análisis y mejora</p>
              <p className="text-[11px] text-white/50">Medición anónima agregada (sin terceros publicitarios).</p>
            </div>
            <input
              type="checkbox"
              checked={prefs.analytics}
              onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
              className="accent-amber w-4 h-4 shrink-0"
            />
          </label>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 pt-0.5">
        {configuring ? (
          <>
            <button
              type="button"
              onClick={() => save(prefs)}
              className="px-4 py-2 rounded-full bg-amber text-graphite text-xs font-semibold hover:bg-sun transition-colors"
            >
              Guardar preferencias
            </button>
            <button
              type="button"
              onClick={() => setConfiguring(false)}
              className="px-3 py-2 rounded-full text-white/60 hover:text-white text-xs font-medium transition-colors"
            >
              Volver
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => save({ necessary: true, preferences: true, analytics: true })}
              className="px-4 py-2 rounded-full bg-amber text-graphite text-xs font-semibold hover:bg-sun transition-colors"
            >
              Aceptar todas
            </button>
            <button
              type="button"
              onClick={() => save({ necessary: true, preferences: false, analytics: false })}
              className="px-3.5 py-2 rounded-full bg-white/10 text-white text-xs font-medium hover:bg-white/20 transition-colors"
            >
              Solo necesarias
            </button>
            <button
              type="button"
              onClick={() => setConfiguring(true)}
              className="px-3 py-2 rounded-full text-white/65 hover:text-amber text-xs font-medium underline underline-offset-2 transition-colors ml-auto"
            >
              Configurar
            </button>
          </>
        )}
      </div>
    </div>
  );
}
