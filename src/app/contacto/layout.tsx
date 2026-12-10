import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto · TCD Santander y TCD Las Palmas",
  description: "Contacta directamente con los técnicos de TCD Ortodoncia por teléfono, WhatsApp o formulario. Atención personalizada sin centralitas.",
};

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
