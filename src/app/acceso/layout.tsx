import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portal de Clínicas · Acceso, Tarifas y Prescripción",
  description: "Área privada para clínicas colaboradoras de TCD Ortodoncia: acceso a tarifas, plataforma de envíos y hoja de prescripción A4 oficial.",
};

export default function AccesoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
