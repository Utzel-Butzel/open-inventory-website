import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { marketingHref, technicalDocsHref } from "@/lib/marketing-i18n";
import { FounderStory } from "@/components/marketing/founder-story";
import {
  MarketingFooter,
  MarketingHeader,
} from "@/components/marketing/site-chrome";
import {
  marketingOgLocale,
  marketingPathAlternates,
} from "@/lib/marketing-i18n";
import { getMarketingLocale } from "@/lib/marketing-locale";

const githubUrl = "https://github.com/Utzel-Butzel/inventory";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getMarketingLocale();
  const title = locale === "de" ? "Open Source & Self-hosting — Open Inventory" : "Open source & self-hosting — Open Inventory";
  const description = locale === "de"
    ? "MIT-lizenziertes Inventarsystem mit Docker, PostgreSQL, Apps für iPhone und Android und offener OpenAPI-3.1-Schnittstelle – auf deiner Infrastruktur betreibbar."
    : "MIT-licensed inventory software with Docker, PostgreSQL, iPhone and Android apps and an OpenAPI 3.1 contract, designed to run on your infrastructure.";
  return {
    title: { absolute: title },
    description,
    alternates: marketingPathAlternates(locale, "/open-source"),
    openGraph: {
      title,
      description,
      url: locale === "de" ? "/de/open-source" : "/open-source",
      images: ["/og.png"],
      ...marketingOgLocale(locale),
    },
  };
}

export default async function OpenSourcePage() {
  const locale = await getMarketingLocale();
  const de = locale === "de";
  const href = (path: string) => marketingHref(locale, path);
  const data = de ? [
    ["Bestände", "Die Einträge liegen in deiner PostgreSQL-Datenbank.", "Du kannst die Datenbank bei einem externen Anbieter betreiben und seine Verbindungsadresse eintragen."],
    ["Dateien", "Fotos und Dokumente liegen im Docker-Setup in einem eigenen Volume.", "Mit Openinary als Speicher gehen die hochgeladenen Medien an diesen Dienst."],
    ["KI", "Ohne eingerichteten KI-Dienst erfasst du die Angaben von Hand.", "Für Analyse, Fotozählung, Übersetzung oder Titelbilder gehen die benötigten Bilder oder Texte an den gewählten Dienst, etwa Google, Replicate oder eine OpenAI-kompatible API."],
    ["Karten", "Auch ohne Mapbox-Token lädt die Karte Straßen- und Satellitenbilder von externen Quellen.", "Du kannst Mapbox verwenden oder eigene Adressen für Kartenkacheln hinterlegen."],
    ["Anmeldung", "Lokale Benutzerkonten und Rollen liegen in deiner Datenbank.", "Bei Auth0 oder einem anderen OpenID-Connect-Anbieter läuft die Anmeldung über den gewählten Dienst."],
  ] : [
    ["Stock", "Records live in your PostgreSQL database.", "To use a managed database, enter the connection URL supplied by your provider."],
    ["Files", "The Docker setup stores photos and documents in a separate volume.", "If you select Openinary for storage, it receives the uploaded media."],
    ["AI", "Enter details by hand without configuring an AI provider.", "Analysis, photo counting, translation and cover images send the required images or text to your provider, such as Google, Replicate or an OpenAI-compatible API."],
    ["Maps", "Even without a Mapbox token, the map loads street and satellite tiles from external sources.", "Use Mapbox or supply your own tile URLs."],
    ["Sign-in", "Local accounts and roles live in your database.", "With Auth0 or another OpenID Connect provider, sign-in goes through the chosen service."],
  ];

  return (
    <>
      <MarketingHeader />
      <main id="main-content">
        <header className="site-shell grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="site-title">{de ? "Open Inventory selbst betreiben" : "Hosting Open Inventory"}</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-strong">
              {de
                ? "Mit Docker Compose startest du die Web-App und PostgreSQL auf deinem Server. Die Apps für iPhone und Android verbinden sich über dieselbe HTTPS-Adresse wie dein Browser."
                : "Docker Compose runs the web app and PostgreSQL on your server. The iPhone and Android apps use the same HTTPS address as your browser."}
            </p>
            <p className="mt-4 max-w-xl leading-7 text-muted-strong">
              {de
                ? "Du verwaltest Zugänge, TLS und Updates. Sichere regelmäßig die Datenbank und die hochgeladenen Dateien."
                : "You manage access, TLS and updates. Schedule backups for both the database and uploaded files."}
            </p>
            <Link href={href("/docs#hosting")} className="site-button site-button-primary mt-6">{de ? "Zur Installationsanleitung" : "Installation guide"}</Link>
          </div>
          <figure>
            <Image src="/marketing/real-world/shelf-labels.webp" width={1280} height={960} loading="eager"
              sizes="(max-width: 1023px) 92vw, 560px" className="w-full rounded-2xl"
              alt={de ? "Batteriefächer mit QR-Etiketten" : "QR labels on battery bins"} />
            <figcaption className="mt-3 text-sm text-muted">
              {de ? "Die QR-Codes am Regal führen direkt zu den Einträgen auf unserem Server." : "The QR codes on our shelves link directly to the records on our server."}
            </figcaption>
          </figure>
        </header>
        <section className="site-section border-t border-border bg-surface">
          <div className="site-shell">
            <h2 className="site-heading">{de ? "Wo liegen die Daten?" : "Where does the data go?"}</h2>
            <table className="mt-8 w-full table-fixed text-left leading-7 max-md:text-sm max-md:leading-6 max-sm:relative max-sm:block max-sm:[&_tbody]:block max-sm:[&_th]:block max-sm:[&_td]:block max-sm:[&_tr]:block max-sm:[&_tr]:pb-4">
              <thead className="max-sm:sr-only">
                <tr className="border-b border-border-strong align-bottom">
                  <th scope="col" className="w-[20%] pb-4 pr-3 font-semibold max-md:w-1/4">{de ? "Bereich" : "Area"}</th>
                  <th scope="col" className="w-[36%] pb-4 pr-4 font-semibold">{de ? "Standardbetrieb" : "Default setup"}</th>
                  <th scope="col" className="pb-4 font-semibold">{de ? "Optionale Dienste" : "Optional services"}</th>
                </tr>
              </thead>
              <tbody>
                {data.map(([name, core, option]) => (
                  <tr key={name} className="border-b border-border align-top last:border-0">
                    <th scope="row" className="py-5 pr-3 font-medium max-sm:pb-2 max-sm:text-lg">{name}</th>
                    <td className="py-5 pr-4 text-muted-strong max-sm:py-1 md:pr-10">{core}</td>
                    <td className="py-5 text-muted-strong max-sm:py-1">{option}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <a className="site-link mt-6" href={technicalDocsHref("operations")}>{de ? "Betrieb und Backups" : "Operations and backups"}</a>
          </div>
        </section>
        <section className="site-shell grid gap-12 py-16 md:grid-cols-2 md:gap-20">
          <div>
            <h2 className="text-2xl font-semibold">{de ? "Quellcode und MIT-Lizenz" : "Source code and MIT license"}</h2>
            <p className="mt-4 leading-7 text-muted-strong">
              {de
                ? "Du kannst Open Inventory privat und kommerziell nutzen, verändern und weitergeben. Bei der Weitergabe bleiben Lizenz und Copyright-Hinweis erhalten. Die Software kommt ohne Gewährleistung. Auf GitHub kannst du Fehler melden und Änderungen vorschlagen."
                : "You can use, modify and distribute Open Inventory for personal or commercial use. Keep the copyright and license notices when distributing it. The software comes without warranty. Report issues or propose changes on GitHub."}
            </p>
            <div className="mt-5 flex flex-wrap gap-6">
              <a className="site-link" href={githubUrl}>GitHub</a>
              <a className="site-link" href={githubUrl + "/blob/main/LICENSE"}>{de ? "Lizenztext" : "License text"}</a>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">{de ? "Daten austauschen" : "Exchanging data"}</h2>
            <p className="mt-4 leading-7 text-muted-strong">
              {de
                ? "Für Tabellen kannst du CSV-Dateien importieren und exportieren. Über die REST-API greifen eigene Skripte mit begrenzten Zugriffsrechten auf das Inventar zu. Mit dem optionalen MCP-Server kannst du KI-Assistenten anbinden."
                : "Import and export CSV files for spreadsheets. Connect scripts through the REST API using scoped tokens. The optional MCP server lets AI assistants work with your inventory."}
            </p>
            <div className="mt-5 flex flex-wrap gap-6">
              <a className="site-link" href={technicalDocsHref("api-reference")}>{de ? "API-Referenz" : "API reference"}</a>
              <a className="site-link" href="/openapi.yaml">OpenAPI 3.1 (YAML)</a>
              <a className="site-link" href={technicalDocsHref("mcp")}>MCP</a>
            </div>
          </div>
        </section>
        <FounderStory locale={locale} />
      </main>
      <MarketingFooter />
    </>
  );
}
