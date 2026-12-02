import type { Metadata } from "next";
import type { Product } from "@/lib/products";

export const siteName = "Jeverly Butique";
export const instagramUrl = "https://www.instagram.com/jeverllyb/";
export const siteDescription =
  "Каталог прикрас Jeverly Butique: каблучки, сережки, кольє, браслети та шарми. Фото, описи й артикули. Допоможемо з вибором і замовленням в Instagram.";

// Only an explicitly configured public HTTPS origin can become canonical.
// Never publish localhost or a guessed production domain to search engines.
export function getSiteUrl(value = process.env.SITE_URL): URL | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    const host = url.hostname.toLowerCase();
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.port ||
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      !host.includes(".") ||
      /^[\d.]+$/.test(host) ||
      host.includes(":") ||
      /(^|\.)(localhost|local|test|invalid|example)$/.test(host) ||
      /(^|\.)example\.(com|org|net)$/.test(host)
    ) return undefined;
    return url;
  } catch {
    return undefined;
  }
}

export const siteUrl = getSiteUrl();
export const indexingEnabled =
  Boolean(siteUrl) &&
  process.env.NODE_ENV === "production" &&
  process.env.SITE_NOINDEX !== "true";

export function absoluteUrl(path: string): string | undefined {
  return siteUrl ? new URL(path, siteUrl).href : undefined;
}

export function productPath(product: Pick<Product, "id">): string {
  return `/products/${encodeURIComponent(product.id)}`;
}

export function productDescription(product: Product): string {
  const sku = product.sku ? ` Артикул ${product.sku}.` : "";
  const description = `${product.name}.${sku} ${product.material}. ${product.description}`
    .replace(/\s+/g, " ")
    .trim();
  return description.length > 160
    ? `${description.slice(0, 157).trimEnd()}…`
    : description;
}

export function pageMetadata({
  title,
  description,
  path,
  image = "/brand/jeverly-butique.jpg",
  imageAlt = siteName,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  return {
    title,
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      type: "website",
      locale: "uk_UA",
      siteName,
      title: `${title} | ${siteName}`,
      description,
      ...(url ? { url } : {}),
      images: imageUrl ? [{ url: imageUrl, alt: imageAlt }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description,
      images: imageUrl ? [{ url: imageUrl, alt: imageAlt }] : [],
    },
  };
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function homeStructuredData() {
  if (!siteUrl) return undefined;
  const url = siteUrl.href;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}#organization`,
        name: siteName,
        url,
        logo: absoluteUrl("/brand/jeverly-butique.jpg"),
        sameAs: [instagramUrl],
      },
      {
        "@type": "WebSite",
        "@id": `${url}#website`,
        name: siteName,
        url,
        inLanguage: "uk-UA",
        description: siteDescription,
        publisher: { "@id": `${url}#organization` },
      },
    ],
  };
}

export function productStructuredData(product: Product) {
  const url = absoluteUrl(productPath(product));
  if (!url || !siteUrl) return undefined;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#product`,
        url,
        name: product.name,
        description: product.description,
        image: [absoluteUrl(product.image)],
        category: product.category,
        material: product.material,
        ...(product.sku ? { sku: product.sku } : {}),
        // Instagram prices and stock have not been verified as current offers.
        // Add Offer data only when a live inventory source confirms it.
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Колекція",
            item: siteUrl.href,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: product.name,
            item: url,
          },
        ],
      },
    ],
  };
}
