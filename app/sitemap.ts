import type { MetadataRoute } from "next";
import { catalogProducts } from "@/lib/products";
import { absoluteUrl, indexingEnabled, productPath, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled || !siteUrl) return [];
  return [
    { url: siteUrl.href },
    ...catalogProducts.map((product) => ({
      url: new URL(productPath(product), siteUrl).href,
      images: [absoluteUrl(product.image)!],
    })),
  ];
}
