import { ProductCapture } from "./product-capture";

type Locale = "de" | "en";

type LocalizedText = Record<Locale, string>;

type ArticleCapture = {
  src: string;
  width: number;
  height: number;
  mobile?: boolean;
  title: LocalizedText;
  alt: LocalizedText;
};

const articleCaptures: Record<string, ArticleCapture> = {
  "serienerfassung-in-sekunden": {
    src: "/marketing/screenshots/web-batch.png",
    width: 1440,
    height: 960,
    title: {
      de: "Fotoablage bei der Serienerfassung",
      en: "Photo tray during batch capture",
    },
    alt: {
      de: "Open-Inventory-Webansicht der Serienerfassung mit Fotoablage und Demo-Daten",
      en: "Open Inventory batch-capture screen with a photo tray and demo data",
    },
  },
  "mengenbestand-oder-serialisiert": {
    src: "/marketing/screenshots/web-stock.png",
    width: 1440,
    height: 960,
    title: {
      de: "Bestand, Buchungen und Historie",
      en: "Stock, bookings, and movement history",
    },
    alt: {
      de: "Open-Inventory-Bestandsansicht mit Buchungen und Demo-Daten",
      en: "Open Inventory stock screen with movements and demo data",
    },
  },
  "qr-etiketten-im-makerspace": {
    src: "/marketing/screenshots/web-label-designer.png",
    width: 1440,
    height: 960,
    title: {
      de: "QR und Code 128 im Etiketteneditor",
      en: "QR and Code 128 in the label editor",
    },
    alt: {
      de: "Open-Inventory-Labeldesigner mit QR-Code, Barcode und Demo-Datensatz",
      en: "Open Inventory label designer with a QR code, barcode, and demo record",
    },
  },
  "warum-inventar-selbst-hosten": {
    src: "/marketing/screenshots/web-api-tokens.png",
    width: 1440,
    height: 960,
    title: {
      de: "API-Zugriff in der selbst gehosteten Instanz",
      en: "API access in the self-hosted instance",
    },
    alt: {
      de: "Open-Inventory-Ansicht zur Verwaltung von API-Token in einer lokalen Demo-Instanz",
      en: "Open Inventory API-token management screen in a local demo instance",
    },
  },
  "iphone-lidar-inventarisierung": {
    src: "/marketing/screenshots/ios-map.png",
    width: 1206,
    height: 2622,
    mobile: true,
    title: {
      de: "Karte in der nativen SwiftUI-App",
      en: "Map in the native SwiftUI app",
    },
    alt: {
      de: "Echte Aufnahme der nativen Open-Inventory-iOS-App mit Kartenansicht und Demo-Orten",
      en: "Actual capture of the native Open Inventory iOS app showing the map and demo locations",
    },
  },
};

export function ArticleProductCapture({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const capture = articleCaptures[slug];
  if (!capture) return null;

  const caption = capture.title[locale] + (locale === "de" ? " mit Beispieldaten" : " with demo data in German");
  return (
    <div className={capture.mobile ? "mx-auto max-w-[260px]" : undefined}>
      <ProductCapture locale={locale} src={capture.src} width={capture.width} height={capture.height}
        alt={capture.alt[locale]} caption={caption} eager />
    </div>
  );
}
