export type PostKind = "course" | "news";
export type PostStatus = "published" | "draft" | "trash";

export type ChangelogEntry = {
  id: string;
  version: string;
  date: string;
  title: string;
  tag: "Diseño & UX" | "Backoffice" | "Arquitectura" | "Lanzamiento";
  summary: string;
  details: { area: string; items: string[] }[];
};

export type BackofficePost = {
  id: string;
  kind: PostKind;
  tag: string;
  date: string;
  title: string;
  slug: string;
  metaTitle: string;
  metaDesc: string;
  html: string;
  image?: string;
  status: PostStatus;
};

export type AutoNews = { id: string; source: string; date: string; title: string; summary: string; url?: string };
export type PendingClinic = { id: string; clinic: string; doctor: string; email: string; dni: string; colegiado: string; lab: string; approved: boolean };
export type LabCase = {
  id: string;
  clinic: string;
  doctor: string;
  patient: string;
  deliveryDate: string;
  product: string;
  type: string;
  lab: string;
  date: string;
  stage: string;
  reviewedBy: string;
  opened: boolean;
  files: string[];
};

export const BACKOFFICE_STORAGE_KEY = "tcd_backoffice_v5";

export const INITIAL_POSTS: BackofficePost[] = [
  {
    id: "c1",
    kind: "course",
    tag: "Formación",
    date: "Marzo 2027",
    title: "Taller práctico de flujo digital y MARPE sobre microtornillos",
    slug: "taller-flujo-digital-marpe-microtornillos",
    metaTitle: "Taller MARPE y Flujo Digital 3D · TCD Ortodoncia",
    metaDesc: "Formación práctica para ortodoncistas sobre alineación CBCT + STL y férulas guiadas.",
    html: "<p>Sesión clínica presencial y online para equipos de ortodoncia. Revisaremos alineación de escaneado intraoral con CBCT y diseño de férulas de inserción guiada.</p>",
    image: "/assets/tcd/marpe-sinterizado-microtornillos.jpg",
    status: "published",
  },
  {
    id: "c2",
    kind: "course",
    tag: "Congreso",
    date: "Congresos SEDO",
    title: "Participación y talleres prácticos en congresos nacionales de ortodoncia",
    slug: "talleres-congresos-nacionales-ortodoncia",
    metaTitle: "Talleres y Congresos · TCD Ortodoncia",
    metaDesc: "Flujos digitales completos desde escaneado intraoral y dispositivos de apnea.",
    html: "<p>Presentación de flujos digitales completos desde escaneado intraoral, cementado 3D y dispositivos intraorales de apnea D.A.M.A. TCD®.</p>",
    image: "/assets/tcd/laboratorio-tcd.jpg",
    status: "published",
  },
  {
    id: "c3",
    kind: "course",
    tag: "Formación",
    date: "Próxima edición",
    title: "Borrador: Curso D.A.M.A. TCD® y dispositivos de apnea en nylon",
    slug: "curso-dama-tcd-apnea-nylon",
    metaTitle: "Curso D.A.M.A. TCD® · Apnea del Sueño",
    metaDesc: "Protocolo clínico y toma de registro constructivo para dispositivos intraorales.",
    html: "<p>Pendiente de confirmar fechas definitivas con el ponente y adjuntar programa en PDF.</p>",
    image: "/assets/tcd/lateral.jpg",
    status: "draft",
  },
  {
    id: "n1",
    kind: "news",
    tag: "Novedad técnica",
    date: "Noviembre 2026",
    title: "Cementado indirecto y directo 3D con cubetas impresas de alta precisión",
    slug: "cementado-indirecto-directo-3d-cubetas",
    metaTitle: "Cementado Indirecto 3D · TCD Ortodoncia",
    metaDesc: "Guías de inserción compatibles con 3M APC Flash-Free.",
    html: "<p>Guías de inserción de alta precisión compatibles con <strong>3M APC Flash-Free</strong> y cualquier sistema de brackets del mercado.</p>",
    image: "/assets/tcd/IBT-02.jpg",
    status: "published",
  },
  {
    id: "n2",
    kind: "news",
    tag: "Actualidad científica",
    date: "Nylon PA12",
    title: "Resina High Torque Soft Memory e impresión en Nylon PA12 para apnea",
    slug: "resina-high-torque-nylon-pa12-apnea",
    metaTitle: "Nylon PA12 y Resina High Torque · TCD Ortodoncia",
    metaDesc: "Nuevas resinas con memoria elástica y dispositivos DDBG en nylon biocompatible.",
    html: "<p>Incorporamos nuevas resinas con memoria elástica y dispositivos DDBG en nylon biocompatible regulable en protrusión.</p>",
    image: "/assets/tcd/IMG_9362-scaled.jpg",
    status: "published",
  },
];

export const INITIAL_RSS: AutoNews[] = [
  {
    id: "r1",
    source: "PubMed · Ortodoncia Clínica",
    date: "Hace 2 días",
    title: "Precisión comparativa en férulas quirúrgicas 3D para microimplantes palatinos",
    summary: "Estudio clínico sobre estabilidad primaria y menor desviación angular en protocolos MARPE guiados por CBCT.",
  },
  {
    id: "r2",
    source: "Sleep Medicine Reviews",
    date: "Hace 4 días",
    title: "Eficacia a largo plazo de los dispositivos de avance mandibular (DAM) regulables",
    summary: "Revisión multicéntrica sobre adherencia y confort en pacientes con apnea leve y moderada.",
  },
];

export const INITIAL_CASES: LabCase[] = [
  { id: "CAS-2084", clinic: "Clínica Dental Bahía", doctor: "Dra. Elena Ruiz", patient: "M.ª Carmen López", deliveryDate: "12/12/2026", product: "MARPE Power-Screw", type: "STL + DICOM", lab: "NAS Santander", date: "Hoy · 09:15", stage: "En diseño CAD", reviewedBy: "Alberto Pérez", opened: true, files: ["maxilar_sup.stl", "maxilar_inf.stl", "cbct_paciente.dcm"] },
  { id: "CAS-2083", clinic: "Ortodoncia Atlántico", doctor: "Dr. Marcos León", patient: "Carlos Méndez", deliveryDate: "14/12/2026", product: "D.A.M.A.-2 ® Nylon", type: "STL + Registro", lab: "NAS Las Palmas", date: "Hoy · 08:40", stage: "Producción 8h", reviewedBy: "Juan Luis Mejías", opened: true, files: ["escaneo_dual.stl", "avance_mordida.stl"] },
  { id: "CAS-2082", clinic: "Instituto Dental Norte", doctor: "Dr. Pablo Sáez", patient: "Exp. 17595", deliveryDate: "15/12/2026", product: "Férula Oclusal NYLON", type: "STL", lab: "NAS Santander", date: "Ayer · 17:20", stage: "Recibido", reviewedBy: "Sin revisar", opened: false, files: ["lower_jaw.stl", "upper_jaw.stl"] },
];

export const INITIAL_CLINICS: PendingClinic[] = [
  { id: "cl1", clinic: "Clínica Dental Bahía", doctor: "Dra. Elena Ruiz", email: "elena@clinicabahia.es", dni: "72091843K", colegiado: "39001482", lab: "Santander", approved: false },
  { id: "cl2", clinic: "Ortodoncia Atlántico", doctor: "Dr. Marcos León", email: "mleon@ortodonciaatlantico.es", dni: "43812055M", colegiado: "35002190", lab: "Las Palmas", approved: true },
  { id: "cl3", clinic: "Instituto Dental Norte", doctor: "Dr. Pablo Sáez", email: "direccion@dentalnorte.es", dni: "13940218P", colegiado: "39002011", lab: "Santander", approved: false },
];

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    id: "v2.13",
    version: "v2.13",
    date: "30 Dic 2026",
    title: "Autoguardado de Fotos, Selección Masiva IPC y Grupos/Subgrupos en Tarifas",
    tag: "Backoffice",
    summary: "Guardado automático al subir imágenes en Contenidos Web (incluido Apnea DAMA TCD), botones Seleccionar/Deseleccionar todos en Tarifas y selector/creación de nuevas familias y subgrupos.",
    details: [
      {
        area: "Contenidos Web (/admin)",
        items: [
          "Autoguardado inmediato al subir cualquier imagen (Portada, Por qué TCD, Apnea DAMA TCD, Soluciones, Nosotros y Logo) para que no desaparezca al refrescar.",
          "Compresión de imagen optimizada (960px, JPG 78%) y avisos explícitos si el navegador supera la cuota de caché local.",
        ],
      },
      {
        area: "Tarifas (% IPC y Catálogo)",
        items: [
          "Nuevos botones «Seleccionar todos» y «Deseleccionar todos» con contador en vivo de artículos incluidos/excluidos de la subida masiva IPC.",
          "Selector dinámico de Subgrupo según la familia elegida y opciones «+ Nueva familia / grupo...» y «+ Nuevo subgrupo...» para crear categorías desde cero.",
          "Cabecera de columnas clara en Tarifas (IPC · Artículo · Precio base · Con IPC · Acción) y confirmación de seguridad antes de borrar un artículo.",
        ],
      },
      {
        area: "Orden y claridad en /admin",
        items: [
          "Reordenado el menú lateral priorizando la operativa diaria (Casos, Aprobar clínicas, Tarifas y Contenidos Web antes de Cursos/Noticias).",
          "Actualizada la cabecera «Ocupación / Col.» en la tabla de Aprobar clínicas.",
        ],
      },
    ],
  },
  {
    id: "v2.12",
    version: "v2.12",
    date: "28 Dic 2026",
    title: "Gestor Integral de Contenidos Web, Tarifas Avanzadas y Hoja A4 Limpia",
    tag: "Backoffice",
    summary: "Nueva pestaña Contenidos Web en /admin con 8 secciones editables sin código, acceso rápido flotante para administradores, control total de tarifas con Deshacer y exclusiones IPC, impresión A4 solo con la prescripción y doble email de caso.",
    details: [
      {
        area: "Gestor Integral Contenidos Web (/admin + /api/site-config)",
        items: [
          "8 pestañas editables en vivo: Marca/Logo/Menú/Footer, Portada (Hero, 4 cifras, Por qué TCD, Apnea, Testimonios, FAQs y CTA), las 7 Soluciones (fotos, vídeo MP4, textos y bullets), Laboratorios (sedes, horarios, teléfonos y fotos), Nosotros (textos, 3 fotos y Empleo), Flujo Digital (textos y marcas de escáneres), Catálogo y Textos Legales (Aviso Legal, Privacidad y Cookies).",
          "Subida de imágenes desde el ordenador con compresión automática, vista previa directa («Ver página ↗») y restauración a valores originales de fábrica.",
          "Botón flotante «✎ Editar esta página» visible exclusivamente para administradores al navegar por la web pública.",
          "Nueva tabla public.site_config con políticas RLS añadida en supabase/schema.sql.",
        ],
      },
      {
        area: "Tarifas Avanzadas (% IPC y CRUD)",
        items: [
          "Confirmación de seguridad («¿Estás seguro de esta acción?») antes de aplicar cualquier subida o bajada masiva de precios.",
          "Botón «↶ Deshacer» con historial para revertir el último cambio en un clic.",
          "Checkboxes por artículo para excluir referencias concretas del % IPC («Sin IPC») y alta, edición y borrado de artículos por familia.",
        ],
      },
      {
        area: "Prescripción, Hoja A4 y Correos",
        items: [
          "Impresión DIN A4 limpia en /enviar-caso: ocultas la barra superior, la cabecera general y la lista de archivos adjuntos (se imprime únicamente la prescripción).",
          "Botón principal de Alineadores 4D SMA (/soluciones/digital-3d) redirigido a /acceso para elegir entre Perfect Aligner, Aparatología general o hoja PDF.",
          "Doble notificación por correo en /api/cases (copia automática para el laboratorio y para la clínica, lista para producción con Resend).",
        ],
      },
    ],
  },
  {
    id: "v2.11",
    version: "v2.11",
    date: "18 Dic 2026",
    title: "Cierre Pre-Lanzamiento + Modificaciones Integrales Web TCD",
    tag: "Lanzamiento",
    summary: "Selector de idiomas con banderas, catálogo público unificado sin precios, alta ampliada + solicitud de tarifas, favoritas y hoja A4 en /enviar-caso, y diagnóstico pre-lanzamiento (/api/health).",
    details: [
      {
        area: "Barra Superior, Flujo Digital y Catálogo",
        items: [
          "Selector de idiomas con banderas en la barra superior (traducción automática limpia a múltiples idiomas).",
          "Catálogo público (/catalogo) unificado con el mismo acordeón de 521 referencias y botón Prescribir, ocultando precios hasta aprobación (/api/catalogo).",
          "Retirado el texto temporal de canales externos en /flujo-digital.",
        ],
      },
      {
        area: "Acceso Clínicas y Solicitar Alta (/acceso)",
        items: [
          "Disclaimer oficial y botón «Enviar solicitud» al pulsar Ver tarifas cuando la clínica aún no está aprobada por administración.",
          "Formulario de Solicitar alta ampliado con Nombre, Apellidos, Ocupación (desplegable + Otros), Dirección, CP, Ciudad, Provincia, Teléfono y Nº de colegiado.",
        ],
      },
      {
        area: "Enviar Caso Digital y Hoja de Trabajo A4 (/enviar-caso)",
        items: [
          "Paso 2: autorrelleno automático desde el alta, campo Dirección editable, fecha de envío al laboratorio sin días pasados, y botones «+ Añadir a favoritas» y «★ Favoritas».",
          "Paso 3: campos «Otros aparatos» y «Comentario de pedido», nuevos ejemplos en Preferencias fijas y Observaciones de gestión, botón × para eliminar archivos y eliminación del botón NAS.",
          "Hoja resumen imprimible optimizada al formato compacto de hoja de trabajo en 1 DIN A4.",
        ],
      },
      {
        area: "Pre-Lanzamiento y Sincronización Final",
        items: [
          "Endpoint /api/health (solo admin), interruptor SEO NEXT_PUBLIC_ALLOW_INDEX, /formacion conectado a /api/posts y supabase/schema.sql alineado con src/lib/db.ts.",
        ],
      },
    ],
  },
  {
    id: "v2.10",
    version: "v2.10",
    date: "17 Dic 2026",
    title: "Cierre de Backend: Persistencia en Servidor de Cursos, Noticias y Tarifas (% IPC)",
    tag: "Arquitectura",
    summary: "Sincronización completa del panel de administración (/admin) con el servidor para publicaciones editoriales y tarifas dinámicas con % IPC y overrides.",
    details: [
      {
        area: "Publicaciones y Tarifas en Servidor",
        items: [
          "Nueva ruta /api/posts (GET público; POST/DELETE solo admin) con sanitización anti-XSS y sincronización en vivo desde /admin.",
          "Endpoint /api/tarifas ampliado con PATCH administrativo para persistir % IPC global y ajustes individuales de las 521 referencias.",
          "Capa de backend completa lista para enlazar con Supabase EU y producción en el lanzamiento.",
        ],
      },
    ],
  },
  {
    id: "v2.9",
    version: "v2.9",
    date: "16 Dic 2026",
    title: "Persistencia Real de Casos y Clínicas (/api/cases, /api/clinics) + Vídeo 4D SMA",
    tag: "Arquitectura",
    summary: "Capa unificada de base de datos con soporte Supabase EU y respaldo en memoria, endpoints protegidos para casos y altas de clínicas, e integración del vídeo real del alineador 4D SMA en horizontal.",
    details: [
      {
        area: "Backend y Persistencia",
        items: [
          "Capa unificada src/lib/db.ts preparada para Supabase EU REST con fallback automático en memoria.",
          "Nuevas rutas /api/cases y /api/clinics (GET/PATCH solo admin; POST con validación de origen, rate limiting y honeypot).",
          "Formularios de /enviar-caso, /acceso (Solicitar alta) y panel /admin conectados en vivo a las nuevas APIs.",
          "Validación de clínicas aprobadas (approved = true) y registro de auditoría (audit_logs) en /api/auth/session.",
          "Envío transaccional de correos (src/lib/mailer.ts + /api/contact) conectado al formulario de /contacto.",
        ],
      },
      {
        area: "Catálogo y Soluciones",
        items: [
          "Integrado el vídeo real del alineador 4D SMA en agua caliente en /soluciones/digital-3d, recortado a formato horizontal 4:3 (800×600) sin bandas negras.",
        ],
      },
    ],
  },
  {
    id: "v2.8",
    version: "v2.8",
    date: "15 Dic 2026",
    title: "Refuerzo de Seguridad: Protección RSS, Anti-CSRF, Sanitización XSS y Anti-Bots",
    tag: "Arquitectura",
    summary: "Cierre de endpoints de noticias bajo sesión administrativa, validación de origen en peticiones de sesión, saneado HTML anti-XSS y protección anti-bots en formularios.",
    details: [
      {
        area: "Protección de APIs y Sesiones",
        items: [
          "Endpoint /api/rss restringido exclusivamente a administradores autenticados y protegido con rate limiting.",
          "Validación anti-CSRF (Origin/Referer) en inicio y cierre de sesión (/api/auth/session).",
        ],
      },
      {
        area: "Saneado HTML y Formularios Públicos",
        items: [
          "Sanitización HTML anti-XSS (sanitizeRichHtml) aplicada antes de renderizar noticias y cursos en /formacion/[slug].",
          "Añadido campo honeypot invisible anti-bots en el formulario de /contacto.",
        ],
      },
    ],
  },
  {
    id: "v2.7",
    version: "v2.7",
    date: "14 Dic 2026",
    title: "Autenticación Real en Servidor y Protección Privada de Tarifas (/api/tarifas)",
    tag: "Arquitectura",
    summary: "Conexión integral de los accesos privados (/admin, /acceso y /catalogo) con sesiones HttpOnly verificadas en servidor y carga protegida del tarifario.",
    details: [
      {
        area: "Sesiones HttpOnly (/api/auth/session)",
        items: [
          "Inicio y cierre de sesión reales en /admin, /acceso y /catalogo validados en servidor mediante cookie HttpOnly firmada.",
          "Sincronización automática entre el portal de clínicas y el catálogo privado.",
        ],
      },
      {
        area: "Protección de Tarifas (/api/tarifas)",
        items: [
          "Las 521 referencias del tarifario privado se sirven exclusivamente desde servidor tras validar la sesión activa, evitando su exposición en el código público.",
        ],
      },
    ],
  },
  {
    id: "v2.6",
    version: "v2.6",
    date: "11 Dic 2026",
    title: "Blindaje de Seguridad HTTP, Sesiones HttpOnly, Validación STL y Base RLS",
    tag: "Arquitectura",
    summary: "Implementación de cabeceras de seguridad HTTP, endpoints protegidos para sesiones y tarifas, validación estricta de archivos clínicos y esquema RLS para base de datos europea.",
    details: [
      {
        area: "Seguridad de red, sesiones y APIs",
        items: [
          "Activadas cabeceras HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy y Permissions-Policy en toda la web.",
          "Sesiones firmadas con HMAC-SHA256 en cookies HttpOnly (/api/auth/session) con protección anti-fuerza bruta (rate limiting).",
          "Endpoint privado /api/tarifas protegido tras autenticación verificada.",
        ],
      },
      {
        area: "Validación clínica y Base de Datos",
        items: [
          "Filtro estricto de extensiones clínicas (.stl, .ply, .obj, .dcm, .zip, .pdf, imágenes), límite de 50 MB y sanitización de nombres en /enviar-caso.",
          "Esquema Postgres con Row Level Security (RLS) por clínica y rol administrador preparado para despliegue en región UE.",
        ],
      },
    ],
  },
  {
    id: "v2.5",
    version: "v2.5",
    date: "10 Dic 2026",
    title: "Ficha Imprimible de Casos en /admin y SEO Técnico Completo por Ruta",
    tag: "Arquitectura",
    summary: "Modal de vista rápida e impresión clínica para cada pedido en /admin y optimización SEO individualizada por ruta con sitemap.xml dinámico.",
    details: [
      {
        area: "Backoffice (/admin → Casos STL/DICOM)",
        items: [
          "Botón 'Ver ficha' en cada caso con vista rápida de clínica, doctor, paciente, entrega, archivos adjuntos e impresión directa en PDF.",
          "Marcado automático de lectura ('Pendientes de abrir') al consultar la ficha o descargar archivos.",
        ],
      },
      {
        area: "SEO Técnico (/sitemap.xml, /robots.txt y Metadata)",
        items: [
          "Títulos, descripciones y OpenGraph específicos en todas las rutas públicas y fichas de soluciones.",
          "Generación automática de /sitemap.xml y /robots.txt preparados para el lanzamiento en tcdortodoncia.com.",
        ],
      },
    ],
  },
  {
    id: "v2.4",
    version: "v2.4",
    date: "10 Dic 2026",
    title: "Edición Individual de Tarifas, Prescripción Imprimible PDF y Control RGPD",
    tag: "Backoffice",
    summary: "Buscador y ajuste individual por referencia en Tarifas (% IPC), impresión directa de hoja clínica en /enviar-caso y acceso permanente a preferencias de cookies.",
    details: [
      {
        area: "Tarifas (/admin → Tarifas % IPC)",
        items: [
          "Añadido buscador sobre las 521 referencias para modificar precios base individuales además del ajuste masivo por porcentaje (% IPC).",
          "Sincronización directa de los precios individuales y el % IPC en el tarifario privado de /catalogo y /acceso.",
        ],
      },
      {
        area: "Enviar Caso (/enviar-caso) y RGPD",
        items: [
          "Botón 'Imprimir prescripción (PDF)' en el resumen final del envío con todos los datos clínicos, checks marcados y observaciones.",
          "Enlace permanente 'Configurar cookies' en el pie de página para reabrir el panel de preferencias en cualquier momento.",
        ],
      },
    ],
  },
  {
    id: "v2.3",
    version: "v2.3",
    date: "09 Dic 2026",
    title: "Checks Reales de Prescripción, Bandeja de Casos NAS y Banner RGPD Configurable",
    tag: "Arquitectura",
    summary: "Incorporación de los checks clínicos exactos de las 14 familias de prescripción, bandeja de casos mejorada en el backoffice y banner de privacidad configurable.",
    details: [
      {
        area: "Prescripción Digital (/enviar-caso)",
        items: [
          "Checks dinámicos por familia clínica (Retención, Funcional, Expansión, Anclaje, Cementado Indirecto, Férulas, Disyunción, Modelos, Sagital, Bandas, Alineadores, MARPE, Apnea y Otros).",
          "Añadidos campos de Nº de colegiado y Preferencias fijas del Doctor/a incluidos en el resumen de envío.",
        ],
      },
      {
        area: "Backoffice (/admin) y RGPD",
        items: [
          "Bandeja de Casos STL/DICOM con buscador, contador de Pendientes de abrir, fecha de entrega, selector Revisado por y estado Con errores.",
          "Banner de cookies RGPD discreto con panel de preferencias por categoría enlazado a /legal/cookies.",
        ],
      },
    ],
  },
  {
    id: "v2.2",
    version: "v2.2",
    date: "04 Dic 2026",
    title: "Media Real de Férulas Oclusales NYLON, Favicon TCD y Recogida Unificada",
    tag: "Diseño & UX",
    summary: "Actualización de fotografía y vídeo demostrativo de Férulas Oclusales NYLON, incorporación de favicon corporativo y unificación de sede Santander - Bilbao en recogida física.",
    details: [
      {
        area: "Soluciones y Marca",
        items: [
          "Sustituida la imagen y vídeo de Férulas Oclusales NYLON por el material real de estudio y controles de reproducción en la ficha.",
          "Incorporado favicon corporativo con el isotipo de los 3 círculos de TCD Ortodoncia.",
        ],
      },
      {
        area: "Enviar Caso (/enviar-caso) y Textos Legales",
        items: [
          "Unificados Santander y Bilbao en un único recuadro 'TCD Santander - Bilbao' en el modo Solicitar recogida gratuita, manteniendo el mismo estilo que el envío digital.",
          "Integrados los textos oficiales completos de Aviso Legal, Política de Privacidad de datos y Política de Cookies de tcdortodoncia.com junto con el copyright del pie de página.",
        ],
      },
    ],
  },
  {
    id: "v2.1",
    version: "v2.1",
    date: "03 Dic 2026",
    title: "Actualización Integral del Documento de Mejoras TCD (Soluciones, IPC, Flujo y Portal)",
    tag: "Arquitectura",
    summary: "Aplicación completa de los cambios de contenido, fotos, ajuste masivo de tarifas (% IPC), nuevo orden de prescripción y recogida física simplificada.",
    details: [
      {
        area: "Soluciones y Laboratorios",
        items: [
          "Nuevas fichas oficiales: Alineadores 4D SMA, D.A.M.A.-2 ® (con foto real), Férulas Oclusales NYLON (con vídeo) y Nuevo retenedor digital (2×1).",
          "Actualizadas las fotografías de TCD Santander - Bilbao y TCD Las Palmas (proyección CAD) y 3Shape en primera posición en Flujo Digital.",
          "Ajustados textos exactos de diseño CAD/CBCT e impresión 3D en /flujo-digital.",
        ],
      },
      {
        area: "Tarifas (% IPC), /acceso y /enviar-caso",
        items: [
          "Nueva herramienta en /admin (Tarifas % IPC) para actualizar en bloque las 521 referencias del tarifario privado.",
          "Portal /acceso simplificado: botón único 'Enviar caso ahora', Perfect Aligner a 3dchecker.perfectaligner.com/login y acceso unificado.",
          "Nuevo orden en /enviar-caso (1. Laboratorio Santander-Bilbao / Las Palmas → 2. Datos clínica con autorrelleno → 3. Paciente, prescripción y archivos) y recogida física simplificada (WhatsApp, teléfono o email a cad@ / cadcam@ + hoja A4 PDF).",
        ],
      },
    ],
  },
  {
    id: "v2.0",
    version: "v2.0",
    date: "02 Dic 2026",
    title: "Análisis de Plataforma Actual y Estructuración de Prescripciones Reales",
    tag: "Backoffice",
    summary: "Auditoría de la plataforma de prescripciones (13 familias clínicas, estados de pedido y subida de archivos STL/DICOM) para replicar el flujo en la nueva web.",
    details: [
      {
        area: "Mapeo de plataforma y prescripciones",
        items: [
          "Extraídas y estructuradas las 13 familias reales de prescripción clínica, estados de caso y flujo de direcciones/archivos STL-DICOM.",
          "Preparación de la estructura interna para el ajuste masivo de precios (% IPC) y el nuevo orden del asistente de envío de casos.",
        ],
      },
    ],
  },
  {
    id: "v1.9",
    version: "v1.9",
    date: "01 Dic 2026",
    title: "Material Real de Laboratorio: MARPE Sinterizado y Vídeo Resina Memoria Elástica",
    tag: "Diseño & UX",
    summary: "Incorporación de fotografía real de MARPE sinterizado sobre microtornillos y vídeo demostrativo de férula/resina de memoria elástica en las secciones clave.",
    details: [
      {
        area: "Soluciones y Flujo Digital (/flujo-digital y /soluciones/marpe-microimplantes)",
        items: [
          "Sustituida la imagen de MARPE por fotografía real de estudio del disyuntor sinterizado sobre modelo impreso.",
          "Integrado vídeo demostrativo en bucle de férula en resina con memoria elástica y estuche TCD en /flujo-digital.",
        ],
      },
    ],
  },
  {
    id: "v1.8",
    version: "v1.8",
    date: "30 Nov 2026",
    title: "Tarifario Privado (521 Referencias) Unificado en Catálogo y /acceso",
    tag: "Arquitectura",
    summary: "Integración completa del tarifario oficial a ancho completo con filtro por defecto en 'Todas', subfamilias, buscador y sesión compartida entre /acceso y /catalogo.",
    details: [
      {
        area: "Catálogo y Portal (/catalogo y /acceso)",
        items: [
          "Cargadas 521 referencias reales en 5 familias con selección inicial 'Todas (521)', contadores y subfiltro por subfamilia.",
          "Sesión unificada: al iniciar sesión en /acceso se desbloquea automáticamente el tarifario completo también en /catalogo.",
          "Acordeones visuales a ancho completo con enlace directo 'Prescribir' hacia /enviar-caso.",
        ],
      },
    ],
  },
  {
    id: "v1.7",
    version: "v1.7",
    date: "30 Nov 2026",
    title: "Logotipo con Tipografía Original y Hoja de Prescripción Oficial",
    tag: "Diseño & UX",
    summary: "Ajuste tipográfico del logotipo horizontal respetando la fuente original de TCD e integración de la hoja de prescripción A4 actualizada en el portal.",
    details: [
      {
        area: "Identidad visual y marca",
        items: [
          "Actualizado el logotipo horizontal en cabecera y pie con tipografía geométrica fiel a la identidad original de TCD Ortodoncia.",
        ],
      },
      {
        area: "Portal Clínicas (/acceso)",
        items: [
          "Integrada la descarga directa de la Hoja de Prescripción A4 actualizada en PDF.",
          "Inicio de auditoría técnica sobre la web actual y coordinación con Sígarus.",
        ],
      },
    ],
  },
  {
    id: "v1.6",
    version: "v1.6",
    date: "24 Nov 2026",
    title: "Páginas Dedicadas /formacion/[slug], CTAs por Fecha y Nofollow SEO",
    tag: "Diseño & UX",
    summary: "Sustitución del modal de lectura por páginas editoriales propias, detección automática de cursos pasados/próximos y blindaje SEO en enlaces externos.",
    details: [
      {
        area: "Lectura editorial (/formacion/[slug])",
        items: [
          "Nueva ruta dedicada por cada curso y noticia con cabecera, imagen destacada, formato HTML completo y retorno directo a /formacion.",
          "Eliminado el popup modal en favor de una experiencia de lectura nativa e indexable.",
          "Botón 'Leer noticia completa' diferenciado exclusivamente para noticias.",
        ],
      },
      {
        area: "Lógica temporal y SEO",
        items: [
          "Detección automática de fecha en formaciones: las ediciones futuras muestran 'Solicitar plaza / inscripción' (/contacto) y las pasadas 'Ver resumen de la edición'.",
          "Añadido atributo rel='nofollow noopener noreferrer' en enlaces a fuentes externas de noticias RSS.",
          "Nuevo timeline vertical centrado tipo acordeón con buscador de texto completo en este Registro de cambios.",
        ],
      },
    ],
  },
  {
    id: "v1.5",
    version: "v1.5",
    date: "23 Nov 2026",
    title: "RSS Científico en Vivo (/api/rss), Aprobar Clínicas y Prescripción STL",
    tag: "Backoffice",
    summary: "Conexión real con PubMed y Google News Dental ES desde servidor, más preparación completa del flujo de archivos STL/DICOM.",
    details: [
      {
        area: "Cron RSS en vivo (/api/rss)",
        items: [
          "Endpoint serverless que consulta en directo PubMed (ortodoncia/apnea/MARPE) y Google News Odontología ES.",
          "Filtrado automático de competencia directa y resúmenes editoriales limpios listos para aprobar con un clic.",
        ],
      },
      {
        area: "Clínicas y Casos STL/DICOM",
        items: [
          "Renombrado de sección a 'Aprobar clínicas' con verificación de DNI/NIF y Nº de Colegiado para liberar tarifas.",
          "Bandeja de casos en /admin preparada con badges de archivos recibidos (.stl, .dcm, .pdf) y estado de producción.",
          "Indicaciones dinámicas de archivos requeridos por aparato en el formulario público /enviar-caso.",
        ],
      },
    ],
  },
  {
    id: "v1.4",
    version: "v1.4",
    date: "20 Nov 2026",
    title: "Backoffice SaaS, Papelera, Editor Tiptap y Log de Cambios",
    tag: "Backoffice",
    summary: "Rediseño integral del panel privado /admin con editor visual profesional, gestión de borradores/papelera y registro de versiones en vivo.",
    details: [
      {
        area: "Editor Visual (Tiptap + SEO)",
        items: [
          "Integración de editor enriquecido tipo WordPress/Notion (H2, H3, negrita, listas, citas, enlaces e imágenes inline).",
          "Inspector lateral con guardado de Borradores, subida de imagen destacada y panel SEO con vista previa real en Google (SERP).",
        ],
      },
      {
        area: "Organización & Papelera",
        items: [
          "Separación simétrica entre Dashboard, Cursos y Formación, Noticias (con cola Cron RSS) y Casos/Clínicas.",
          "Papelera de reciclaje integrada con opciones de Restaurar o Eliminar permanentemente.",
          "Miniaturas reales a la izquierda de cada entrada y mejora general de legibilidad.",
        ],
      },
    ],
  },
  {
    id: "v1.3",
    version: "v1.3",
    date: "19 Nov 2026",
    title: "Reestructuración de Formación/Noticias y Limpieza de Sedes",
    tag: "Diseño & UX",
    summary: "Separación pública en /formacion entre cursos propios y noticias del sector, más ajustes solicitados en la reunión del 17 de noviembre.",
    details: [
      {
        area: "Página /formacion",
        items: [
          "Separación clara en dos bloques: Formación/Cursos TCD y Noticias/Actualidad del sector.",
          "Sincronización directa con las publicaciones del panel privado.",
        ],
      },
      {
        area: "Ajustes de contenido y marca",
        items: [
          "Eliminación de sede Bilbao (cerrada) en toda la web, footer, contacto, legales y llms.txt.",
          "Sustitución de Ortodoncia Lingual por Cementado indirecto y directo 3D.",
          "Logotipo SVG público a color con animación escalonada uniforme al pasar el ratón.",
        ],
      },
    ],
  },
  {
    id: "v1.2",
    version: "v1.2",
    date: "18 Nov 2026",
    title: "Envío de Casos a Ancho Completo y Portal Clínicas (/acceso)",
    tag: "Arquitectura",
    summary: "Optimización del flujo de prescripción digital y control de registro profesional para tarifas.",
    details: [
      {
        area: "Wizard /enviar-caso",
        items: [
          "Eliminada la barra lateral derecha para que el formulario ocupe todo el ancho.",
          "Sustituidos botones de escáneres externos (protección SEO) por selector de formato de archivo.",
          "Añadida casilla legal obligatoria de confirmación y firma de prescripción médica.",
        ],
      },
      {
        area: "Portal /acceso",
        items: [
          "Eliminada pestaña Visor Demo y unificada la descarga a una única Hoja de Prescripción.",
          "Añadidos campos obligatorios de DNI/NIF y Nº de Colegiado en el alta de clínicas.",
        ],
      },
    ],
  },
  {
    id: "v1.0",
    version: "v1.0",
    date: "10 Nov 2026",
    title: "Lanzamiento Inicial Demo CRO B2B (Titanium Lab)",
    tag: "Lanzamiento",
    summary: "Primera versión completa desplegada en Vercel con Next.js 16 SSG, catálogo filtrable, asistente TCD Assist y blindaje HTTPS/RGPD.",
    details: [
      {
        area: "Infraestructura & SEO/GEO",
        items: [
          "20 rutas estáticas ultrarrápidas en Next.js 16 (Turbopack) con protección noindex.",
          "Marcado Schema DentalLaboratory + archivo /llms.txt para buscadores IA.",
          "Corrección de enlaces HTTP inseguros y blindaje anti-hidratación.",
        ],
      },
    ],
  },
];

export const toSlug = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
