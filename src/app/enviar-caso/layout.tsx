import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enviar Caso Digital (STL / DICOM) o Solicitar Recogida",
  description: "Prescripción digital unificada para TCD Santander - Bilbao y TCD Las Palmas. Sube archivos STL/DICOM o solicita recogida gratuita de modelos físicos.",
};

export default function EnviarCasoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
