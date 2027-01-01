import type { Metadata } from "next";

import { MarketingFooter, MarketingHeader } from "@/components/marketing/site-chrome";
import {
  marketingPathAlternates,
} from "@/lib/marketing-i18n";
import { getMarketingLocale } from "@/lib/marketing-locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getMarketingLocale();
  return {
    title: { absolute: locale === "de" ? "Impressum — Open Inventory" : "Legal notice — Open Inventory" },
    alternates: marketingPathAlternates(locale, "/impressum"),
    robots: { index: false, follow: true },
  };
}

export default async function ImpressumPage() {
  const locale = await getMarketingLocale();
  const de = locale === "de";
  const repository = "https://github.com/Utzel-Butzel/inventory";
  return (
    <>
      <MarketingHeader />
      <main id="main-content" className="site-shell py-16 sm:py-24">
        <h1 className="site-title">{de ? "Impressum" : "Legal notice"}</h1>
        <address className="mt-8 leading-7 not-italic">
          Polyxo Studios GmbH<br />Reudnitzer Straße 1<br />04103 Leipzig<br />
          {de ? "Deutschland" : "Germany"}<br />
          <a className="site-link mt-3" href="mailto:support@polyxo.de">support@polyxo.de</a>
        </address>
        <a href="https://polyxo.de/imprint" className="site-link mt-5">{de ? "Impressum der Polyxo Studios GmbH" : "Polyxo Studios GmbH legal notice"}</a>
        <h2 className="mt-12 text-2xl font-semibold">{de ? "Software und Lizenz" : "Software and license"}</h2>
        <p className="mt-4 max-w-2xl leading-7 text-muted-strong">
          {de ? "Open Inventory ist ein Open-Source-Projekt unter der MIT-Lizenz. Für Komponenten Dritter gelten die jeweiligen Lizenzen." : "Open Inventory is an open-source project distributed under the MIT license. Third-party components retain their respective licenses."}
        </p>
        <div className="mt-5 flex gap-6">
          <a className="site-link" href={repository}>GitHub</a>
          <a className="site-link" href={repository + "/blob/main/LICENSE"}>{de ? "MIT-Lizenz" : "MIT license"}</a>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}
