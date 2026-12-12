import type { MetadataRoute } from "next";
import { helpGuides, helpPath } from "@/lib/help";
import { siteOrigin } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/terms/", "/privacy/", "/help/", ...helpGuides.map(({ slug }) => helpPath(slug))]
    .map((path) => ({ url: new URL(path, siteOrigin).href }));
}
