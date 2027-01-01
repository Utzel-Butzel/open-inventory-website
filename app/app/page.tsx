import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Barcode,
  Camera,
  Link2,
  LogIn,
  PackagePlus,
  ScanLine,
  Search,
  Smartphone,
  Sparkles,
} from "lucide-react";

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
  icon: LucideIcon;
  title: string;
  copy: string;
};

const everydayFeatures: AppFeature[] = [
  {
    icon: Camera,
    title: "Fotografieren statt tippen",
    copy: "Nimm bis zu zwölf Fotos auf oder wähle sie aus der Mediathek. So bleiben Gesamtansicht, Typenschild und Zubehör am selben Eintrag.",
  },
  {
    icon: Sparkles,
    title: "Prüfbarer KI-Entwurf",
    copy: "Wenn du KI aktivierst, schlägt sie Angaben zum Foto vor. Prüfe und korrigiere Name und Beschreibung, bevor du sie übernimmst.",
  },
  {
    icon: Barcode,
    title: "QR & gängige Barcodes",
    copy: "Scanne ein Inventaretikett oder einen vorhandenen Barcode. Ein bekannter Code öffnet den passenden Eintrag.",
  },
  {
    icon: Search,
    title: "Inventar in der Tasche",
    copy: "Suche nach einem Gegenstand und sieh Fotos, Standort und Bestand nach. Änderungen sind auch in der Webanwendung sichtbar.",
  },
  {
    icon: PackagePlus,
    title: "Buchen direkt am Regal",
    copy: "Erfasse einen Zugang mit einem Tipp oder bestätige einen Abgang am gescannten Objekt. Die Bewegung landet in derselben Historie wie im Web.",
  },
  {
    icon: ScanLine,
    title: "Teile per Foto zählen",
    copy: "Lass bei Bedarf Teile auf einem Foto zählen. Prüfe die markierten Treffer und korrigiere die Menge vor der Bestandsbuchung.",
  },
];

const everydayFeaturesEn: AppFeature[] = [
  {
    icon: Camera,
    title: "Take photos instead of typing",
    copy: "Take up to twelve photos or select them from your library. Keep the item, its nameplate and accessories together in one record.",
  },
  {
    icon: Sparkles,
    title: "AI drafts you can review",
    copy: "If you enable AI, it suggests details from the photo. Review and correct the name and description before accepting them.",
  },
  {
    icon: Barcode,
    title: "QR and common barcodes",
    copy: "Scan an inventory label or an existing barcode. A recognised code opens the matching record.",
  },
  {
    icon: Search,
    title: "Inventory in your pocket",
    copy: "Look up an item to see its photos, location and stock. Changes also appear in the web application.",
  },
  {
    icon: PackagePlus,
    title: "Record stock at the shelf",
    copy: "Add incoming stock with one tap or confirm outgoing stock on the scanned item. The movement appears in the same history as it does on the web.",
  },
  {
    icon: ScanLine,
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
        <figcaption className="mt-4 text-center text-xs text-white/75">iPhone</figcaption>
      </figure>
      <figure>
        <Image src="/marketing/screenshots/android-drill.png" alt={de
          ? "Android zeigt den Bohrschrauber WERK-0042 mit Lagerort und Aktionen zur Ausleihe"
          : "Android drill record with location and loan actions, German interface"}
          width={1080} height={2400} loading="eager" sizes="(max-width: 550px) 42vw, 220px"
          className="mx-auto h-auto w-[91%] rounded-[12%/5.4%] border-[5px] border-zinc-900 ring-1 ring-zinc-600" />
        <figcaption className="mt-4 text-center text-xs text-white/75">Android</figcaption>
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
    <section className="border-y border-border bg-surface-subtle py-20 sm:py-28">
      <div className="site-shell">
        <div className="grid gap-7 lg:grid-cols-[1fr_0.68fr] lg:items-end">
          <div className="max-w-4xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              {isEnglish ? "On the phone" : "Auf dem Telefon"}
            </p>
            <h2 className="mt-4 text-[42px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[60px]">
              {isEnglish
                ? "Search, stock and locations"
                : "Suche, Bestand und Standorte"}
            </h2>
          </div>
          <p className="text-[15px] leading-7 text-muted">
            {isEnglish
              ? "Find a record, check stock and look up a location. These views show the mobile app with demo data and a German interface."
              : "Einen Eintrag finden, den Bestand prüfen und den Standort nachsehen. Diese Ansichten zeigen die App auf dem Telefon."}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {captures.map((capture) => (
            <figure
              key={capture.src}
              className="mx-auto w-full max-w-[260px]"
            >
              <AppPhonePreview name={capture.name} screenshot={capture.src} alt={capture.alt} locale={locale} />
              <figcaption className="mt-3 text-center text-[9px] font-semibold uppercase tracking-[0.13em] text-muted sm:text-[10px]">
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
    icon: LucideIcon;
    number: string;
    title: string;
    copy: string;
  }> = isEnglish
    ? [
        {
          icon: Smartphone,
          number: "01",
          title: "Open the app",
          copy: "Start Open Inventory on your phone and allow camera access when prompted.",
        },
        {
          icon: Link2,
          number: "02",
          title: "Connect your instance",
          copy: "Enter the HTTPS address of your Open Inventory instance once.",
        },
        {
          icon: LogIn,
          number: "03",
          title: "Sign in",
          copy: "Sign in using your account or configured single sign-on, then select your organisation.",
        },
        {
          icon: Camera,
          number: "04",
          title: "Start capturing",
          copy: "Photograph your first item, add its location and check the record in your browser.",
        },
      ]
    : [
        {
          icon: Smartphone,
          number: "01",
          title: "App öffnen",
          copy: "Starte Open Inventory auf deinem Telefon und erlaube beim ersten Mal den Kamerazugriff.",
        },
        {
          icon: Link2,
          number: "02",
          title: "Instanz verbinden",
          copy: "Trage einmalig die HTTPS-Adresse deiner Open-Inventory-Instanz ein.",
        },
        {
          icon: LogIn,
          number: "03",
          title: "Anmelden",
          copy: "Nutze dein Konto oder das eingerichtete Single Sign-on und wähle deine Organisation.",
        },
        {
          icon: Camera,
          number: "04",
          title: "Erfassen",
          copy: "Fotografiere den ersten Gegenstand, ergänze den Lagerort und öffne den Eintrag im Browser.",
        },
      ];

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <MarketingHeader />

      <main id="main-content">
        <section className="relative overflow-hidden bg-[#111216] text-white">
          <div className="site-shell relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_0.78fr] lg:gap-10">
            <div className="max-w-[650px]">
              <div className="flex items-center gap-5 sm:gap-6">
                <Image
                  src="/marketing/ios-app-icon-current.png"
                  alt={
                    isEnglish
                      ? "Open Inventory app icon for iOS"
                      : "App-Icon von Open Inventory für iOS"
                  }
                  width={120}
                  height={120}
                  preload
                  className="size-16 rounded-2xl shadow-[0_20px_55px_rgba(0,0,0,0.42)] ring-1 ring-white/15 sm:size-20 sm:rounded-[19px]"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-inverse">
                    {isEnglish ? "Open Inventory apps" : "Open Inventory Apps"}
                  </p>
                  <p className="mt-2 text-sm text-white/65">
                    {isEnglish ? "iPhone and Android · German demo screens" : "iPhone und Android"}
                  </p>
                </div>
              </div>

              <h1 className="site-title mt-6">{isEnglish ? "Inventory at the shelf" : "Inventar direkt am Regal"}</h1>
              <p className="mt-5 max-w-[600px] text-[17px] leading-8 text-white/65 sm:text-[19px]">
                {isEnglish
                  ? "Photograph new tools, scan a label or record how many parts you took. Both apps connect to your own Open Inventory server."
                  : "Fotografiere neue Werkzeuge, scanne ein Etikett oder buche die entnommene Menge. Beide Apps verbinden sich mit deinem eigenen Open-Inventory-Server."}
              </p>

              <div id="app-downloads" className="scroll-mt-24">
                <AppDownloads locale={locale} />
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <Link href="#app-workflows" className="site-link !text-brand-inverse">
                  {isEnglish ? "Explore the workflows" : "Abläufe ansehen"}
                  <ArrowRight aria-hidden="true" />
                </Link>
                <Link href="#getting-started" className="site-link !text-brand-inverse">
                  {isEnglish ? "Connect your app" : "App verbinden"}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>

            <AppCaptures locale={locale} />
          </div>
        </section>

        <section id="app-workflows" className="scroll-mt-24 py-20 sm:py-28">
          <div className="site-shell">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                {isEnglish ? "Day to day" : "Im Alltag"}
              </p>
              <h2 className="mt-4 text-[42px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[60px]">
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

            <dl className="mt-10 grid gap-x-12 md:grid-cols-2">
              {(isEnglish ? everydayFeaturesEn : everydayFeatures).map(({ title, copy }) => (
                <div key={title} className="border-t border-border py-6">
                  <dt className="text-lg font-semibold">{title}</dt>
                  <dd className="mt-2 max-w-xl text-sm leading-7 text-muted">{copy}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <NativeWorkflowCaptures locale={locale} />

        <section className="border-y border-border bg-[#17181d] py-20 text-white sm:py-28">
          <div className="site-shell grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-inverse">
                {isEnglish ? "Optional on LiDAR devices" : "Optional auf LiDAR-Geräten"}
              </p>
              <h2 className="mt-4 text-[40px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[54px]">
                {isEnglish
                  ? "Record rooms with a LiDAR iPhone"
                  : "Räume mit einem LiDAR-iPhone erfassen"}
              </h2>
              <p className="mt-6 text-[16px] leading-7 text-white/65">
                {isEnglish
                  ? "Use RoomPlan on a compatible iPhone with LiDAR to scan a room. Mark the soldering station by the window, then open its pin in the 3D view in your browser."
                  : "Mit RoomPlan erfasst du auf einem kompatiblen LiDAR-iPhone den Raum. Markiere die Lötstation am Fenster. Im Browser kannst du ihren Eintrag dann direkt aus dem 3D-Modell öffnen."}
              </p>
              <Link className="site-link mt-6 !text-brand-inverse" href={marketingHref(locale, "/features/orte-raeume")}>
                {isEnglish ? "Explore locations and rooms" : "Mehr zu Orten und Räumen"}<ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <div className="[&_figcaption]:text-white/75">
              <ProductCapture locale={locale} src={`/marketing/screenshots/web-room-${locale}.png`} width={1590} height={922}
                alt={isEnglish ? "Soldering station selected in the 3D room" : "Im 3D-Raum ausgewählte Lötstation"}
                caption={isEnglish ? "Workshop demo · 3D view in the browser" : "Werkstatt-Demo · 3D-Ansicht im Browser"} />
            </div>
          </div>
        </section>

        <section id="getting-started" className="site-section scroll-mt-24">
          <div className="site-shell">
            <h2 className="site-heading">{isEnglish ? "Connect the app to your server" : "Die App mit deinem Server verbinden"}</h2>
            <ol className="mt-10 grid overflow-hidden rounded-2xl bg-[#17181d] text-white md:grid-cols-2 lg:grid-cols-4">
              {startSteps.map(({ icon: StepIcon, number, title, copy }, index) => (
                <li
                  key={number}
                  className="relative border-b border-white/10 p-7 last:border-b-0 md:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0 lg:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-10 place-items-center rounded-2xl bg-white/[0.07] text-brand-inverse ring-1 ring-white/10">
                      <StepIcon className="size-5" strokeWidth={1.55} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-white/65">
                      {number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[20px] font-semibold tracking-[-0.035em]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/65">{copy}</p>
                  {index < startSteps.length - 1 ? (
                    <ArrowRight
                      className="absolute -right-3 top-14 z-10 hidden size-6 rounded-full bg-[#17181d] p-1 text-brand-inverse lg:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-border py-10">
          <div className="site-shell flex flex-wrap gap-6">
            <Link href="#app-downloads" className="site-link">{isEnglish ? "Download the apps" : "Zu den App-Downloads"}<ArrowRight aria-hidden="true" /></Link>
            <Link href={isEnglish ? "/docs#docker" : "/de/docs#docker"} className="site-link">{isEnglish ? "Set up your server" : "Eigenen Server einrichten"}<ArrowRight aria-hidden="true" /></Link>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
