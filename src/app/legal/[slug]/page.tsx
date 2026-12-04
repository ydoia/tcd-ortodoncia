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
      <div className="max-w-4xl mx-auto px-6 bg-white rounded-3xl p-8 lg:p-12 ring-1 ring-black/5">
        <p className="tag text-titanium">Información legal</p>
        <h1 className="font-display text-3xl lg:text-4xl mt-3">{page.title}</h1>
        <div className="mt-8 space-y-3.5 text-graphite/75 leading-relaxed text-sm">
          {page.body.map((p, i) => {
            if (p === "__COOKIES_TABLE__" && page.table) {
              return (
                <div key={i} className="my-6 overflow-x-auto rounded-2xl border border-graphite/10">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead className="bg-bone text-graphite font-semibold">
                      <tr>
                        {page.table.headers.map((h, hi) => (
                          <th key={hi} className="px-4 py-3 border-b border-graphite/10 whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-graphite/5 bg-white">
                      {page.table.rows.map((row, ri) => (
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
