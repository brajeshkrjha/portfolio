import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...["", "/work", "/stack", "/architecture"].map((path) => ({ url: `${site.url}${path}` })), ...projects.map((p) => ({ url: `${site.url}/work/${p.slug}` }))];
}
