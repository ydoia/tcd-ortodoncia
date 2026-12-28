"use client";
import Image from "next/image";
import Link from "next/link";
import { LEGAL_PAGES } from "@/lib/legal";
import { getMergedSolutions, parseLabHours, useSiteConfig } from "@/lib/siteConfig";
import { Arrow, Check, Phone, Pin, Truck, Upload, WhatsApp } from "./Icons";

export function SolucionesView() {
  const config = useSiteConfig();
  const solutions = getMergedSolutions(config);
  const p = config.solucionesPage;

  return (
    <section className="bg-bone py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="tag text-titanium">{p.tag}</p>
          <h1 className="font-display text-4xl lg:text-5xl mt-3 leading-[1.05]">{p.title}</h1>
          <p className="text-graphite/60 mt-3">{p.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((s) => (
            <Link key={s.slug} href={`/soluciones/${s.slug}`} className="group bg-white rounded-3xl overflow-hidden ring-1 ring-black/5 flex flex-col">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  unoptimized={s.image.startsWith("data:") || s.image.startsWith("http")}
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 text-xs font-semibold bg-graphite/90 text-amber px-3.5 py-1.5 rounded-full">{s.short}</span>
              </div>
              <div className="p-7 flex-1 flex flex-col">
                <h2 className="font-display text-2xl lg:text-3xl group-hover:text-amber transition-colors">{s.name}</h2>
                <p className="text-graphite/60 text-sm mt-2 flex-1">{s.intro}</p>
                <div className="mt-6 pt-5 border-t border-graphite/10 flex items-center justify-between text-sm font-semibold">
                  <span>Ver especificaciones y protocolo</span>
                  <Arrow className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-14 bg-graphite text-white rounded-3xl p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl lg:text-3xl">{p.ctaTitle}</h3>
            <p className="text-white/60 text-sm mt-1">{p.ctaSubtitle}</p>
          </div>
          <Link href="/enviar-caso" className="btn btn-primary shrink-0"><Upload className="w-4 h-4" />Enviar caso</Link>
        </div>
      </div>
    </section>
  );
}

export function SolucionDetailView({ slug }: { slug: string }) {
  const config = useSiteConfig();
  const solutions = getMergedSolutions(config);
  const sol = solutions.find((s) => s.slug === slug);
  if (!sol) return null;
  const phone = config.labs[0]?.phone || "+34 942 23 12 36";

  return (
    <>
      <section className="bg-graphite text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-tech opacity-50" />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Link href="/soluciones" className="text-xs text-white/50 hover:text-amber uppercase tracking-widest">← Todas las soluciones</Link>
            <p className="tag text-amber mt-4">{sol.short}</p>
            <h1 className="font-display text-4xl lg:text-6xl mt-3 leading-[1.03]">{sol.name}</h1>
            <p className="text-white/65 text-lg mt-5 leading-relaxed">{sol.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={sol.slug === "digital-3d" ? "/acceso" : `/enviar-caso?aparato=${encodeURIComponent(sol.name)}`}
                className="btn btn-primary"
              >
                <Upload className="w-4 h-4" />{sol.slug === "digital-3d" ? "Enviar caso (Acceso clínicas)" : "Prescribir este servicio"}
              </Link>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="btn btn-ghost-dark"><Phone />Consultar con un técnico</a>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden ring-1 ring-white/10 bg-black">
            {sol.video ? (
              <video src={sol.video} autoPlay loop muted controls playsInline className="h-full w-full object-contain" />
            ) : (
              <Image
                src={sol.image}
                alt={sol.name}
                fill
                unoptimized={sol.image.startsWith("data:") || sol.image.startsWith("http")}
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover"
              />
            )}
          </div>
        </div>
      </section>

      <section className="bg-bone py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-start">
          <div className="bg-white rounded-3xl p-8 lg:p-10 ring-1 ring-black/5">
            <h2 className="font-display text-2xl lg:text-3xl">Qué incluye en TCD Ortodoncia</h2>
            <ul className="mt-6 space-y-4">
              {sol.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-graphite/80">
                  <span className="w-6 h-6 rounded-full bg-amber/20 text-graphite grid place-items-center shrink-0 mt-0.5"><Check className="w-3.5 h-3.5" /></span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {sol.slug === "apnea" && (
              <div className="mt-8 pt-8 border-t border-graphite/10 space-y-3">
                <p className="tag text-titanium">Protocolo clínico D.A.M.A. TCD®</p>
                <h3 className="font-display text-xl">Toma de registros y colocación</h3>
                <p className="text-sm text-graphite/65">
                  Enviamos junto con cada dispositivo D.A.M.A. TCD® y DDBG en nylon las pautas de ajuste protrusivo y control evolutivo para la clínica. Si necesitas asesoramiento en el registro de mordida constructiva, nuestro equipo técnico te guía paso a paso.
                </p>
              </div>
            )}
          </div>

          <aside className="bg-white rounded-3xl p-8 ring-1 ring-black/5 space-y-5">
            <h3 className="font-display text-xl">Especificaciones</h3>
            <dl className="divide-y divide-graphite/10 text-sm">
              {sol.specs.map(([k, v]) => (
                <div key={k} className="py-3 flex justify-between gap-4">
                  <dt className="text-graphite/55">{k}</dt>
                  <dd className="font-semibold text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <Link
              href={sol.slug === "digital-3d" ? "/acceso" : `/enviar-caso?aparato=${encodeURIComponent(sol.name)}`}
              className="btn btn-primary w-full justify-center"
            >
              {sol.slug === "digital-3d" ? "Ir a Acceso clínicas" : "Enviar caso ahora"}<Arrow />
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}

export function LaboratoriosView() {
  const { laboratoriosPage, labs } = useSiteConfig();
  return (
    <section className="bg-bone py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="max-w-2xl">
          <p className="tag text-titanium">{laboratoriosPage.tag}</p>
          <h1 className="font-display text-4xl lg:text-5xl mt-3 leading-[1.05]">{laboratoriosPage.title}</h1>
          <p className="text-graphite/60 mt-3">{laboratoriosPage.subtitle}</p>
        </div>

        <div className="space-y-8">
          {labs.map((l) => (
            <div key={l.id} className="bg-white rounded-[28px] overflow-hidden ring-1 ring-black/5 grid lg:grid-cols-[1fr_1.1fr]">
              <div className="p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-amber bg-graphite px-3 py-1 rounded-full">{l.role}</span>
                  <h2 className="font-display text-3xl lg:text-4xl mt-4">TCD {l.city}</h2>
                  <p className="text-graphite/65 text-sm mt-3 flex items-start gap-2"><Pin className="w-4 h-4 shrink-0 mt-0.5" />{l.address}</p>
                  <div className="mt-5 space-y-1 text-sm text-graphite/70">
                    {parseLabHours(l.hoursText).map(([d, h]) => (
                      <p key={d}><strong className="text-graphite">{d}{h ? ":" : ""}</strong> {h}</p>
                    ))}
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-graphite/10 flex flex-wrap gap-2.5">
                  <a href={`tel:${l.phone.replace(/\s/g, "")}`} suppressHydrationWarning className="btn btn-ghost !py-2.5 !px-4 text-sm"><Phone /><span suppressHydrationWarning>{l.phone}</span></a>
                  {l.mobile && <a href={`tel:${l.mobile.replace(/\s/g, "")}`} suppressHydrationWarning className="btn btn-ghost !py-2.5 !px-4 text-sm"><Phone /><span suppressHydrationWarning>{l.mobile}</span></a>}
                  <a href={`https://wa.me/${l.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn !py-2.5 !px-4 text-sm bg-[#25D366] text-white"><WhatsApp />WhatsApp</a>
                  <Link href="/enviar-caso?tipo=recogida" className="btn btn-primary !py-2.5 !px-4 text-sm"><Truck className="w-4 h-4" />Pedir recogida</Link>
                </div>
              </div>
              <div className="relative min-h-[260px] lg:min-h-full">
                <Image
                  src={l.image}
                  alt={`Laboratorio TCD ${l.city}`}
                  fill
                  unoptimized={l.image.startsWith("data:") || l.image.startsWith("http")}
                  sizes="(min-width:1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NosotrosView() {
  const { nosotros, stats, labs } = useSiteConfig();
  const sPhone = labs[0]?.phone || "+34 942 23 12 36";
  const lpPhone = labs[1]?.phone || "+34 928 27 26 86";

  return (
    <>
      <section className="bg-graphite text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-tech opacity-50" />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="tag text-amber">{nosotros.tag}</p>
            <h1 className="font-display text-4xl lg:text-6xl mt-3 leading-[1.03]">{nosotros.title}</h1>
            <p className="text-white/65 text-lg mt-5 leading-relaxed">{nosotros.intro}</p>
          </div>
          <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden ring-1 ring-white/10">
            <Image
              src={nosotros.heroImage}
              alt="Equipo humano de TCD Ortodoncia"
              fill
              unoptimized={nosotros.heroImage.startsWith("data:") || nosotros.heroImage.startsWith("http")}
              sizes="(min-width:1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-bone py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((s, i) => (
              <div key={`${s.label}-${i}`} className="bg-white rounded-3xl p-7 ring-1 ring-black/5">
                <p className="font-display text-4xl lg:text-5xl">{s.value}{s.suffix}</p>
                <p className="text-graphite/55 text-sm mt-2">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden">
              <Image
                src={nosotros.galleryImage1}
                alt="Laboratorio TCD en Santander"
                fill
                unoptimized={nosotros.galleryImage1.startsWith("data:") || nosotros.galleryImage1.startsWith("http")}
                sizes="(min-width:768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden">
              <Image
                src={nosotros.galleryImage2}
                alt="Técnicos especialistas en plena fabricación"
                fill
                unoptimized={nosotros.galleryImage2.startsWith("data:") || nosotros.galleryImage2.startsWith("http")}
                sizes="(min-width:768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div id="empleo" className="bg-white rounded-[28px] p-8 lg:p-12 ring-1 ring-black/5 grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
            <div>
              <p className="tag text-titanium">{nosotros.jobsTag}</p>
              <h2 className="font-display text-3xl lg:text-4xl mt-3">{nosotros.jobsTitle}</h2>
              <p className="text-graphite/60 mt-3">{nosotros.jobsDesc}</p>
            </div>
            <div className="space-y-3 text-sm">
              <div className="p-5 rounded-2xl bg-bone">
                <p className="font-display text-lg">TCD Santander</p>
                <a href={`mailto:${nosotros.jobsEmailSantander}`} className="text-amber font-semibold hover:underline block mt-1">{nosotros.jobsEmailSantander}</a>
                <a href={`tel:${sPhone.replace(/\s/g, "")}`} suppressHydrationWarning className="text-graphite/60 flex items-center gap-1.5 mt-1"><Phone /><span suppressHydrationWarning>{sPhone}</span></a>
              </div>
              <div className="p-5 rounded-2xl bg-bone">
                <p className="font-display text-lg">TCD Las Palmas</p>
                <a href={`mailto:${nosotros.jobsEmailLasPalmas}`} className="text-amber font-semibold hover:underline block mt-1">{nosotros.jobsEmailLasPalmas}</a>
                <a href={`tel:${lpPhone.replace(/\s/g, "")}`} suppressHydrationWarning className="text-graphite/60 flex items-center gap-1.5 mt-1"><Phone /><span suppressHydrationWarning>{lpPhone}</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function LegalPageView({ slug }: { slug: string }) {
  const { legalOverrides } = useSiteConfig();
  const base = LEGAL_PAGES[slug];
  if (!base) return null;

  const ov = legalOverrides[slug as "aviso-legal" | "privacidad" | "cookies"];
  const title = ov?.title?.trim() || base.title;
  const customParagraphs = ov?.body?.trim()
    ? ov.body
        .split(/\n+/)
        .map((line) => line.trim())
        .filter(Boolean)
    : null;

  const paragraphs = customParagraphs || base.body;

  return (
    <section className="bg-bone py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-6 bg-white rounded-3xl p-8 lg:p-12 ring-1 ring-black/5">
        <p className="tag text-titanium">Información legal</p>
        <h1 className="font-display text-3xl lg:text-4xl mt-3">{title}</h1>
        <div className="mt-8 space-y-3.5 text-graphite/75 leading-relaxed text-sm">
          {paragraphs.map((p, i) => {
            if (p === "__COOKIES_TABLE__" && base.table) {
              return (
                <div key={i} className="my-6 overflow-x-auto rounded-2xl border border-graphite/10">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead className="bg-bone text-graphite font-semibold">
                      <tr>
                        {base.table.headers.map((h, hi) => (
                          <th key={hi} className="px-4 py-3 border-b border-graphite/10 whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-graphite/5 bg-white">
                      {base.table.rows.map((row, ri) => (
                        <tr key={ri} className="hover:bg-bone/40 align-top">
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`px-4 py-3 ${ci === 1 ? "font-mono text-xs text-graphite font-semibold" : "text-graphite/75"} ${ci === 0 || ci === 2 || ci === 3 ? "whitespace-nowrap" : "min-w-[220px]"}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            const isHeading = p.length < 65 && !/[.:;]$/.test(p) && !p.includes("@") && !p.includes("www.");
            return isHeading ? (
              <h2 key={i} className="font-display text-lg font-semibold text-graphite pt-4 first:pt-0">{p}</h2>
            ) : (
              <p key={i}>{p}</p>
            );
          })}
        </div>
      </div>
    </section>
  );
}


export function FlujoDigitalView() {
  const { flujoDigital } = useSiteConfig();
  return (
    <>
      <section className="bg-graphite text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-tech opacity-50" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="tag text-amber">{flujoDigital.tag}</p>
            <h1 className="font-display text-4xl lg:text-6xl mt-3 leading-[1.03]">{flujoDigital.title}</h1>
            <p className="text-white/65 text-lg mt-5">{flujoDigital.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/enviar-caso" className="btn btn-primary"><Upload className="w-4 h-4" />Subir archivos STL / DICOM</Link>
              <Link href="/acceso" className="btn btn-ghost-dark">Ir a Plataformas<Arrow /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bone py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          <div className="grid md:grid-cols-4 gap-5">
            {[
              { t: "1. Escaneado o CBCT", d: "Exporta STL, PLY, OBJ o añade el DICOM (TAC) cuando el caso incluya microimplantes." },
              { t: "2. Prescripción digital", d: "Sube tus archivos desde nuestro asistente o mediante la conexión directa de tu escáner." },
              { t: "3. Diseño CAD y validación", d: "Alineamos modelos y CBCT, posicionamos brackets o micros y validamos contigo la planificación o el setup 3D." },
              { t: "4. Impresión 3D y envío", d: "Fabricamos cubetas de cementado indirecto, férulas oclusales, quirúrgicas, MARPE o alineadores y los enviamos protegidos." },
            ].map((s, idx) => (
              <div key={s.t} className="bg-white rounded-3xl p-7 ring-1 ring-black/5">
                <span className="w-11 h-11 rounded-2xl bg-graphite text-amber font-display font-bold grid place-items-center">{idx + 1}</span>
                <h2 className="font-display text-xl mt-5">{s.t}</h2>
                <p className="text-graphite/60 text-sm mt-2">{s.d}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl p-8 lg:p-10 ring-1 ring-black/5 grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="tag text-titanium">Compatibilidad total</p>
              <h2 className="font-display text-3xl mt-3">{flujoDigital.compatTitle}</h2>
              <ul className="mt-5 space-y-2 text-sm text-graphite/75">
                {[
                  "Cubeta especial para brackets 3M con APC Flash-Free",
                  "Férulas quirúrgicas guiadas para microimplantes y MARPE Power-Screw",
                  "Alineadores con Perfect Aligner",
                  "Movimientos mandibulares reales con Modjaw",
                ].map((x) => (
                  <li key={x} className="flex items-center gap-2"><Check className="w-4 h-4 text-amber" />{x}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {flujoDigital.scanners.map((s) => (
                <span key={s} className="px-4 py-2.5 rounded-2xl bg-bone font-display text-base text-graphite ring-1 ring-black/5">
                  {s}
                </span>
              ))}
              <Link href="/acceso" className="px-4 py-2.5 rounded-2xl bg-amber font-display text-base text-graphite hover:bg-sun transition-colors">
                Ver plataformas →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
