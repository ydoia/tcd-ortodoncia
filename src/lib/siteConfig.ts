"use client";
import { useEffect, useState } from "react";
import { FAQS, LABS, SCANNERS, SOLUTIONS, STATS, TESTIMONIALS, type Solution } from "@/lib/data";

export const SITE_CONFIG_STORAGE_KEY = "tcd_site_config_v2";

export interface EditableStat {
  value: number;
  suffix: string;
  label: string;
}

export interface EditableLab {
  id: string;
  city: string;
  role: string;
  address: string;
  phone: string;
  mobile: string;
  whatsapp: string;
  email: string;
  legalEntity: string;
  hoursText: string; // "Lunes a jueves: 8:00 – 19:30 | Viernes: 8:00 – 14:00"
  image: string;
}

export interface EditableTestimonial {
  quote: string;
  name: string;
  role: string;
}

export interface EditableFaq {
  q: string;
  a: string;
}

export interface EditableSolutionOverride {
  name?: string;
  short?: string;
  claim?: string;
  intro?: string;
  image?: string;
  video?: string;
  bullets?: string[];
  specs?: [string, string][];
}

export interface SiteConfig {
  // 1. Marca, barra superior, menú y footer
  logoUrl: string;
  topBarNotice: string;
  navLabels: {
    soluciones: string;
    catalogo: string;
    flujoDigital: string;
    laboratorios: string;
    formacion: string;
    nosotros: string;
    acceso: string;
    enviarCaso: string;
  };
  footer: {
    preTitle: string;
    preSubtitle: string;
    brandDesc: string;
    copyright: string;
    linkedin: string;
    facebook: string;
    youtube: string;
    vimeo: string;
  };

  // 2. Portada (Home)
  hero: {
    tag: string;
    titleLine1: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    badge1: string;
    badge2: string;
    badge3: string;
    image: string;
    cardCaption: string;
    productionTime: string;
  };
  stats: EditableStat[];
  homeSolutionsTag: string;
  homeSolutionsTitle: string;
  advantages: {
    tag: string;
    title: string;
    subtitle: string;
    image: string;
    items: { t: string; d: string }[];
  };
  damaFeature: {
    tag: string;
    title: string;
    subtitle: string;
    image: string;
    patentTitle: string;
    patentDesc: string;
    bullets: string[];
  };
  testimonialsTitle: string;
  testimonials: EditableTestimonial[];
  faqsTitle: string;
  faqsSubtitle: string;
  faqs: EditableFaq[];
  finalCta: {
    tag: string;
    title: string;
    subtitle: string;
  };

  // 3. Soluciones (cabecera + overrides por slug)
  solucionesPage: {
    tag: string;
    title: string;
    subtitle: string;
    ctaTitle: string;
    ctaSubtitle: string;
  };
  solutions: Record<string, EditableSolutionOverride>;

  // 4. Laboratorios
  laboratoriosPage: {
    tag: string;
    title: string;
    subtitle: string;
  };
  labs: EditableLab[];

  // 5. Nosotros
  nosotros: {
    tag: string;
    title: string;
    intro: string;
    heroImage: string;
    galleryImage1: string;
    galleryImage2: string;
    jobsTag: string;
    jobsTitle: string;
    jobsDesc: string;
    jobsEmailSantander: string;
    jobsEmailLasPalmas: string;
  };

  // 6. Flujo Digital y Catálogo
  flujoDigital: {
    tag: string;
    title: string;
    subtitle: string;
    compatTitle: string;
    scanners: string[];
  };
  catalogoPage: {
    tag: string;
    title: string;
    subtitle: string;
    bannerHighlight: string;
    bannerText: string;
  };

  // 7. Textos legales
  legalOverrides: {
    "aviso-legal"?: { title?: string; body?: string };
    privacidad?: { title?: string; body?: string };
    cookies?: { title?: string; body?: string };
  };
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  logoUrl: "",
  topBarNotice: "Portes gratis Península y Canarias en pedidos +50 €",
  navLabels: {
    soluciones: "Soluciones",
    catalogo: "Catálogo",
    flujoDigital: "Flujo digital",
    laboratorios: "Laboratorios",
    formacion: "Formación",
    nosotros: "Nosotros",
    acceso: "Acceso clínicas",
    enviarCaso: "Enviar caso",
  },
  footer: {
    preTitle: "¿Tienes un caso encima de la mesa?",
    preSubtitle: "Envíalo hoy. Lo revisamos y te confirmamos plazo en menos de 2 horas laborables.",
    brandDesc: "Laboratorio especialista en ortodoncia, apnea, ATM y ortodoncia digital 3D. Más de 35 años al lado de las clínicas.",
    copyright: "© Copyright - TCD ORTODONCIA · 2026 · SIKKER SVAR S.L.",
    linkedin: "https://linkedin.com/company/tcd-ortodoncia",
    facebook: "https://www.facebook.com/TCDORTO/",
    youtube: "https://www.youtube.com/channel/UCaMY_sFyJD5FtFuhrvH6hBQ",
    vimeo: "https://vimeo.com/user102517318",
  },
  hero: {
    tag: "Laboratorio de ortodoncia · Desde hace +35 años",
    titleLine1: "Precisión de laboratorio.",
    titleHighlight: "Entregas en 8 horas.",
    subtitle:
      "Fabricamos aparatología de ortodoncia, dispositivos de apnea y flujo digital 3D para clínicas de España, Europa, Reino Unido y Canadá. Envía tu escaneado desde cualquier escáner. Del resto nos ocupamos nosotros.",
    primaryCta: "Enviar mi primer caso",
    secondaryCta: "Ver catálogo",
    badge1: "8 h de producción",
    badge2: "Portes gratis +50 €",
    badge3: "Patente D.A.M.A. TCD®",
    image: "/assets/tcd/IBT-02.jpg",
    cardCaption: "Cubeta de cementado indirecto",
    productionTime: "08:00 h",
  },
  stats: STATS.map((s) => ({ ...s })),
  homeSolutionsTag: "Soluciones",
  homeSolutionsTitle: "Todo lo que tu clínica necesita del laboratorio, en un solo proveedor.",
  advantages: {
    tag: "Por qué TCD",
    title: "La relación laboratorio-clínica, bien hecha.",
    subtitle:
      "Más de 35 años formando y formándonos en las últimas tecnologías para que cada aparato llegue a tiempo, ajuste a la primera y tus pacientes lo noten.",
    image: "/assets/tcd/laboratorio-tcd.jpg",
    items: [
      { t: "Plataforma digital propia", d: "Prescripción personalizada y subida de archivos clínicos en un solo paso." },
      { t: "Portes gratuitos", d: "Recogidas y entregas sin cargo en pedidos +50 € a Península y Canarias." },
      { t: "Última tecnología", d: "Impresión 3D, 3Shape y las mejores marcas del sector." },
      { t: "Rapidez real", d: "8 horas de producción para terminar un trabajo." },
      { t: "Empaquetado cuidadoso", d: "Protección y estuche de cada aparato sin coste adicional." },
      { t: "Técnico de referencia", d: "Te atendemos personalmente en cada caso. Sin centralitas." },
    ],
  },
  damaFeature: {
    tag: "Apnea y ronquido",
    title: "Pioneros en apnea del sueño desde 1997.",
    subtitle:
      "El SAHS afecta a alrededor del 4 % de los adultos. Diseñamos dispositivos intraorales a medida, con nuestra patente propia y el nuevo DDBG en nylon regulable en protrusión, 100 % digital.",
    image: "/assets/tcd/IMG_9362-scaled.jpg",
    patentTitle: "D.A.M.A. TCD®",
    patentDesc: "Dispositivo de Avance Mandibular Ajustable",
    bullets: [
      "Diseño digital desde escaneado intraoral",
      "Protrusión regulable y registro de avance preciso",
      "Protocolo de colocación para tu clínica",
    ],
  },
  testimonialsTitle: "Lo que dicen los doctores.",
  testimonials: TESTIMONIALS.map((t) => ({ ...t })),
  faqsTitle: "Resolvemos tus dudas antes de empezar.",
  faqsSubtitle: "¿No encuentras la respuesta? Pregunta a TCD Assist o habla directamente con un técnico.",
  faqs: FAQS.map(([q, a]) => ({ q, a })),
  finalCta: {
    tag: "Empieza hoy",
    title: "Tu próximo caso, fabricado con precisión TCD.",
    subtitle: "Envíanos un caso de prueba. Si no es lo que esperas, no pasa nada. Si lo es, ya sabes dónde estamos.",
  },
  solucionesPage: {
    tag: "Especialidades del laboratorio",
    title: "Soluciones clínicas y digitales",
    subtitle:
      "Desde la ortodoncia tradicional de laboratorio hasta la planificación 3D sobre microimplantes, alineadores y apnea del sueño.",
    ctaTitle: "¿Necesitas combinar varios sistemas en un caso?",
    ctaSubtitle: "Nuestros técnicos revisan tu escaneado y te proponen la opción más predecible.",
  },
  solutions: {},
  laboratoriosPage: {
    tag: "Centros de producción",
    title: "Santander y Las Palmas",
    subtitle:
      "Suministramos a clínicas y hospitales de toda España, Europa, Reino Unido y Canadá. Recogidas y entregas gratuitas en pedidos superiores a 50 € en Península y Canarias.",
  },
  labs: LABS.map((l) => ({
    id: l.id,
    city: l.city,
    role: l.role,
    address: l.address,
    phone: l.phone,
    mobile: l.mobile,
    whatsapp: l.whatsapp,
    email: l.email,
    legalEntity: l.legalEntity,
    hoursText: l.hours.map(([d, h]) => `${d}: ${h}`).join(" | "),
    image: l.image,
  })),
  nosotros: {
    tag: "Quiénes somos",
    title: "Más de 35 años de oficio y tecnología ortodóntica.",
    intro:
      "Somos especialistas en ortodoncia de laboratorio, apnea, ATM y ortodoncia digital 3D. Nuestros esfuerzos van dirigidos a que cada doctor encuentre un soporte sólido y cercano que responda a los casos más exigentes, desde nuestros centros de producción de Santander y Las Palmas hacia España, Europa, Reino Unido y Canadá.",
    heroImage: "/assets/tcd/TCD-Las-Palmas-001.jpeg",
    galleryImage1: "/assets/tcd/laboratorio-tcd.jpg",
    galleryImage2: "/assets/tcd/11-foto-trabajando.jpg",
    jobsTag: "Trabaja con nosotros",
    jobsTitle: "¿Eres técnico dental especialista en ortodoncia o CAD/CAM?",
    jobsDesc:
      "Buscamos perfiles con experiencia en elaboración de aparatología y diseño digital para nuestros centros de producción de Santander y Las Palmas. Envíanos tu currículum directamente al laboratorio que te interese.",
    jobsEmailSantander: "administracion@tcdortodoncia.com",
    jobsEmailLasPalmas: "administracionlaspalmas@tcdortodoncia.com",
  },
  flujoDigital: {
    tag: "Ortodoncia 100 % digital",
    title: "Conectamos con cualquier escáner intraoral del mercado.",
    subtitle:
      "Trabajamos con 3Shape Ortho System, impresión 3D de alta precisión y la plataforma Perfect Aligner. Si no dispones de software de diseño, puedes revisar e inspeccionar tus casos conectándote en remoto a nuestro centro de soporte digital.",
    compatTitle: "Marcas y sistemas con los que trabajamos a diario",
    scanners: [...SCANNERS],
  },
  catalogoPage: {
    tag: "Listado de productos",
    title: "Catálogo de aparatología",
    subtitle: "Aparatología fija, removible, retención, expansión, mantenedores, funcional, apnea y flujo 100 % digital.",
    bannerHighlight: "Portes gratuitos en Península y Canarias",
    bannerText:
      "para pedidos superiores a 50 €. Puedes prescribir cualquier aparato directamente; las tarifas son exclusivas para clínicas aprobadas.",
  },
  legalOverrides: {},
};

export function mergeSiteConfig(partial?: Partial<SiteConfig> | null): SiteConfig {
  if (!partial || typeof partial !== "object") return DEFAULT_SITE_CONFIG;
  return {
    ...DEFAULT_SITE_CONFIG,
    ...partial,
    navLabels: { ...DEFAULT_SITE_CONFIG.navLabels, ...(partial.navLabels || {}) },
    footer: { ...DEFAULT_SITE_CONFIG.footer, ...(partial.footer || {}) },
    hero: { ...DEFAULT_SITE_CONFIG.hero, ...(partial.hero || {}) },
    stats: Array.isArray(partial.stats) && partial.stats.length > 0 ? partial.stats : DEFAULT_SITE_CONFIG.stats,
    advantages: {
      ...DEFAULT_SITE_CONFIG.advantages,
      ...(partial.advantages || {}),
      items:
        Array.isArray(partial.advantages?.items) && partial.advantages.items.length > 0
          ? partial.advantages.items
          : DEFAULT_SITE_CONFIG.advantages.items,
    },
    damaFeature: {
      ...DEFAULT_SITE_CONFIG.damaFeature,
      ...(partial.damaFeature || {}),
      bullets:
        Array.isArray(partial.damaFeature?.bullets) && partial.damaFeature.bullets.length > 0
          ? partial.damaFeature.bullets
          : DEFAULT_SITE_CONFIG.damaFeature.bullets,
    },
    testimonials:
      Array.isArray(partial.testimonials) && partial.testimonials.length > 0
        ? partial.testimonials
        : DEFAULT_SITE_CONFIG.testimonials,
    faqs: Array.isArray(partial.faqs) && partial.faqs.length > 0 ? partial.faqs : DEFAULT_SITE_CONFIG.faqs,
    finalCta: { ...DEFAULT_SITE_CONFIG.finalCta, ...(partial.finalCta || {}) },
    solucionesPage: { ...DEFAULT_SITE_CONFIG.solucionesPage, ...(partial.solucionesPage || {}) },
    solutions: { ...DEFAULT_SITE_CONFIG.solutions, ...(partial.solutions || {}) },
    laboratoriosPage: { ...DEFAULT_SITE_CONFIG.laboratoriosPage, ...(partial.laboratoriosPage || {}) },
    labs: Array.isArray(partial.labs) && partial.labs.length > 0 ? partial.labs : DEFAULT_SITE_CONFIG.labs,
    nosotros: { ...DEFAULT_SITE_CONFIG.nosotros, ...(partial.nosotros || {}) },
    flujoDigital: {
      ...DEFAULT_SITE_CONFIG.flujoDigital,
      ...(partial.flujoDigital || {}),
      scanners:
        Array.isArray(partial.flujoDigital?.scanners) && partial.flujoDigital.scanners.length > 0
          ? partial.flujoDigital.scanners
          : DEFAULT_SITE_CONFIG.flujoDigital.scanners,
    },
    catalogoPage: { ...DEFAULT_SITE_CONFIG.catalogoPage, ...(partial.catalogoPage || {}) },
    legalOverrides: { ...DEFAULT_SITE_CONFIG.legalOverrides, ...(partial.legalOverrides || {}) },
  };
}

export function getMergedSolutions(config: SiteConfig): Solution[] {
  return SOLUTIONS.map((sol) => {
    const ov = config.solutions?.[sol.slug];
    if (!ov) return sol;
    return {
      ...sol,
      name: ov.name?.trim() || sol.name,
      short: ov.short?.trim() || sol.short,
      claim: ov.claim?.trim() || sol.claim,
      intro: ov.intro?.trim() || sol.intro,
      image: ov.image?.trim() || sol.image,
      video: ov.video !== undefined ? ov.video || undefined : sol.video,
      bullets: Array.isArray(ov.bullets) && ov.bullets.length > 0 ? ov.bullets : sol.bullets,
      specs: Array.isArray(ov.specs) && ov.specs.length > 0 ? ov.specs : sol.specs,
    };
  });
}

export function parseLabHours(hoursText: string): [string, string][] {
  return hoursText
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const idx = part.indexOf(":");
      if (idx === -1) return [part, ""];
      return [part.slice(0, idx).trim(), part.slice(idx + 1).trim()];
    });
}

export function useSiteConfig(): SiteConfig {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);

  useEffect(() => {
    const load = () => {
      try {
        const saved = localStorage.getItem(SITE_CONFIG_STORAGE_KEY);
        if (saved) setConfig(mergeSiteConfig(JSON.parse(saved)));
      } catch {}
    };
    load();

    fetch("/api/site-config")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.ok && d.config && Object.keys(d.config).length > 0) {
          const merged = mergeSiteConfig(d.config);
          setConfig(merged);
          try {
            localStorage.setItem(SITE_CONFIG_STORAGE_KEY, JSON.stringify(merged));
          } catch {}
        }
      })
      .catch(() => {});

    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);

  return config;
}
