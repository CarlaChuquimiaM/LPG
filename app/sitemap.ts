import type { MetadataRoute } from "next";

const SITIO = process.env.NEXT_PUBLIC_SITIO_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITIO, changeFrequency: "weekly", priority: 1 }];
}
