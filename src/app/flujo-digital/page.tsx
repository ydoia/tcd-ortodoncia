import type { Metadata } from "next";
import { FlujoDigitalView } from "@/components/DynamicPageViews";

export const metadata: Metadata = {
  title: "Flujo Digital 3D y Escáneres Intraorales",
  description: "Conectamos con 3Shape, Medit, iTero, Shining 3D, Carestream y cualquier escáner intraoral. Alineación STL + CBCT, diseño CAD y fabricación en 8 horas.",
};

export default function FlujoDigitalPage() {
  return <FlujoDigitalView />;
}
