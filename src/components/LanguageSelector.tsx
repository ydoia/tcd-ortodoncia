"use client";
import { useEffect, useState, useRef } from "react";

const LANGUAGES = [
  { code: "es", flag: "🇪🇸", label: "Español" },
  { code: "en", flag: "🇬🇧", label: "English" },
  { code: "fr", flag: "🇫🇷", label: "Français" },
  { code: "de", flag: "🇩🇪", label: "Deutsch" },
  { code: "pt", flag: "🇵🇹", label: "Português" },
  { code: "it", flag: "🇮🇹", label: "Italiano" },
  { code: "nl", flag: "🇳🇱", label: "Nederlands" },
  { code: "ru", flag: "🇷🇺", label: "Русский" },
  { code: "ar", flag: "🇸🇦", label: "العربية" },
  { code: "zh-CN", flag: "🇨🇳", label: "中文" },
  { code: "ja", flag: "🇯🇵", label: "日本語" },
];

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (opts: Record<string, unknown>, id: string) => unknown;
      };
    };
  }
}

function getCurrentLang(): string {
  if (typeof document === "undefined") return "es";
  const match = document.cookie.match(/(?:^|;\s*)googtrans=\/es\/([^;]+)/);
  return match?.[1] || "es";
}

export default function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("es");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLang(getCurrentLang());

    if (!document.getElementById("tcd-gt-script")) {
      window.googleTranslateElementInit = () => {
        if (window.google?.translate?.TranslateElement) {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: "es",
              autoDisplay: false,
            },
            "google_translate_element"
          );
        }
      };
      const script = document.createElement("script");
      script.id = "tcd-gt-script";
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }

    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const selectLanguage = (code: string) => {
    setLang(code);
    setOpen(false);

    if (code === "es") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${window.location.hostname};`;
      window.location.reload();
      return;
    }

    document.cookie = `googtrans=/es/${code}; path=/;`;
    document.cookie = `googtrans=/es/${code}; path=/; domain=.${window.location.hostname};`;

    const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (combo) {
      combo.value = code;
      combo.dispatchEvent(new Event("change"));
    } else {
      window.location.reload();
    }
  };

  const active = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  return (
    <div ref={ref} className="relative notranslate" translate="no">
      <div id="google_translate_element" className="hidden" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Cambiar idioma"
        className={`flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white/90 transition-colors ${
          compact ? "px-2.5 py-1 text-xs" : "px-3 py-1 text-[12px]"
        }`}
      >
        <span className="text-sm leading-none">{active.flag}</span>
        <span className="font-semibold uppercase">{active.code.split("-")[0]}</span>
        <span className="text-[10px] opacity-60">▾</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-44 rounded-2xl bg-graphite border border-white/10 shadow-2xl py-1.5 z-[80] max-h-72 overflow-y-auto">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => selectLanguage(l.code)}
              className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between hover:bg-white/10 transition-colors ${
                l.code === lang ? "text-amber font-semibold bg-white/5" : "text-white/80"
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="text-sm">{l.flag}</span>
                {l.label}
              </span>
              {l.code === lang && <span className="text-[10px]">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
