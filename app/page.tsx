import type { Metadata } from "next";
import Storefront from "@/components/Storefront/Storefront";
import {
  homeStructuredData,
  pageMetadata,
  serializeJsonLd,
  siteDescription,
} from "@/lib/seo";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Прикраси: каблучки, браслети, сережки та шарми",
  description: siteDescription,
  path: "/",
});

export default function Home() {
  const structuredData = homeStructuredData();
  return (
    <div className={styles.page}>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        />
      )}
      <Storefront />
    </div>
  );
}
