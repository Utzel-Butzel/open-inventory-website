import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MarketingFooter,
  MarketingHeader,
} from "@/components/marketing/site-chrome";
import {
  marketingHref,
  marketingOgLocale,
  marketingPathAlternates,
} from "@/lib/marketing-i18n";
import { getMarketingLocale } from "@/lib/marketing-locale";

import { articles } from "./articles";
import { englishArticles } from "./articles.en";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getMarketingLocale();
  const localizedArticles = locale === "de" ? articles : englishArticles;
  const featured = localizedArticles[0];
  const title = locale === "de"
    ? "Technische Notizen — Open Inventory"
    : "Technical notes — Open Inventory";
  const description = locale === "de"
    ? "Technische Notizen zu Batch-Erfassung, Bestandsmodell, QR-Etiketten, Self-Hosting und der nativen iOS-App von Open Inventory."
    : "Technical notes on batch capture, inventory models, QR labels, self-hosting, and the native Open Inventory iOS app.";
  const socialDescription = locale === "de"
    ? "Implementierung, Datenmodell und Betrieb des MIT-lizenzierten Open-Source-Projekts."
    : "Implementation details, data models, and operations from the MIT-licensed open-source project.";

  return {
    title: { absolute: title },
    description,
    alternates: marketingPathAlternates(locale, "/blog"),
    openGraph: {
      title,
      description: socialDescription,
      type: "website",
      url: marketingHref(locale, "/blog"),
      ...marketingOgLocale(locale),
      images: [
        {
          url: featured.cover.src,
          width: featured.cover.width,
          height: featured.cover.height,
          alt: featured.cover.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: socialDescription,
      images: [featured.cover.src],
    },
  };
}

export default async function BlogPage() {
  const locale = await getMarketingLocale();

  const list = locale === "de" ? articles : englishArticles;
  return (
    <>
      <MarketingHeader />
      <main id="main-content" className="site-shell py-12 sm:py-16">
        <h1 className="site-title">{locale === "de" ? "Technische Notizen" : "Technical notes"}</h1>
        <div className="mt-10 divide-y divide-border">
          {list.map((article, index) => (
            <Link href={marketingHref(locale, "/blog/" + article.slug)} key={article.slug}
              className={index === 0
                ? "group grid items-center gap-6 pb-10 md:grid-cols-[1.05fr_1fr] md:gap-12"
                : "group grid items-start gap-5 py-8 sm:grid-cols-[25%_1fr] sm:gap-10"}>
              <Image src={article.cover.src} alt="" width={article.cover.width} height={article.cover.height}
                sizes={index === 0 ? "(max-width: 767px) 94vw, 580px" : "(max-width: 639px) 94vw, 300px"}
                loading={index === 0 ? "eager" : "lazy"}
                className="aspect-[1.7] w-full rounded-sm object-cover" />
              <div className="max-w-[65ch]">
                <h2 className={index === 0 ? "site-heading group-hover:text-brand" : "text-2xl font-semibold leading-tight tracking-tight group-hover:text-brand sm:text-3xl"}>
                  {article.title}
                </h2>
                <p className="mt-4 leading-7 text-muted-strong">{article.excerpt}</p>
                <p className="mt-4 text-sm text-muted"><time dateTime={article.publishedAt}>{article.publishedLabel}</time> · {article.readingTime}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}
