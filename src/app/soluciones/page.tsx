import type { Metadata } from "next";
import { SolucionesView } from "@/components/DynamicPageViews";

export const metadata: Metadata = {
  title: "Soluciones Clínicas de Ortodoncia, Apnea y 3D",
  description: "Alineadores 4D SMA, D.A.M.A.-2 ® para apnea, MARPE sobre microimplantes, férulas oclusales de nylon, retenedor digital 2×1 y cementado indirecto 3D.",
};

export default function SolucionesPage() {
  return <SolucionesView />;
}
