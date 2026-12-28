"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminEditFab() {
  const path = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.authenticated && d.user?.role === "admin") setIsAdmin(true);
      })
      .catch(() => {});
  }, []);

  if (!isAdmin || path.startsWith("/admin")) return null;

  const targetSub = path === "/"
    ? "home"
    : path.startsWith("/soluciones")
    ? "soluciones"
    : path.startsWith("/laboratorios")
    ? "laboratorios"
    : path.startsWith("/nosotros")
    ? "nosotros"
    : path.startsWith("/flujo-digital")
    ? "flujo"
    : path.startsWith("/catalogo")
    ? "catalogo"
    : path.startsWith("/legal")
    ? "legal"
    : "general";

  return (
    <Link
      href={`/admin?section=contenidos&sub=${targetSub}`}
      className="fixed bottom-5 left-5 z-[75] print:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-graphite text-white text-xs font-semibold shadow-2xl border border-amber/50 hover:bg-amber hover:text-graphite transition-colors"
    >
      <span>✎</span>
      <span>Editar esta página</span>
    </Link>
  );
}
