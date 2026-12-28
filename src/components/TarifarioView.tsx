"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { TARIFAS_IPC_KEY, TARIFAS_OVERRIDES_KEY, applyPriceDelta, type TarifaCategory } from "@/lib/tarifas";
import { Search, Upload } from "@/components/Icons";

/**
 * Full-width, filterable TCD Ortodoncia private tariff viewer.
 * Fetches the 521-item price list from /api/tarifas only when an HttpOnly session is active.
 */
export default function TarifarioView({ publicMode = false }: { publicMode?: boolean }) {
  const [categories, setCategories] = useState<TarifaCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [selectedCat, setSelectedCat] = useState<string>("Todas");
  const [selectedSub, setSelectedSub] = useState<string>("Todas");
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [ipcPct, setIpcPct] = useState<number>(0);
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [excluded, setExcluded] = useState<string[]>([]);
  const [deleted, setDeleted] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(TARIFAS_IPC_KEY);
      if (saved) {
        const parsed = parseFloat(saved);
        if (!Number.isNaN(parsed)) setIpcPct(parsed);
      }
      const ov = localStorage.getItem(TARIFAS_OVERRIDES_KEY);
      if (ov) setOverrides(JSON.parse(ov));
      const ex = localStorage.getItem("tcd_tarifas_excluded_v1");
      if (ex) setExcluded(JSON.parse(ex));
      const del = localStorage.getItem("tcd_tarifas_deleted_v1");
      if (del) setDeleted(JSON.parse(del));
    } catch {}

    const endpoint = publicMode ? "/api/catalogo" : "/api/tarifas";
    fetch(endpoint)
      .then(async (res) => {
        if (!res.ok) throw new Error("Sesión no autorizada para ver tarifas.");
        return res.json();
      })
      .then((data) => {
        if (data?.ok && Array.isArray(data.categories)) {
          setCategories(data.categories);
          if (!publicMode && typeof data.ipcPercent === "number") {
            setIpcPct(data.ipcPercent);
          }
          if (!publicMode && data.overrides && typeof data.overrides === "object") {
            const mapped = Object.fromEntries(
              Object.entries(data.overrides).map(([k, v]) => [k, String(v).replace(".", ",")])
            );
            if (Object.keys(mapped).length > 0) setOverrides((prev) => ({ ...prev, ...mapped }));
          }
        }
      })
      .catch((err) => setAuthError(err.message || "Error cargando catálogo."))
      .finally(() => setLoading(false));
  }, [publicMode]);

  const totalCount = useMemo(
    () => categories.reduce((sum, c) => sum + c.groups.reduce((s, g) => s + g.items.length, 0), 0),
    [categories]
  );

  const activeCategoryObj = useMemo(
    () => (selectedCat === "Todas" ? null : categories.find((c) => c.category === selectedCat) || null),
    [selectedCat, categories]
  );

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories
      .filter((c) => selectedCat === "Todas" || c.category === selectedCat)
      .map((cat) => {
        const groups = cat.groups
          .filter((g) => selectedCat === "Todas" || selectedSub === "Todas" || g.subcategory === selectedSub)
          .map((g) => ({
            ...g,
            items: g.items
              .filter((it) => !deleted.includes(it.name))
              .filter((it) =>
                q
                  ? it.name.toLowerCase().includes(q) ||
                    g.subcategory.toLowerCase().includes(q) ||
                    cat.category.toLowerCase().includes(q)
                  : true
              ),
          }))
          .filter((g) => g.items.length > 0);
        return { ...cat, groups };
      })
      .filter((c) => c.groups.length > 0);
  }, [categories, selectedCat, selectedSub, query]);

  const visibleCount = useMemo(
    () => filteredCategories.reduce((sum, c) => sum + c.groups.reduce((s, g) => s + g.items.length, 0), 0),
    [filteredCategories]
  );

  const toggleGroup = (key: string) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (loading) {
    return (
      <div id="tarifas" className="bg-white text-graphite rounded-[28px] p-10 ring-1 ring-black/5 text-center text-sm text-graphite/60">
        Verificando sesión y cargando tarifario oficial…
      </div>
    );
  }

  if (authError) {
    return (
      <div id="tarifas" className="bg-white text-graphite rounded-[28px] p-8 ring-1 ring-black/5 text-center space-y-3">
        <p className="font-display text-xl">Acceso restringido</p>
        <p className="text-sm text-graphite/60">{authError}</p>
        <Link href="/acceso" className="btn btn-primary inline-flex">Iniciar sesión de clínica</Link>
      </div>
    );
  }

  return (
    <div id="tarifas" className="bg-white text-graphite rounded-[28px] p-6 sm:p-8 ring-1 ring-black/5 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-graphite/10">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">
              {publicMode ? "Catálogo oficial de aparatología" : "Tarifario oficial para clínicas"}
            </p>
            {!publicMode && ipcPct !== 0 && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold ring-1 ring-emerald-200">
                Ajuste IPC {ipcPct > 0 ? `+${ipcPct}%` : `${ipcPct}%`}
              </span>
            )}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl mt-1">
            Catálogo completo ({visibleCount} {visibleCount === 1 ? "referencia" : "referencias"})
          </h2>
        </div>

        <div className="relative lg:w-80">
          <Search className="w-4 h-4 text-graphite/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar aparato, tornillo, férula…"
            className="input !pl-10 !py-2.5 text-sm"
          />
        </div>
      </div>

      {/* Pestañas por familia (con "Todas" por defecto) */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCat("Todas");
              setSelectedSub("Todas");
            }}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              selectedCat === "Todas"
                ? "bg-graphite text-white shadow-sm"
                : "bg-bone text-graphite/70 hover:text-graphite"
            }`}
          >
            Todas ({totalCount})
          </button>
          {categories.map((c) => {
            const count = c.groups.reduce((s, g) => s + g.items.length, 0);
            const active = selectedCat === c.category;
            return (
              <button
                key={c.category}
                type="button"
                onClick={() => {
                  setSelectedCat(c.category);
                  setSelectedSub("Todas");
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  active ? "bg-graphite text-white shadow-sm" : "bg-bone text-graphite/70 hover:text-graphite"
                }`}
              >
                {c.category} ({count})
              </button>
            );
          })}
        </div>

        {/* Subfiltro de subcategorías cuando hay una familia seleccionada */}
        {activeCategoryObj && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-graphite/45 mr-1">Subfamilia:</span>
            <button
              type="button"
              onClick={() => setSelectedSub("Todas")}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                selectedSub === "Todas" ? "bg-amber text-graphite font-semibold" : "bg-bone/70 text-graphite/65 hover:text-graphite"
              }`}
            >
              Todas
            </button>
            {activeCategoryObj.groups.map((g) => (
              <button
                key={g.subcategory}
                type="button"
                onClick={() => setSelectedSub(g.subcategory)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  selectedSub === g.subcategory
                    ? "bg-amber text-graphite font-semibold"
                    : "bg-bone/70 text-graphite/65 hover:text-graphite"
                }`}
              >
                {g.subcategory} ({g.items.length})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Listado por familias y subgrupos */}
      {filteredCategories.length === 0 ? (
        <div className="rounded-2xl bg-bone/60 p-10 text-center space-y-2">
          <p className="font-display text-xl">No hay referencias que coincidan con &ldquo;{query}&rdquo;</p>
          <p className="text-sm text-graphite/60">Prueba con otro término o cambia el filtro de familia.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredCategories.map((cat) => (
            <div key={cat.category} className="space-y-3">
              <div className="flex items-center justify-between border-b border-graphite/10 pb-2">
                <h3 className="font-display text-lg font-semibold text-graphite">{cat.category}</h3>
                <span className="text-xs font-mono text-graphite/50">
                  {cat.groups.reduce((s, g) => s + g.items.length, 0)} ref.
                </span>
              </div>

              <div className="grid gap-3">
                {cat.groups.map((g) => {
                  const key = `${cat.category}::${g.subcategory}`;
                  const isCollapsed = Boolean(collapsed[key]) && !query.trim();
                  return (
                    <div key={key} className="rounded-2xl border border-graphite/10 overflow-hidden bg-white">
                      <button
                        type="button"
                        onClick={() => toggleGroup(key)}
                        className="w-full bg-bone/75 hover:bg-bone px-5 py-3 flex items-center justify-between text-left transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs sm:text-sm font-bold text-graphite">{g.subcategory}</span>
                          <span className="px-2 py-0.5 rounded-full bg-white text-[11px] font-semibold text-graphite/65 ring-1 ring-black/5">
                            {g.items.length}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-graphite/55">
                          {isCollapsed ? "Mostrar +" : "Ocultar −"}
                        </span>
                      </button>

                      {!isCollapsed && (
                        <div className="divide-y divide-graphite/5">
                          {g.items.map((it, idx) => (
                            <div
                              key={`${it.name}-${idx}`}
                              className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-bone/30 transition-colors"
                            >
                              <span className="text-sm text-graphite/85">{it.name}</span>
                              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                                {publicMode ? (
                                  <Link href="/acceso?modo=alta" className="text-xs text-graphite/50 hover:text-graphite underline">
                                    Ver tarifa clínica
                                  </Link>
                                ) : (
                                  <span className="font-mono font-bold text-sm text-graphite">
                                    {applyPriceDelta(overrides[it.name] ?? it.price, excluded.includes(it.name) ? 0 : ipcPct)} €
                                  </span>
                                )}
                                <Link
                                  href={`/enviar-caso?aparato=${encodeURIComponent(it.name)}`}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-graphite bg-amber/20 hover:bg-amber px-2.5 py-1 rounded-full transition-colors"
                                >
                                  <Upload className="w-3 h-3" />Prescribir
                                </Link>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
