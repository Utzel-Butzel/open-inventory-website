import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppPhonePreview } from "@/components/marketing/app-phone-preview";
import { ProductCapture } from "@/components/marketing/product-capture";
import { AppDownloads } from "@/components/marketing/app-downloads";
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

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getMarketingLocale();
  const title = locale === "de" ? "Open Inventory Apps" : "Open Inventory apps";
  const description = locale === "de"
    ? "Mobile Apps für Open Inventory: Android-App bei Google Play und iPhone-App im App Store herunterladen und App-Funktionen entdecken."
    : "Mobile apps for Open Inventory: download the Android app on Google Play and the iPhone app on the App Store and explore mobile app features.";
  return {
    title: { absolute: title },
    description,
    alternates: marketingPathAlternates(locale, "/app"),
    openGraph: {
      title,
      description,
      url: locale === "de" ? "/de/app" : "/app",
      images: ["/marketing/ios-app-icon-current.png"],
      ...marketingOgLocale(locale),
    },
  };
}

type AppFeature = {
  title: string;
  copy: string;
};

const everydayFeatures: AppFeature[] = [
  {
    title: "Typenschild und Zubehör fotografieren",
    copy: "Nimm bis zu zwölf Fotos auf oder wähle sie aus der Mediathek. So bleiben Gesamtansicht, Typenschild und Zubehör am selben Eintrag.",
  },
  {
    title: "KI-Vorschläge prüfen",
    copy: "Wenn du KI aktivierst, schlägt sie Angaben zum Foto vor. Prüfe und korrigiere Name und Beschreibung, bevor du sie übernimmst.",
  },
  {
    title: "QR-Codes und Barcodes scannen",
    copy: "Scanne ein Inventaretikett oder einen vorhandenen Barcode. Ein bekannter Code öffnet den passenden Eintrag.",
  },
  {
    title: "Standort nachsehen",
    copy: "Suche nach einem Gegenstand und sieh Fotos, Standort und Bestand nach. Änderungen sind auch in der Webanwendung sichtbar.",
  },
  {
    title: "Buchen direkt am Regal",
    copy: "Erfasse einen Zugang mit einem Tipp oder bestätige einen Abgang am gescannten Objekt. Die Bewegung landet in derselben Historie wie im Web.",
  },
  {
    title: "Teile per Foto zählen",
    copy: "Lass bei Bedarf Teile auf einem Foto zählen. Prüfe die markierten Treffer und korrigiere die Menge vor der Bestandsbuchung.",
  },
];

const everydayFeaturesEn: AppFeature[] = [
  {
    title: "Photograph the nameplate and accessories",
    copy: "Take up to twelve photos or select them from your library. Keep the item, its nameplate and accessories together in one record.",
  },
  {
    title: "AI drafts you can review",
    copy: "If you enable AI, it suggests details from the photo. Review and correct the name and description before accepting them.",
  },
  {
    title: "Scan QR codes and barcodes",
    copy: "Scan an inventory label or an existing barcode. A recognised code opens the matching record.",
  },
  {
    title: "Look up a location",
    copy: "Look up an item to see its photos, location and stock. Changes also appear in the web application.",
  },
  {
    title: "Record stock at the shelf",
    copy: "Add incoming stock with one tap or confirm outgoing stock on the scanned item. The movement appears in the same history as it does on the web.",
  },
  {
    title: "Count parts from a photo",
    copy: "Optionally count parts in a photo. Check the marked results and correct the quantity before recording stock.",
  },
];

function AppCaptures({ locale }: { locale: "de" | "en" }) {
  const de = locale === "de";
  return (
    <div className="mx-auto grid w-full max-w-[500px] grid-cols-2 items-end gap-5">
      <figure>
        <AppPhonePreview name="inventory" locale={locale} eager
          screenshot="/marketing/videos/app/inventory.webp"
          alt={de ? "Inventarliste auf dem iPhone" : "Inventory list on iPhone, German interface"} />
        <figcaption className="mt-4 text-center text-xs text-muted">{de ? "iPhone" : "iPhone, German interface"}</figcaption>
      </figure>
      <figure>
        <Image src="/marketing/screenshots/android-drill.png" alt={de
          ? "Android zeigt den Bohrschrauber WERK-0042 mit Lagerort und Aktionen zur Ausleihe"
          : "Android drill record with location and loan actions, German interface"}
          width={1080} height={2400} loading="eager" sizes="(max-width: 550px) 42vw, 220px"
          className="mx-auto h-auto w-[91%] rounded-[12%/5.4%] border-[5px] border-zinc-900 ring-1 ring-zinc-600" />
        <figcaption className="mt-4 text-center text-xs text-muted">{de ? "Android" : "Android, German interface"}</figcaption>
      </figure>
    </div>
  );
}

function NativeWorkflowCaptures({ locale }: { locale: "de" | "en" }) {
  const isEnglish = locale === "en";
  const captures = [
    {
      src: "/marketing/screenshots/ios-search.png",
      name: "search",
      label: isEnglish ? "Search" : "Suche",
      alt: isEnglish
        ? "Actual native Open Inventory search with demo records"
        : "Echte native Open-Inventory-Suche mit Demo-Einträgen",
    },
    {
      src: "/marketing/screenshots/ios-stock-management.png",
      name: "stock",
      label: isEnglish ? "Stock" : "Bestand",
      alt: isEnglish
        ? "Actual native Open Inventory stock management with demo data"
        : "Echte native Open-Inventory-Bestandsverwaltung mit Demo-Daten",
    },
    {
      src: "/marketing/screenshots/ios-map.png",
      name: "map",
      label: isEnglish ? "Map" : "Karte",
      alt: isEnglish
        ? "Actual native Open Inventory map with purpose-built demo locations"
        : "Echte native Open-Inventory-Karte mit eigens angelegten Demo-Orten",
    },
  ];

  return (
    <section className="site-section bg-surface-subtle">
      <div className="site-shell">
        <h2 className="site-heading">{isEnglish ? "Search, stock and locations on iPhone" : "Suche, Bestand und Standorte auf dem iPhone"}</h2>
        <div className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-5 sm:grid sm:grid-cols-3">
          {captures.map((capture) => (
            <figure
              key={capture.src}
              className="mx-auto w-[72%] max-w-[260px] shrink-0 snap-center sm:w-full"
            >
              <AppPhonePreview name={capture.name} screenshot={capture.src} alt={capture.alt} locale={locale} />
              <figcaption className="mt-4 text-center text-sm text-muted">
                {capture.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function AppPage() {
  const locale = await getMarketingLocale();
  const isEnglish = locale === "en";
  const startSteps: Array<{
    title: string;
    copy: string;
  }> = isEnglish
    ? [
        {
          title: "Open the app",
          copy: "Start Open Inventory on your phone and allow camera access when prompted.",
        },
        {
          title: "Connect your instance",
          copy: "Enter the HTTPS address of your Open Inventory instance once.",
        },
        {
          title: "Sign in",
          copy: "Sign in using your account or configured single sign-on, then select your organisation.",
        },
        {
          title: "Start capturing",
          copy: "Photograph your first item, add its location and check the record in your browser.",
        },
      ]
    : [
        {
          title: "App öffnen",
          copy: "Starte Open Inventory auf deinem Telefon und erlaube beim ersten Mal den Kamerazugriff.",
        },
        {
          title: "Instanz verbinden",
          copy: "Trage einmalig die HTTPS-Adresse deiner Open-Inventory-Instanz ein.",
        },
        {
          title: "Anmelden",
          copy: "Nutze dein Konto oder das eingerichtete Single Sign-on und wähle deine Organisation.",
        },
        {
          title: "Erfassen",
          copy: "Fotografiere den ersten Gegenstand, ergänze den Lagerort und öffne den Eintrag im Browser.",
        },
      ];

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <MarketingHeader />

      <main id="main-content">
        <section className="site-intro border-b border-border">
          <div className="site-shell relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_0.78fr] lg:gap-10">
            <div className="max-w-[650px]">
              <h1 className="site-title">{isEnglish ? "Open Inventory for iPhone and Android" : "Open Inventory für iPhone und Android"}</h1>
              <p className="mt-5 max-w-[600px] text-[17px] leading-8 text-muted-strong sm:text-[19px]">
                {isEnglish
                  ? "Photograph new tools, scan a label or record how many parts you took. Both apps connect to your own Open Inventory server."
                  : "Fotografiere neue Werkzeuge, scanne ein Etikett oder buche die entnommene Menge. Beide Apps verbinden sich mit deinem eigenen Open-Inventory-Server."}
              </p>

              <div id="app-downloads" className="scroll-mt-24">
                <AppDownloads locale={locale} />
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <Link href="#app-workflows" className="site-link">
                  {isEnglish ? "Explore the workflows" : "Abläufe ansehen"}
                  <ArrowRight aria-hidden="true" />
                </Link>
                <Link href="#getting-started" className="site-link">
                  {isEnglish ? "Connect your app" : "App verbinden"}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>

            <AppCaptures locale={locale} />
          </div>
        </section>

        <section id="app-workflows" className="site-section scroll-mt-24">
          <div className="site-shell">
            <div className="max-w-3xl">
              <h2 className="site-heading">
                {isEnglish
                  ? "Capture, scan and check stock"
                  : "Erfassen, scannen und buchen"}
              </h2>
              <p className="mt-6 text-[17px] leading-8 text-muted">
                {isEnglish
                  ? "Both apps use your web inventory and permissions. If you lose your connection, you can resume saved uploads."
                  : "Beide Apps nutzen dieselben Einträge und Berechtigungen wie die Webanwendung. Bei einem Verbindungsabbruch kannst du gespeicherte Uploads fortsetzen."}
              </p>
            </div>

            <dl className="site-rows mt-10">
              {(isEnglish ? everydayFeaturesEn : everydayFeatures).map(({ title, copy }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{copy}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <NativeWorkflowCaptures locale={locale} />

        <section className="site-section bg-surface">
          <div className="site-shell grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="site-heading">
                {isEnglish
                  ? "Record rooms with a LiDAR iPhone"
                  : "Räume mit einem LiDAR-iPhone erfassen"}
              </h2>
              <p className="mt-6 text-[16px] leading-7 text-muted-strong">
                {isEnglish
                  ? "Use RoomPlan on a compatible iPhone with LiDAR to scan a room. Mark the soldering station by the window, then open its pin in the 3D view in your browser."
                  : "Mit RoomPlan erfasst du auf einem kompatiblen LiDAR-iPhone den Raum. Markiere die Lötstation am Fenster. Im Browser kannst du ihren Eintrag dann direkt aus dem 3D-Modell öffnen."}
              </p>
              <Link className="site-link mt-6" href={marketingHref(locale, "/features/orte-raeume")}>
                {isEnglish ? "Explore locations and rooms" : "Mehr zu Orten und Räumen"}<ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="min-w-0">
              <ProductCapture locale={locale} src={`/marketing/screenshots/web-room-${locale}.png`} width={1590} height={922}
                alt={isEnglish ? "Soldering station selected in the 3D room" : "Im 3D-Raum ausgewählte Lötstation"}
                caption={isEnglish ? "Workshop demo · 3D view in the browser" : "Werkstatt-Demo · 3D-Ansicht im Browser"} />
            </div>
          </div>
        </section>

        <section id="getting-started" className="site-section scroll-mt-24">
          <div className="site-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="site-heading">{isEnglish ? "Connect the app to your server" : "Die App mit deinem Server verbinden"}</h2>
              <Link href={marketingHref(locale, "/docs#hosting")} className="site-link mt-6">{isEnglish ? "Set up your server" : "Eigenen Server einrichten"}</Link>
            </div>
            <ol className="site-steps">
              {startSteps.map(({ title, copy }) => (
                <li key={title}><h3>{title}</h3><p>{copy}</p></li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
