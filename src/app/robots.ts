import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // Entorno demo protegido frente a indexación hasta el lanzamiento en tcdortodoncia.com.
  // El día del lanzamiento en producción: cambiar disallow a ["/admin", "/api/"] y activar allow: "/".
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
    sitemap: "https://tcdortodoncia.com/sitemap.xml",
  };
}
