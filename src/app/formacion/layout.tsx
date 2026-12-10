import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Formación, Congresos y Actualidad en Ortodoncia",
  description: "Cursos prácticos de MARPE y flujo digital TCD Ortodoncia, congresos SEDO y actualidad científica seleccionada para clínicas dentales.",
};

export default function FormacionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
