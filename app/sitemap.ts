import type { MetadataRoute } from "next";
import { work } from "@/lib/content";
import { allPosts as posts, allServices as services } from "@/lib/all";
import { portfolios } from "@/lib/portfolios";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/contact",
    "/writing",
    "/work",
    ...portfolios.map((p) => `/${p.slug}`),
    ...services.map((s) => `/${s.slug}`),
    ...work.map((w) => `/work/${w.slug}`),
    ...posts.map((p) => `/writing/${p.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
