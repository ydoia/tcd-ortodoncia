import type { MetadataRoute } from "next";
import { SOLUTIONS } from "@/lib/data";
import { INITIAL_POSTS } from "@/lib/backoffice";

const BASE_URL = "https://tcdortodoncia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/soluciones",
    "/catalogo",
    "/flujo-digital",
    "/formacion",
    "/laboratorios",
    "/nosotros",
    "/enviar-caso",
    "/acceso",
    "/contacto",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const solutionRoutes = SOLUTIONS.map((s) => ({
    url: `${BASE_URL}/soluciones/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const postRoutes = INITIAL_POSTS.filter((p) => p.status === "published").map((p) => ({
    url: `${BASE_URL}/formacion/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...solutionRoutes, ...postRoutes];
}
