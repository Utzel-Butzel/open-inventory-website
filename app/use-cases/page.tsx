import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MarketingFooter,
  MarketingHeader,
} from "@/components/marketing/site-chrome";
import { englishUseCases } from "@/components/marketing/english-use-case-pages";
import {
  marketingHref,
  marketingOgLocale,
  marketingPathAlternates,
} from "@/lib/marketing-i18n";
import { getMarketingLocale } from "@/lib/marketing-locale";

import { useCases } from "./use-cases";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getMarketingLocale();

  if (locale === "en") {
    const title = "Open Inventory use cases";
    const description =
      "Technical inventory workflows for makerspaces, families, startups, clubs, collections, schools, trades, and labs. MIT-licensed and self-hostable.";
    return {
      title: { absolute: `${title} — Open Inventory` },
      description,
      alternates: marketingPathAlternates(locale, "/use-cases"),
      openGraph: {
        title,
        description,
        url: marketingHref(locale, "/use-cases"),
        images: ["/marketing/photography/workshop-team.webp"],
        ...marketingOgLocale(locale),
      },
    };
  }

  return {
    title: { absolute: "Open Inventory für Alltag, Teams und Sammlungen" },
    description:
      "Use Cases für Open Inventory: Makerspaces, Familien, Startups, Vereine und Sammlungen. Schnell erfassen, selbst hosten und unter MIT-Lizenz anpassen.",
    alternates: marketingPathAlternates(locale, "/use-cases"),
    openGraph: {
      title: "Open Inventory für Alltag, Teams und Sammlungen",
      description:
        "Wie Teams Geräte ausleihen, Material nachbestellen und Werkzeuge im Fahrzeug finden.",
      url: marketingHref(locale, "/use-cases"),
      images: ["/marketing/photography/workshop-team.webp"],
      ...marketingOgLocale(locale),
    },
  };
}

const photos: Record<string, string> = {
  familie: "home-labels",
  verein: "parts-storage-bins",
  sammlung: "camera-collection",
  schule: "school-tablet-cart",
  handwerk: "trades-tool-case",
  labor: "lab-pipette",
};

export default async function UseCasesPage() {
  const locale = await getMarketingLocale();
  const de = locale === "de";
  const cases = de ? useCases : englishUseCases;
  const href = (slug: string) => marketingHref(locale, "/use-cases/" + slug);

  return (
    <>
      <MarketingHeader />
      <main id="main-content" className="site-shell py-12 sm:py-16">
        <h1 className="site-title">{de ? "Einsatzbereiche" : "Use cases"}</h1>
        <div className="my-12 grid gap-10 lg:grid-cols-2">
          {cases.filter(item => item.example).map(item => (
            <Link key={item.slug} href={href(item.slug)} className="group">
              <Image src={item.slug === "makerspace" ? "/marketing/screenshots/web-workshop-" + locale + ".png" : item.image!} width={1200} height={800} alt=""
                sizes="(max-width: 1023px) 94vw, 570px" loading="eager"
                className="site-product-frame aspect-[3/2] w-full object-cover object-top" />
              <h2 className="mt-5 text-2xl font-semibold tracking-tight group-hover:text-brand">{item.title}</h2>
              <p className="mt-3 max-w-[60ch] leading-7 text-muted-strong">{item.cardCopy}</p>
            </Link>
          ))}
        </div>
        <div className="divide-y divide-border border-t border-border">
          {cases.filter(item => !item.example).map(item => (
            <Link key={item.slug} href={href(item.slug)}
              className="group grid grid-cols-[25%_1fr] items-center gap-x-6 gap-y-2 py-6 md:grid-cols-[18%_22%_1fr] md:gap-10">
              <Image src={"/marketing/photography/" + photos[item.slug] + ".webp"} alt=""
                width={450} height={300} sizes="(max-width: 767px) 25vw, 220px"
                className="row-span-2 aspect-square w-full rounded-xl object-cover md:row-span-1 md:aspect-[1.65]" />
              <h2 className="text-xl font-semibold tracking-tight group-hover:text-brand sm:text-2xl">{item.name}</h2>
              <p className="max-w-[54ch] text-[15px] leading-6 text-muted-strong md:text-base md:leading-7">{item.cardCopy}</p>
            </Link>
          ))}
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}
