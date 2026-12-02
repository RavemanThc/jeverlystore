import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrandLogo from "@/components/BrandLogo/BrandLogo";
import { catalogProducts, formatPrice } from "@/lib/products";
import {
  instagramUrl,
  pageMetadata,
  productDescription,
  productPath,
  productStructuredData,
  serializeJsonLd,
} from "@/lib/seo";
import styles from "./page.module.css";

type Props = { params: Promise<{ id: string }> };

function findProduct(id: string) {
  const product = catalogProducts.find((item) => item.id === id);
  if (!product) notFound();
  return product;
}

export function generateStaticParams() {
  return catalogProducts.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = findProduct(id);
  return pageMetadata({
    title: `${product.name}${product.sku ? `, арт. ${product.sku}` : ""}`,
    description: productDescription(product),
    path: productPath(product),
    image: product.image,
    imageAlt: `${product.name} — ${product.material}`,
  });
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = findProduct(id);
  const structuredData = productStructuredData(product);
  const related = catalogProducts
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 3);

  return (
    <div className={styles.page}>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
        />
      )}
      <header className={styles.header}>
        <Link href="/" aria-label="Jeverly Butique — головна">
          <BrandLogo />
        </Link>
        <Link className={styles.back} href="/#collection">
          ← До колекції
        </Link>
      </header>

      <main className={styles.main}>
        <nav className={styles.breadcrumbs} aria-label="Навігаційний ланцюжок">
          <ol>
            <li><Link href="/">Колекція</Link></li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>
        <article className={styles.product}>
          <div className={styles.visual}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.image}
              alt={`${product.name} — ${product.material}`}
              width="1200"
              height="1500"
              fetchPriority="high"
            />
          </div>
          <div className={styles.details}>
            <p className={styles.eyebrow}>{product.category}</p>
            <h1>{product.name}</h1>
            <p className={styles.description}>{product.description}</p>
            <dl className={styles.specifications}>
              <div><dt>Матеріал</dt><dd>{product.material}</dd></div>
              {product.sku && (
                <div><dt>Артикул</dt><dd>{product.sku}</dd></div>
              )}
            </dl>
            <div className={styles.priceBlock}>
              <p className={styles.price}>{formatPrice(product)}</p>
              <p className={styles.note}>
                Ціна з публікації Instagram. Актуальну ціну, наявність,
                розмір і доставку підтвердимо перед замовленням.
              </p>
            </div>
            <a className={styles.primary} href={instagramUrl} target="_blank" rel="noreferrer">
              Уточнити й замовити в Instagram ↗
            </a>
            {product.sourceUrl && (
              <a className={styles.source} href={product.sourceUrl} target="_blank" rel="noreferrer">
                Оригінальна публікація ↗
              </a>
            )}
          </div>
        </article>

        {related.length > 0 && (
          <section className={styles.related} aria-labelledby="related-title">
            <p className={styles.eyebrow}>ЩЕ ТРОХИ НАТХНЕННЯ</p>
            <h2 id="related-title">Вам також може сподобатися</h2>
            <div className={styles.relatedGrid}>
              {related.map((item) => (
                <Link key={item.id} className={styles.relatedCard} href={productPath(item)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} width="600" height="750" loading="lazy" />
                  <h3>{item.name}</h3>
                  <p>{item.material}</p>
                  <span>{formatPrice(item)}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className={styles.footer}>
        <Link href="/" aria-label="Jeverly Butique — головна"><BrandLogo /></Link>
        <p>Ближче, ніж коштовність.</p>
        <a href={instagramUrl} target="_blank" rel="noreferrer">Ми поруч в Instagram ↗</a>
      </footer>
    </div>
  );
}
