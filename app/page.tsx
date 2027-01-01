import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Github, MapPin } from "lucide-react";

import { AppStoreBadges } from "@/components/marketing/app-store-badges";
import { MarketingFooter, MarketingHeader } from "@/components/marketing/site-chrome";
import { StockModuleLinks } from "@/components/marketing/stock-module-links";
import { WorkshopTour } from "@/components/marketing/workshop-tour";
import { marketingHref, marketingOgLocale, marketingPathAlternates } from "@/lib/marketing-i18n";
import { getMarketingLocale } from "@/lib/marketing-locale";
import { publicDemoUrl } from "@/lib/site-config";
import styles from "./page.module.css";

const githubUrl = "https://github.com/Utzel-Butzel/inventory";

const content = {
  de: {
    title: "Open Inventory – Open-Source-Inventarverwaltung für Teams",
    description: "Erfasse Geräte und Material, finde den Lagerort und verfolge Ausleihen. Open Inventory läuft auf deinem Server, im Browser, auf dem iPhone und unter Android.",
    eyebrow: "Open-Source-Inventarverwaltung",
    headline: ["Wo ist die", "Lötstation?"],
    intro: "Mit Open Inventory sieht dein Team, wo Geräte stehen, wer sie ausgeliehen hat und wie viel Material noch da ist.",
    demo: "Live-Demo öffnen",
    host: "Selbst hosten",
    license: "Quellcode auf GitHub · MIT-Lizenz",
    photoAlt: "An der Werkbank wird eine Platine gelötet.",
    screenAlt: "Die iPhone-App zeigt die verfügbare Lötstation Weller WE1010 mit Seriennummer, Standort und Bestand.",
    location: "Elektroniklabor, Bank 3",
    app: "iPhone und Android",
    labelsTitle: "Ein Scan am Regal",
    labelsCopy: "AA und AAA liegen bei uns direkt nebeneinander. Auf den Etiketten stehen Name und Bild. Wenn du eine Packung herausnimmst, scannst du den QR-Code und buchst die Menge am Handy.",
    labelsLink: "Eigene Etiketten drucken",
    appLink: "Die Apps ansehen",
    shelfAlt: "Zwei Regalfächer mit QR-Etiketten für AA- und AAA-Batterien",
    binAlt: "Blaue Teilebox mit Abstandshaltern und einem Etikett mit Abbildung und QR-Code",
    labelCaption: "Aus unserem Lager · Die Etiketten kleben am Regal und direkt an der Teilebox.",
    scenariosTitle: "Open Inventory im Alltag",
    scenarioLink: "Alle Einsatzbereiche",
    scenarios: [
      { title: "Handwerk", copy: "Welches Werkzeug liegt noch im Fahrzeug?", slug: "handwerk", image: "trades-tool-case" },
      { title: "Makerspace", copy: "Wer hat den Bohrschrauber bis Freitag reserviert?", slug: "makerspace", image: "workshop-team" },
      { title: "Labor", copy: "Welche Pipette muss als Nächstes zur Prüfung?", slug: "labor", image: "lab-pipette" },
    ],
    faqTitle: "Vor dem Start",
    faqs: [
      { q: "Was kostet Open Inventory?", a: "Die Software ist unter der MIT-Lizenz kostenlos nutzbar. Du bezahlst den Betrieb deines Servers und gegebenenfalls externe Dienste.", href: "/open-source", link: "Lizenz und Betrieb" },
      { q: "Kann ich meine vorhandenen Listen übernehmen?", a: "Öffne in den Einstellungen den Datentransfer. Wähle eine CSV- oder Excel-Datei (.xlsx) und prüfe die Spalten in der Vorschau. Bei Excel liest die App das erste Tabellenblatt. Für CSV-Dateien aus Homebox und Snipe-IT gibt es eigene Importprofile.", href: "/features/labels-api#import-export", link: "Import und Export" },
      { q: "Was brauche ich für den eigenen Server?", a: "Für die Installation mit Docker Compose brauchst du Speicherplatz für die PostgreSQL-Datenbank und die hochgeladenen Dateien. Plane regelmäßige Backups für beides ein. Die mobilen Apps verbindest du über die HTTPS-Adresse deines Servers.", href: "/docs#docker", link: "Installation mit Docker Compose" },
      { q: "Geht das auch ohne KI?", a: "Ja. Du kannst jeden Eintrag von Hand anlegen, Fotos hinzufügen und Bestände buchen. Für Vorschläge zu Bildern und Texten richtest du bei Bedarf einen KI-Dienst ein. Dieser erhält die für den jeweiligen Auftrag nötigen Daten.", href: "/features/erfassen", link: "Fotoerfassung und optionale KI" },
      { q: "Wie bekomme ich die Apps?", a: "Die iPhone-App findest du im App Store (ab iOS 17), die Android-App bei Google Play (ab Android 8.0). Beide verbinden sich mit deiner eigenen Open-Inventory-Installation.", href: "/app#app-downloads", link: "Zu den App-Downloads" },
      { q: "Wer darf Bestände und Preise sehen?", a: "Du legst pro Organisation fest, wer Inventar ansehen, bearbeiten oder buchen darf. Die Leserechte für Preise und Standorte kannst du getrennt vergeben.", href: "/features/betrieb-sicherheit#rechte", link: "Rollen und Zugriffsrechte" },
    ],
    closingTitle: "Die Werkstatt selbst erkunden",
    closingCopy: "Öffne die schreibgeschützte Demo mit Geräten und Material aus der Beispielwerkstatt.",
  },
  en: {
    title: "Open Inventory – Open-source inventory management for teams",
    description: "Catalogue equipment, locate supplies and track loans. Host Open Inventory on your server and use it in the browser, on iPhone and on Android.",
    eyebrow: "Open-source inventory management",
    headline: ["Where’s the", "soldering station?"],
    intro: "Open Inventory shows your team where equipment belongs, who has it on loan and how many supplies are left.",
    demo: "Open live demo",
    host: "Host it yourself",
    license: "Source on GitHub · MIT license",
    photoAlt: "Soldering a circuit board at a workshop bench.",
    screenAlt: "The iPhone app in German shows an available Weller WE1010 soldering station, its serial number, location and stock.",
    location: "Electronics lab, bench 3",
    app: "iPhone and Android",
    labelsTitle: "Scan right at the shelf",
    labelsCopy: "We keep AA and AAA batteries side by side. The name and picture on each label tell you which is which. When you take a pack, scan the QR code and record the quantity on your phone.",
    labelsLink: "Print your own labels",
    appLink: "Explore the apps",
    shelfAlt: "Adjacent shelves with QR labels for AA and AAA batteries",
    binAlt: "Blue parts bin holding spacers with an illustrated QR label",
    labelCaption: "Our storeroom · Labels on the shelf and on the parts bin itself.",
    scenariosTitle: "Open Inventory at work",
    scenarioLink: "All use cases",
    scenarios: [
      { title: "Field service", copy: "Which tools are still in the van?", slug: "handwerk", image: "trades-tool-case" },
      { title: "Makerspace", copy: "Who reserved the drill until Friday?", slug: "makerspace", image: "workshop-team" },
      { title: "Lab", copy: "Which pipette is due for inspection next?", slug: "labor", image: "lab-pipette" },
    ],
    faqTitle: "Before you start",
    faqs: [
      { q: "What does Open Inventory cost?", a: "The software is free to use under the MIT license. You pay for your server and any optional external services you choose.", href: "/open-source", link: "License and hosting" },
      { q: "Can I bring in my existing lists?", a: "Open Data transfer in Settings. Choose a CSV or Excel (.xlsx) file and check the columns in the preview. Excel imports read the first worksheet. Homebox and Snipe-IT CSV exports have dedicated import profiles.", href: "/features/labels-api#import-export", link: "Import and export" },
      { q: "What do I need to self-host?", a: "To install with Docker Compose, allow space for the PostgreSQL database and uploaded files. Schedule regular backups of both. Connect the mobile apps using your server’s HTTPS address.", href: "/docs#docker", link: "Install with Docker Compose" },
      { q: "Does it work without AI?", a: "Yes. Create records by hand, add photos and record stock movements. If you want suggestions for images or text, configure an AI service. It receives the data needed for each request.", href: "/features/erfassen", link: "Photo capture and optional AI" },
      { q: "How do I get the apps?", a: "Download the iPhone app from the App Store (iOS 17 or later) or the Android app from Google Play (Android 8.0 or later). Both connect to your own Open Inventory installation.", href: "/app#app-downloads", link: "App downloads" },
      { q: "Who can see stock and prices?", a: "Decide who can view inventory, edit records and post stock movements in each organisation. You can grant separate read permissions for prices and locations.", href: "/features/betrieb-sicherheit#rechte", link: "Roles and access" },
    ],
    closingTitle: "Explore the workshop",
    closingCopy: "Take a look around the read-only demo with sample inventory.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getMarketingLocale();
  const { title, description } = content[locale];
  return {
    title: { absolute: title }, description,
    alternates: marketingPathAlternates(locale, "/"),
    openGraph: { title, description, url: marketingHref(locale, "/"), images: ["/og.png"], ...marketingOgLocale(locale) },
  };
}

export default async function HomePage() {
  const locale = await getMarketingLocale();
  const c = content[locale];
  const href = (path: string) => marketingHref(locale, path);
  const actions = (
    <div className={styles.actions}>
      <a className="site-button site-button-primary" href={publicDemoUrl}>{c.demo}<ArrowUpRight aria-hidden="true" /></a>
      <Link className="site-button site-button-secondary" href={href("/docs#docker")}>{c.host}</Link>
    </div>
  );

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <MarketingHeader />
      <main id="main-content">
        <section className={styles.hero}>
          <div className={`site-shell ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <p className="site-eyebrow">{c.eyebrow}</p>
              <h1 className={styles.heroTitle}>{c.headline[0]}{" "}<span>{c.headline[1]}</span></h1>
              <p className={styles.lead}>{c.intro}</p>
              {actions}
              <a className={styles.githubLink} href={githubUrl} target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" />{c.license}
              </a>
            </div>
            <figure className={styles.heroFigure}>
              <div className={styles.photoFrame}>
                <Image src="/marketing/photography/electronics-soldering.webp" alt={c.photoAlt} fill
                  sizes="(max-width: 899px) 90vw, (max-width: 1280px) 45vw, 550px"
                  loading="eager" fetchPriority="high" className={styles.heroPhoto} />
              </div>
              <Link className={styles.phone} href={href("/app")} aria-label={c.appLink}>
                <Image src="/marketing/screenshots/ios-item-detail.png" alt={c.screenAlt}
                  width={1206} height={2622} sizes="(max-width: 600px) 36vw, 225px" loading="eager" />
                <Image src="/marketing/devices/iphone-16-pro-max-frame.png" alt=""
                  fill sizes="(max-width: 600px) 40vw, 240px" loading="eager" />
              </Link>
              <figcaption className={styles.location}><MapPin size={16} aria-hidden="true" />{c.location}</figcaption>
            </figure>
          </div>
        </section>

        <WorkshopTour locale={locale} />
        <StockModuleLinks locale={locale} />

        <section className={`site-section ${styles.labels}`} id="etiketten-im-einsatz">
          <div className={`site-shell ${styles.labelsGrid}`}>
            <figure className={styles.labelPhotos}>
              <Image src="/marketing/real-world/shelf-labels.webp" alt={c.shelfAlt} width={1280} height={960} sizes="(max-width: 899px) 58vw, 420px" />
              <Image src="/marketing/real-world/parts-bin-label.webp" alt={c.binAlt} width={960} height={1280} sizes="(max-width: 899px) 32vw, 240px" />
              <figcaption>{c.labelCaption}</figcaption>
            </figure>
            <div>
              <p className="site-eyebrow">{c.app}</p>
              <h2 className="site-heading mt-4">{c.labelsTitle}</h2>
              <p className={styles.bodyCopy}>{c.labelsCopy}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                <Link className="site-link" href={href("/features/labels-api")}>{c.labelsLink}<ArrowRight aria-hidden="true" /></Link>
                <Link className="site-link" href={href("/app")}>{c.appLink}<ArrowRight aria-hidden="true" /></Link>
              </div>
              <AppStoreBadges locale={locale} />
            </div>
          </div>
        </section>

        <section className="site-section">
          <div className="site-shell">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="site-heading">{c.scenariosTitle}</h2>
              <Link className="site-link" href={href("/use-cases")}>{c.scenarioLink}<ArrowRight aria-hidden="true" /></Link>
            </div>
            <div className={styles.scenarioList}>
              {c.scenarios.map(item => (
                <Link key={item.slug} href={href(`/use-cases/${item.slug}`)}>
                  <Image src={`/marketing/photography/${item.image}.webp`} alt="" width={900} height={600}
                    sizes="(max-width: 699px) 28vw, (max-width: 1280px) 32vw, 380px" />
                  <div>
                    <h3>{item.title}<ArrowUpRight size={18} aria-hidden="true" /></h3>
                    <p>{item.copy}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section bg-surface">
          <div className={`site-shell ${styles.faqGrid}`}>
            <div>
              <h2 className="site-heading">{c.faqTitle}</h2>
              <Link className="site-link mt-5" href={href("/open-source")}>Open Source &amp; Self-Hosting<ArrowRight aria-hidden="true" /></Link>
            </div>
            <div className={styles.faqList}>
              {c.faqs.map(faq => (
                <details key={faq.q}>
                  <summary>{faq.q}<ChevronDown aria-hidden="true" /></summary>
                  <div>
                    <p>{faq.a}</p>
                    <a className="site-link" href={href(faq.href)}>{faq.link}<ArrowRight aria-hidden="true" /></a>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.closing}>
          <div className={`site-shell ${styles.closingInner}`}>
            <div>
              <h2 className="site-heading">{c.closingTitle}</h2>
              <p className={styles.bodyCopy}>{c.closingCopy}</p>
            </div>
            {actions}
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
