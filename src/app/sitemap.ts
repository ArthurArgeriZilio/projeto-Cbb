import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/agendamento", "/sobre", "/contato", "/loja"];
  const lastModified = new Date("2026-12-02");

  return paths.map((path) => ({
    url: `${siteUrl}${path}/`,
    lastModified,
  }));
}
