import type { Metadata } from "next";
import { FeatureOverviewPage } from "@/components/marketing/english-feature-pages";
import {
  marketingHref,
  marketingOgLocale,
  marketingPathAlternates,
} from "@/lib/marketing-i18n";
import { getMarketingLocale } from "@/lib/marketing-locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getMarketingLocale();
  const copy = locale === "en"
    ? {
        title: "Inventory features — Open Inventory",
        description:
          "Explore Open Inventory features for stocktaking, lot tracking, maintenance, equipment inspections, lending, room booking, labels and self-hosting.",
        openGraphDescription:
          "Count stock, trace lots and schedule equipment inspections on the web, iPhone and Android.",
      }
    : {
        title: "Alle Funktionen — Open Inventory",
        description:
          "Entdecke professionelle Inventur, Chargenverwaltung, Wartung und Prüfungen sowie Ausleihe, Raumbuchung und Etikettendruck in Open Inventory.",
        openGraphDescription:
          "Bestände zählen, Chargen verfolgen und Geräteprüfungen planen. Im Browser, auf dem iPhone und unter Android.",
      };

  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: marketingPathAlternates(locale, "/features"),
    openGraph: {
      title: copy.title,
      description: copy.openGraphDescription,
      url: marketingHref(locale, "/features"),
      images: ["/og.png"],
      ...marketingOgLocale(locale),
    },
  };
}

export default async function FeaturesPage() {
  const locale = await getMarketingLocale();
  return <FeatureOverviewPage locale={locale} />;
}
