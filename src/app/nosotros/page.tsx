import type { Metadata } from "next";
import { NosotrosView } from "@/components/DynamicPageViews";

export const metadata: Metadata = {
  title: "Nosotros · Más de 35 años en ortodoncia y apnea",
  description: "Conoce al equipo técnico de TCD Ortodoncia (SIKKER SVAR S.L.). Pioneros en dispositivos intraorales de apnea desde 1997 y especialistas en flujo digital 3D.",
};

export default function NosotrosPage() {
  return <NosotrosView />;
}
