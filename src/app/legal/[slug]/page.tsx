import { notFound } from "next/navigation";
import { LEGAL_PAGES } from "@/lib/legal";

export function generateStaticParams() {
  return Object.keys(LEGAL_PAGES).map((slug) => ({ slug }));
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = LEGAL_PAGES[slug];
  if (!page) notFound();

  return (
    <section className="bg-bone py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-6 bg-white rounded-3xl p-8 lg:p-12 ring-1 ring-black/5">
        <p className="tag text-titanium">Información legal</p>
        <h1 className="font-display text-3xl lg:text-4xl mt-3">{page.title}</h1>
        <div className="mt-8 space-y-3.5 text-graphite/75 leading-relaxed text-sm">
          {page.body.map((p, i) => {
            const isHeading = p.length < 65 && !/[.:;]$/.test(p) && !p.includes("@") && !p.includes("www.");
            return isHeading ? (
              <h2 key={i} className="font-display text-lg font-semibold text-graphite pt-4 first:pt-0">
                {p}
              </h2>
            ) : (
              <p key={i}>{p}</p>
            );
          })}
        </div>
      </div>
    </section>
  );
}
