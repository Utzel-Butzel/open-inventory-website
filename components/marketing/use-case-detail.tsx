import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MarketingFooter, MarketingHeader } from "./site-chrome";
import { marketingHref, type MarketingLocale } from "@/lib/marketing-i18n";
import { useCaseWebCaptures, type UseCase } from "@/app/use-cases/use-cases";
import { ProductCapture } from "./product-capture";
import styles from "./use-case-detail.module.css";

// These are example workflows, not customer testimonials or usage claims.
const contexts: Record<string, { de: string[]; en: string[] }> = {
  makerspace: {
    de: ["Wer hat den Akkuschrauber?", "Ein Werkzeug von der Aufnahme bis zur Rückgabe", "Werkzeugausgabe und Materiallager", "Bestände und Buchungen im Browser"],
    en: ["Who has the cordless drill?", "A tool from its first photo to its return", "Tool lending and workshop supplies", "Stock and movements in the browser"],
  },
  familie: {
    de: ["In welcher Kiste liegt der Campingkocher?", "Eine Kiste für den nächsten Campingurlaub", "Kisten, Erinnerungsstücke und geliehene Dinge", "Etiketten im Browser gestalten"],
    en: ["Which box is the camping stove in?", "Packing a box for the next camping trip", "Storage boxes, keepsakes and borrowed items", "Designing labels in the browser"],
  },
  startup: {
    de: ["Welches Gerät ist noch frei?", "Einen Laptop an ein Teammitglied ausgeben", "Geräte im Team verwalten", "Angaben, Fotos und Standort am Eintrag"],
    en: ["Which device is available?", "Assigning a laptop to a team member", "Managing team equipment", "Details, photos and location in an item record"],
  },
  verein: {
    de: ["Ist das Material für Samstag noch da?", "Die Ausrüstung für eine Veranstaltung vorbereiten", "Ausleihe im Verein organisieren", "Materialbestand und Verfügbarkeit"],
    en: ["Is the equipment available for Saturday?", "Preparing equipment for an event", "Organising club loans", "Stock and availability"],
  },
  sammlung: {
    de: ["Was weißt du über dieses Stück?", "Ein neues Sammlungsstück dokumentieren", "Fotos und Angaben zur Sammlung", "Fotos und Angaben an einem Eintrag"],
    en: ["What do you know about this piece?", "Documenting a new addition to a collection", "Collection photos and records", "Photos and details in one record"],
  },
  schule: {
    de: ["Wo ist der Beamer für den Unterricht?", "Ein Leihgerät für die nächste Stunde erfassen", "Unterrichtsmaterial gemeinsam nutzen", "Bestände im Überblick"],
    en: ["Where is the classroom projector?", "Recording equipment for the next lesson", "Sharing teaching equipment", "Stock overview"],
  },
  handwerk: {
    de: ["Liegt das Werkzeug im Lager oder im Fahrzeug?", "Werkzeug für einen Einsatz vorbereiten", "Werkzeug und Material unterwegs", "Bestände an mehreren Lagerorten"],
    en: ["Is the tool in storage or in the van?", "Preparing tools for a job", "Tools and supplies on site", "Stock across storage locations"],
  },
  labor: {
    de: ["An welchem Arbeitsplatz steht das Messgerät?", "Ein Messgerät im Labor zuordnen", "Geräte, Proben und Verbrauchsmaterial", "Bestände an mehreren Standorten"],
    en: ["Which bench is the instrument on?", "Assigning an instrument in the lab", "Instruments, samples and consumables", "Stock across locations"],
  },
};

export function UseCaseDetail({ useCase, locale }: { useCase: UseCase; locale: MarketingLocale }) {
  const de = locale === "de";
  const example = useCase.example;
  const [question, workflow, features, caption] = contexts[useCase.slug][locale];
  const href = (path: string) => marketingHref(locale, path);
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <MarketingHeader />
      <main id="main-content" className={styles.page}>
        <section className={`site-shell ${styles.hero}`}>
          <Link href={href("/use-cases")} className="site-link"><ArrowLeft aria-hidden="true" />{de ? "Alle Einsatzbereiche" : "All use cases"}</Link>
          <div className={styles.heroGrid}>
            <div>
              <h1>{example ? useCase.title : question}</h1>
              <p className={styles.intro}>{useCase.description}</p>
              {example && <p className={styles.note}><a href={example.url} className="site-link">{example.name}<ArrowRight aria-hidden="true" /></a></p>}
            </div>
            {example?.photoCaption && useCase.image ? (
            <figure className={styles.product}>
              <Image src={useCase.image} alt={useCase.imageAlt ?? ""} width={1920} height={1280} preload sizes="(max-width: 900px) 92vw, 650px" className="h-auto w-full" />
              <figcaption>{example.photoCaption}</figcaption>
            </figure>
            ) : (
              <ProductCapture locale={locale} src={useCaseWebCaptures[useCase.slug]} width={1440} height={960}
                alt={caption} caption={caption + (de ? " mit Beispieldaten" : " with demo data in German")} eager />
            )}
          </div>
        </section>

        {!example && <section className={styles.workflow}>
          <div className={`site-shell ${styles.workflowGrid}`}>
            <div>
              <h2>{workflow}</h2>
              <p className={styles.body}>{useCase.challenge}</p>
            </div>
            <ol className="site-steps">
              {useCase.steps.map(step => <li key={step.title}>
                <h3>{step.title}</h3><p>{step.description}</p>
              </li>)}
            </ol>
          </div>
        </section>}

        <section className={`site-shell ${styles.features}`}>
          <h2>{example?.sectionTitle ?? features}</h2>
          {example && <p className={styles.body}>{useCase.challenge}</p>}
          <dl className="site-rows my-8">
            {useCase.features.map(feature => (
              <div key={feature.title}>
                <dt>{feature.href ? <Link href={href(feature.href)} className="hover:text-brand underline decoration-border-strong underline-offset-4">{feature.title}</Link> : feature.title}</dt>
                <dd>{feature.description}</dd>
              </div>
            ))}
          </dl>
          <Link href={href("/features")} className="site-link">{de ? "Alle Funktionen ansehen" : "Explore all features"}<ArrowRight aria-hidden="true" /></Link>
        </section>

      </main>
      <MarketingFooter />
    </div>
  );
}
