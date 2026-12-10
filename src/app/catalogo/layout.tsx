import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Catálogo de Aparatología y Tarifario Clínicas",
  description: "Explora el catálogo completo de aparatología fija, removible, funcional, férulas y flujo digital 3D. Tarifas exclusivas para clínicas autorizadas.",
};

export default function CatalogoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
