"use client";
import Link from "next/link";
import Logo from "./Logo";
import { getMergedSolutions, useSiteConfig } from "@/lib/siteConfig";
import { Arrow, Phone, Pin } from "./Icons";
import { OpenCookiePrefsButton } from "./CookieBanner";

export default function Footer() {
  const siteConfig = useSiteConfig();
  const solutions = getMergedSolutions(siteConfig);
  const { footer, navLabels, labs } = siteConfig;

  const socials = [
    ["LinkedIn", footer.linkedin],
    ["Facebook", footer.facebook],
    ["YouTube", footer.youtube],
    ["Vimeo", footer.vimeo],
  ].filter(([, h]) => Boolean(h?.trim()));

  return (
    <footer className="bg-black text-white/60 pb-24 lg:pb-0">
      {/* Pre-footer CTA */}
      <div className="border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-white text-2xl md:text-3xl">{footer.preTitle}</p>
            <p className="text-white/50 mt-1">{footer.preSubtitle}</p>
          </div>
          <Link href="/enviar-caso" className="btn btn-primary shrink-0">{navLabels.enviarCaso}<Arrow /></Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.6fr]">
        <div>
          <Logo />
          <p className="mt-5 text-sm leading-relaxed max-w-xs">{footer.brandDesc}</p>
          <div className="flex flex-wrap gap-3 mt-6 text-sm">
            {socials.map(([n, h]) => (
              <a key={n} href={h} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-full border border-white/10 hover:border-amber hover:text-amber transition-colors text-xs">{n}</a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-white text-sm font-semibold mb-4">{navLabels.soluciones}</p>
          <ul className="space-y-2.5 text-sm">
            {solutions.map((s) => (<li key={s.slug}><Link href={`/soluciones/${s.slug}`} className="hover:text-white transition-colors">{s.name}</Link></li>))}
          </ul>
        </div>
        <div>
          <p className="text-white text-sm font-semibold mb-4">TCD</p>
          <ul className="space-y-2.5 text-sm">
            {[
              [navLabels.catalogo, "/catalogo"],
              [navLabels.flujoDigital, "/flujo-digital"],
              [navLabels.formacion, "/formacion"],
              [navLabels.nosotros, "/nosotros"],
              ["Trabaja con nosotros", "/nosotros#empleo"],
              [navLabels.acceso, "/acceso"],
              ["Contacto", "/contacto"],
            ].map(([l, h]) => (
              <li key={h}><Link href={h} className="hover:text-white transition-colors">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div className="grid sm:grid-cols-3 lg:grid-cols-1 gap-5">
          {labs.map((l) => (
            <div key={l.id} className="text-sm">
              <p className="text-white font-medium">{l.city} <span className="text-white/35 font-normal">· {l.role}</span></p>
              <p className="flex gap-2 mt-1"><Pin className="w-4 h-4 mt-0.5 shrink-0 text-white/30" />{l.address}</p>
              <a href={`tel:${l.phone.replace(/\s/g, "")}`} suppressHydrationWarning className="flex gap-2 mt-1 hover:text-amber"><Phone className="w-4 h-4 text-white/30" /><span suppressHydrationWarning>{l.phone}</span></a>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-white/40">
          <p>{footer.copyright}</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/legal/aviso-legal" className="hover:text-white">Aviso Legal</Link>
            <Link href="/legal/privacidad" className="hover:text-white">Política de Privacidad de datos</Link>
            <Link href="/legal/cookies" className="hover:text-white">Política de Cookies</Link>
            <OpenCookiePrefsButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
