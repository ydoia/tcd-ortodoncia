import type { Metadata } from "next";
import { LaboratoriosView } from "@/components/DynamicPageViews";

export const metadata: Metadata = {
  title: "Laboratorios en Santander y Las Palmas",
  description: "Centros de producción TCD Ortodoncia en Santander - Bilbao y Las Palmas de Gran Canaria. Entregas en 8 horas y recogida gratuita en Península y Canarias.",
};

export default function LaboratoriosPage() {
  return <LaboratoriosView />;
}
