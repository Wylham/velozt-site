import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { blogPosts } from "@/content/blog";
import { solutions } from "@/content/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/plataforma",
    "/diferenciais",
    "/planos",
    "/contato",
    "/blog",
    "/politica-de-privacidade",
    "/termos-de-uso",
    ...solutions.map(({ slug }) => `/solucoes/${slug}`),
  ]
    .map((path): MetadataRoute.Sitemap[number] => ({ url: `${site.url}${path}` }))
    .concat(
      blogPosts.map(({ slug, date }) => ({
        url: `${site.url}/blog/${slug}`,
        lastModified: new Date(`${date}T12:00:00`),
      })),
    );
}
