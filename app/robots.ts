import type { MetadataRoute } from "next";
import { absoluteUrl, indexingEnabled } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    // Crawlers must be able to read the noindex tag on unconfigured previews.
    rules: { userAgent: "*", allow: "/" },
    ...(indexingEnabled ? { sitemap: absoluteUrl("/sitemap.xml") } : {}),
  };
}
