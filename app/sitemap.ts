import type { MetadataRoute } from "next";

const SITIO = process.env.NEXT_PUBLIC_SITIO_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const detalle = ["/como-funciona", "/seguridad", "/ganado", "/finca"].map((ruta) => ({
    url: `${SITIO}${ruta}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
  return [{ url: SITIO, changeFrequency: "weekly", priority: 1 }, ...detalle];
}
