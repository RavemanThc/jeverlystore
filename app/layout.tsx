import type { Metadata } from "next";
import { indexingEnabled, siteDescription, siteName, siteUrl } from "@/lib/seo";
import "./globals.css";
import styles from "./layout.module.css";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: {
    default: `${siteName} — прикраси з вашим характером`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  icons: {
    icon: "/brand/jeverly-butique.jpg",
    apple: "/brand/jeverly-butique.jpg",
  },
  robots: indexingEnabled
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      }
    : { index: false, follow: false },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body className={styles.body}>{children}</body>
    </html>
  );
}
