import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
  const routes = [
    "",
    "/layanan",
    "/tentang",
    "/galeri",
    "/faq",
    "/kontak",
    "/kenapa-website",
  ];
  return routes.map((r) => ({
    url: `${baseUrl}${r}`,
    lastModified: new Date(),
  }));
}
