import { stockModules, type StockModule } from "./stock-modules";
import { stockFeature } from "./stock-module-content";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  Barcode,
  Bell,
  Box,
  Boxes,
  Braces,
  CalendarRange,
  Camera,
  CircleDollarSign,
  ClipboardCheck,
  Contact,
  Container,
  Database,
  FileSpreadsheet,
  Fingerprint,
  Github,
  Globe2,
  Heart,
  History,
  ImageIcon,
  KeyRound,
  Languages,
  Layers3,
  Link2,
  ListChecks,
  ListFilter,
  MapPinned,
  Network,
  PackageCheck,
  PackageOpen,
  Printer,
  QrCode,
  ScanLine,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Tags,
  TrendingUp,
  Truck,
  Users,
  WandSparkles,
  Wifi,
  WifiOff,
} from "lucide-react";

export type FeatureSlug =
  | "erfassen"
  | "strukturieren"
  | "bestand-ausleihe"
  | "labels-api"
  | "orte-raeume"
  | "betrieb-sicherheit"
  | "raumbuchung"
  | StockModule["slug"];

export const featureIOSCaptures: Partial<Record<FeatureSlug, string>> = {
  erfassen: "/marketing/screenshots/ios-inventory.png",
  strukturieren: "/marketing/screenshots/ios-item-detail.png",
  "bestand-ausleihe": "/marketing/screenshots/ios-stock-management.png",
  "labels-api": "/marketing/screenshots/ios-search.png",
  "orte-raeume": "/marketing/screenshots/ios-map.png",
  "betrieb-sicherheit": "/marketing/screenshots/ios-permissions.png",
};

export type FeatureItem = {
  id: string;
  icon: LucideIcon;
  title: string;
  copy: string;
};

export type FeatureGroup = {
  slug: FeatureSlug;
  menuTitle: string;
  eyebrow: string;
  title: string;
  intro: string;
  description: string;
  detailIntro: string;
  items: FeatureItem[];
  outcomes: string[];
  workflowTitle: string;
  workflowIntro: string;
  workflow: Array<{
    title: string;
    copy: string;
  }>;
  example: {
    eyebrow: string;
    title: string;
    copy: string;
    facts: Array<{
      label: string;
      value: string;
    }>;
  };
  screenshot: {
    width?: number;
    height?: number;
    src: string;
    alt: string;
    caption: string;
  };
  ios?: {
    title: string;
    copy: string;
    points: string[];
  };
  trustTitle: string;
  trustCopy: string;
  trustPoints: string[];
};

export const featureGroups: FeatureGroup[] = [
  {
    slug: "erfassen",
    menuTitle: "Schnell erfassen",
    eyebrow: "01 · Erfassen",
    title: "Inventar per Foto erfassen",
    intro: "Fotografiere einen Gegenstand und sein Typenschild. Wenn du die KI aktivierst, schlägt sie einen Titel, eine Beschreibung und Schlagwörter vor.",
    description: "Fotografiere ganze Serien, scanne Dokumente mit Texterkennung und prüfe auf Wunsch KI-Vorschläge zu Modell und Stückzahl.",
    detailIntro: "Die Einstellungen für die Serie gelten für alle Fotos. Mengen und Seriennummern ergänzt du pro Eintrag.",
    outcomes: [
      "Standort einmal für die ganze Serie festlegen",
      "Vorschläge prüfen und Bilder im Original behalten",
    ],
    workflowTitle: "Fotografieren, prüfen, speichern",
    workflowIntro:
      "Wähle den Standort einmal für die ganze Serie. Fotografiere die Gegenstände nacheinander und sieh dir anschließend die Vorschläge an.",
    workflow: [
      {
        title: "Serie vorbereiten",
        copy: "Lege Typ, Standort und optionale Verarbeitung einmal fest. Diese Vorgaben begleiten alle folgenden Aufnahmen.",
      },
      {
        title: "Fotografieren",
        copy: "Nimm ein Hauptfoto und bei Bedarf weitere Ansichten oder ein Typenschild auf. Die Kamera ist nach dem Absenden sofort wieder frei.",
      },
      {
        title: "Im Hintergrund verarbeiten",
        copy: "Die Bilder werden hochgeladen, während die KI Angaben und auf Wunsch ein freigestelltes Bild vorbereitet. Den Fortschritt kannst du verfolgen und fehlgeschlagene Schritte erneut starten.",
      },
      {
        title: "Gesammelt prüfen",
        copy: "Sieh dir die vorgeschlagenen Angaben und Bilder an. Ergänze Menge und Standort und korrigiere, was die KI falsch erkannt hat.",
      },
    ],
    example: {
      eyebrow: "Beispiel · Werkstattregal",
      title: "Zwölf Gegenstände, ein gemeinsamer Standort",
      copy: "Wähle „Werkzeug“ und „Regal B2“ für alle zwölf Einträge. Fotografiere jedes Werkzeug einzeln und ergänze bei den Elektrowerkzeugen die Seriennummer.",
      facts: [
        { label: "Gemeinsame Vorgabe", value: "Werkzeug · Regal B2" },
        { label: "Aufnahmen", value: "12 Objekte" },
        { label: "Entscheidung", value: "Vorschlag prüfen" },
      ],
    },
    screenshot: {
      src: "/marketing/screenshots/web-workshop-de.png",
      width: 1280,
      height: 870,
      alt: "Inventarkarten für Multimeter, Bohrschrauber und Kabelbinder in der Werkstatt Nord",
      caption: "Nach der Erfassung siehst du Foto, Lagerort und Verfügbarkeit direkt am Eintrag.",
    },
    ios: {
      title: "Fotografieren, auch wenn der Empfang abbricht",
      copy: "Die Apps für iPhone und Android behalten ausstehende Uploads in der Warteschlange. Sobald die Verbindung wieder steht, kannst du die Übertragung fortsetzen.",
      points: [
        "Weitere Ansichten und Typenschild aufnehmen",
        "Fotos aus der Mediathek ergänzen",
        "Vorhandene Einträge per Barcode öffnen",
      ],
    },
    trustTitle: "Welche Bilder verlassen den Server?",
    trustCopy: "Die Fotoerfassung funktioniert ohne KI. Bei aktivierter Bildanalyse gehen die benötigten Aufnahmen an den eingerichteten Dienst.",
    trustPoints: [
      "Fotos und Dokumente auch ohne KI erfassen",
      "Externe Dienste für Analyse und Bildbearbeitung selbst wählen",
      "Verbrauch und geschätzte KI-Kosten in den Einstellungen prüfen",
    ],
    items: [
      {
        id: "serie",
        icon: Camera,
        title: "Serienerfassung",
        copy: "Wähle Standort und Typ einmal für die ganze Serie. Während die ersten Bilder hochgeladen werden, kannst du schon das nächste Gerät fotografieren.",
      },
      {
        id: "mobil",
        icon: Smartphone,
        title: "iPhone und Android",
        copy: "Scanne den Barcode am Regal oder lege per Foto einen Eintrag an. Unterbrochene Uploads kannst du in beiden Apps fortsetzen.",
      },
      {
        id: "dokumente",
        icon: ImageIcon,
        title: "Dokumentenscanner mit OCR",
        copy: "Scanne eine mehrseitige Anleitung. Die Texterkennung läuft auf dem Gerät. Das durchsuchbare PDF kannst du neben Fotos und Videos am Eintrag speichern.",
      },
      {
        id: "vorschlaege",
        icon: Sparkles,
        title: "Vorschläge aus Fotos",
        copy: "Fotografiere das Gerät und sein Typenschild. Die optionale KI schlägt Titel, Beschreibung, Typ und Schlagwörter vor. Du prüfst die Angaben.",
      },
      {
        id: "freistellen",
        icon: WandSparkles,
        title: "Bilder freistellen",
        copy: "Erstelle ein Titelbild mit weißem oder transparentem Hintergrund. Das Originalfoto bleibt am Eintrag erhalten.",
      },
      {
        id: "recherche",
        icon: Search,
        title: "Produktrecherche und Fotoabgleich",
        copy: "Vergleiche ein Foto mit vorhandenen Einträgen. Fehlen Angaben zum Modell, kannst du die KI im Web recherchieren lassen und passende Ergebnisse übernehmen.",
      },
      {
        id: "fotozaehlung",
        icon: ScanLine,
        title: "Teile auf einem Foto zählen",
        copy: "Die Fotozählung markiert gleichartige Teile. Prüfe die Markierungen und korrigiere die Menge, bevor du den Zugang oder die Entnahme bestätigst.",
      },
      {
        id: "kistenschaetzung",
        icon: Boxes,
        title: "Kisteninhalt schätzen · experimentell",
        copy: "Schätze die Menge aus mehreren Fotos. Die Genauigkeit ist noch ungeprüft. Der optionale 3D-Modus braucht eine eigene GPU. Die Buchung bestätigst du separat.",
      },
      {
        id: "objektscan",
        icon: Box,
        title: "3D-Objektscan auf dem iPhone",
        copy: "Auf einem kompatiblen iPhone Pro mit LiDAR erstellst du mit Apple Object Capture ein 3D-Modell. Hänge die USDZ-Datei direkt an den Gegenstand an.",
      },
    ],
  },
  {
    slug: "strukturieren",
    menuTitle: "Inventar strukturieren",
    eyebrow: "02 · Strukturieren",
    title: "Eigene Felder, Varianten und Beziehungen",
    intro: "Halte fest, in welchem Koffer die Kamera liegt und welche Objektive dazu passen. Verknüpfe die Einträge, damit du vom Gerät direkt zum Zubehör kommst.",
    description: "Richte eigene Inventartypen ein, verwalte Varianten, verknüpfe Zubehör und speichere gefilterte Ansichten für dein Team.",
    detailIntro: "Für Messgeräte hinterlegst du den nächsten Kalibriertermin. Bei einem Koffer genügt vielleicht schon die Liste der enthaltenen Geräte.",
    outcomes: [
      "Kalibrierdaten und Zuständigkeiten am Gerät hinterlegen",
      "Geräte mit ihrem Koffer und Zubehör verknüpfen",
    ],
    workflowTitle: "Eigene Felder und Ablageorte einrichten",
    workflowIntro:
      "Ein Messgerät hat einen Kalibriertermin. Beim Transportkoffer interessiert dich vor allem, welche Geräte darin liegen.",
    workflow: [
      {
        title: "Inventartypen festlegen",
        copy: "Wähle einen vorhandenen Typ wie Werkzeug oder Möbel. Für andere Gegenstände kannst du einen eigenen Typ anlegen.",
      },
      {
        title: "Felder ergänzen",
        copy: "Füge nur die fachlich nötigen Text-, Zahlen-, Auswahl-, Datums- oder Referenzfelder hinzu.",
      },
      {
        title: "Zubehör verknüpfen",
        copy: "Lege fest, in welcher Kiste ein Gerät liegt und welches Zubehör dazugehört.",
      },
      {
        title: "Suchen und gemeinsam ändern",
        copy: "Nutze Filter und Sammelbearbeitung, um Tags oder gemeinsame Angaben konsistent auf mehrere Einträge anzuwenden.",
      },
    ],
    example: {
      eyebrow: "Beispiel · Gerätekatalog",
      title: "Wann muss das Multimeter zur Kalibrierung?",
      copy: "Hinterlege den nächsten Termin und die zuständige Person am Messgerät. Verknüpfe den Koffer und die Messleitungen, damit das Team die komplette Ausrüstung findet.",
      facts: [
        { label: "Typ", value: "Messgerät" },
        { label: "Eigene Felder", value: "Kalibrierung · Verantwortlich" },
        { label: "Beziehungen", value: "Zubehör · Lagerort" },
      ],
    },
    screenshot: {
      src: "/marketing/screenshots/web-drill-de.png",
      width: 1280, height: 850,
      alt: "Akkuschrauber mit Foto, Kennung, Artikelnummer und Lagerort",
      caption: "Werkstatt Nord · Der Akkuschrauber gehört in Regal A2 und ist gerade in Benutzung.",
    },
    ios: {
      title: "Welches Gerät liegt vor mir?",
      copy: "Vergleiche das Foto und die Seriennummer am Gerät mit dem Eintrag auf deinem Smartphone. Änderungen am Standort sieht dein Team auch im Browser.",
      points: [
        "Nach Name, Artikelnummer, Tag oder Ort suchen",
        "Fotos und Angaben direkt am Gerät ergänzen",
        "Standort auf der Karte prüfen",
      ],
    },
    trustTitle: "Eigene Daten weiterverwenden",
    trustCopy: "Typen und Felder kannst du per API abfragen. Prüfe vor einem Systemwechsel, welche Angaben das Zielsystem übernimmt.",
    trustPoints: [
      "Eigene Inventartypen mit festen API-Schlüsseln",
      "Vorschau vor dem Import von CSV- oder Excel-Dateien",
      "Einträge per API lesen und aktualisieren",
    ],
    items: [
      {
        id: "typen",
        icon: Tags,
        title: "Eigene Inventartypen",
        copy: "Wähle einen vorhandenen Typ wie Werkzeug, Möbel oder Fahrzeug. Lege für weitere Gruppen wie Messgeräte einen eigenen Typ an.",
      },
      {
        id: "felder",
        icon: ListChecks,
        title: "Eigene Felder",
        copy: "Ergänze die Seriennummer um ein Kalibrierdatum oder eine Auswahl für den Zustand. Ein Referenzfeld kann auf einen anderen Eintrag verweisen.",
      },
      {
        id: "suche",
        icon: Heart,
        title: "Suche, Filter und Favoriten",
        copy: "Suche nach Name, Artikelnummer oder Standort. Markiere häufig benötigte Einträge als Favoriten und ändere Felder oder Tags für mehrere Treffer auf einmal.",
      },
      {
        id: "ansichten",
        icon: ListFilter,
        title: "Gespeicherte Ansichten",
        copy: "Speichere Filter, Spalten und Sortierung für dich oder die Organisation. Deine persönliche Startansicht hat Vorrang vor der gemeinsamen.",
      },
      {
        id: "zubehoer",
        icon: Link2,
        title: "Inhalt und Zubehör",
        copy: "Verknüpfe die Kamera mit ihrem Koffer und den passenden Objektiven. Vom Eintrag aus gelangst du direkt zum Zubehör.",
      },
      {
        id: "varianten",
        icon: Layers3,
        title: "Varianten und Optionen",
        copy: "Lege etwa Farbe und Größe als Optionen an oder verbinde vorhandene Artikel zu einer Variantenfamilie. Jede Variante hat eine eigene SKU, einen Barcode und einen eigenen Bestand.",
      },
      {
        id: "beziehungen",
        icon: Network,
        title: "Beziehungen und Kosten",
        copy: "Im Diagramm siehst du, in welchen Baugruppen ein Bauteil steckt. Blende die Kosten ein, um den Anteil einzelner Komponenten zu vergleichen.",
      },
      {
        id: "kontakte",
        icon: Contact,
        title: "Kontakte und Kommentare",
        copy: "Verknüpfe Geräte mit Kontakten und hinterlasse Kommentare am Gerät oder beim Kontakt. Eine Firma kann zugleich Kunde und Lieferant sein.",
      },
      {
        id: "sprachen",
        icon: Languages,
        title: "Mehrsprachige Einträge",
        copy: "Pflege Titel und Beschreibungen in mehreren Sprachen. Du kannst Texte selbst übersetzen oder die Vorschläge der optionalen KI bearbeiten.",
      },
    ],
  },
  {
    slug: "bestand-ausleihe",
    menuTitle: "Bestand & Ausleihe",
    eyebrow: "03 · Bestand und Ausleihe",
    title: "Bestände, Ausleihen und Bestellungen",
    intro:
      "Buche Lieferungen, Verbrauch und Ausleihen. Im Verlauf steht, wann sich der Bestand geändert hat und was ausgegeben oder zurückgenommen wurde.",
    description: "Verfolge Verbrauch und Lieferungen, dokumentiere Ausleihen mit Fotos und plane Nachbestellungen und Baugruppen.",
    detailIntro: "Im Verlauf siehst du jede Lieferung und jede Entnahme mit Datum und Menge. Für ein Gerät mit Seriennummer kannst du außerdem prüfen, wer es ausgeliehen hat.",
    outcomes: [
      "Verbrauch pro Lagerort und Charge prüfen",
      "Ausgabe und Rücknahme mit Fotos dokumentieren",
    ],
    workflowTitle: "Eine Lieferung einbuchen und Teile entnehmen",
    workflowIntro: "Eine Lieferung mit 200 Schrauben kommt an. Für die Montage entnimmt die Werkstatt 74 Stück.",
    workflow: [
      {
        title: "Artikel anlegen",
        copy: "Lege die Schrauben als Mengenbestand an und wähle die Einheit Stück.",
      },
      {
        title: "Lieferung einbuchen",
        copy: "Zähle die gelieferten Schrauben und buche sie als Zugang in das passende Lagerfach.",
      },
      {
        title: "Entnahme buchen",
        copy: "Buche 74 Schrauben als Abgang. Im Lagerfach bleiben 126 Stück. Im Verlauf stehen Datum, Menge und Lagerort.",
      },
      {
        title: "Nachbestellung planen",
        copy: "Hinterlege Mindestbestand und Lieferzeit. Sieh anhand des bisherigen Verbrauchs nach, wann Nachschub nötig wird.",
      },
    ],
    example: {
      eyebrow: "Beispiel · Makerspace",
      title: "Schrauben zählen, Oszilloskope einzeln verfolgen",
      copy: "M4-Schrauben werden je Regal als Menge geführt. Jedes Messgerät hat dagegen einen eigenen Code, Status und Standort und kann einer Person zugewiesen werden.",
      facts: [
        { label: "Mengenbestand", value: "126 Schrauben" },
        { label: "Serialisiert", value: "4 Messgeräte" },
        { label: "Aktueller Vorgang", value: "1 Gerät ausgegeben" },
      ],
    },
    screenshot: {
      src: "/marketing/screenshots/web-forecast-de.png",
      width: 1280, height: 850,
      alt: "Bestandsverlauf und Prognose für Schrauben und Kabelbinder über 90 Tage",
      caption: "Noch 126 Schrauben und 34 Kabelbinder. Die gestrichelten Linien zeigen den erwarteten Verbrauch, der Sprung nach oben eine geplante Lieferung.",
    },
    ios: {
      title: "Bestand direkt am Regal buchen",
      copy: "Scanne das Etikett mit deinem iPhone oder Android-Gerät. Sobald du die Buchung bestätigst, erscheint sie auch im Verlauf der Web-App.",
      points: [
        "Gefundenen Artikel prüfen",
        "Zugang oder Entnahme wählen",
        "Menge und Lagerort vor der Buchung kontrollieren",
      ],
    },
    trustTitle: "Bestandsänderungen prüfen",
    trustCopy: "Öffne den Verlauf am Artikel und vergleiche die gebuchten Mengen mit den tatsächlich vorhandenen Teilen.",
    trustPoints: [
      "Korrekturen bleiben im Verlauf sichtbar.",
      "Bei Teilrückgaben erhält jede Buchung ihr eigenes Übergabeprotokoll im Web.",
      "Die Organisation entscheidet, ob ein negativer Bestand erlaubt ist.",
    ],
    items: [
      {
        id: "einzelgeraete",
        icon: PackageOpen,
        title: "Mengen oder Einzelgeräte",
        copy: "Führe Schrauben als Stückzahl. Bei Messgeräten erfasst du jedes Exemplar mit Seriennummer, Zustand und Standort.",
      },
      {
        id: "lagerort",
        icon: MapPinned,
        title: "Bestand je Lagerort",
        copy: "Im Regal liegen 50 Stück, im Servicewagen 10. Bei einer Umlagerung buchst du die Menge vom bisherigen an den neuen Ort.",
      },
      {
        id: "verlauf",
        icon: History,
        title: "Bewegungshistorie",
        copy: "Sieh nach, wann Material einging, entnommen oder umgelagert wurde. Auch Korrekturen bleiben sichtbar. Die Organisation legt fest, ob sie negative Bestände zulässt.",
      },
      {
        id: "reservierungen",
        icon: CalendarRange,
        title: "Anfragen und Reservierungen",
        copy: "Prüfe interne Anfragen und die geplante Belegung im Kalender. Genehmige oder lehne eine Anfrage ab und reserviere benötigte Geräte bis zur Ausgabe.",
      },
      {
        id: "ausleihe",
        icon: Users,
        title: "Ausleihen und Teilrückgaben",
        copy: "Gib Kamera, Stativ und Mikrofon gemeinsam an einen Kontakt aus. Kommt das Stativ zuerst zurück, siehst du weiterhin, welche Geräte noch ausstehen und wann sie fällig sind.",
      },
      {
        id: "uebergabe",
        icon: ClipboardCheck,
        title: "Übergabeprotokoll als PDF",
        copy: "Halte bei der Ausgabe im Browser Zustand, Zubehör und bis zu vier Fotos fest. Vergleiche bei der Rückgabe das Protokoll und lade beide Berichte als PDF herunter.",
      },
      {
        id: "prognose",
        icon: TrendingUp,
        title: "Bestandsprognose und Einkauf",
        copy: "Mindestbestand, Verbrauch, Lieferzeit und offene Bestellungen helfen beim Planen. Prüfe die vorgeschlagene Menge und entscheide, wann du nachbestellst.",
      },
      {
        id: "bestellungen",
        icon: PackageCheck,
        title: "Bestellungen und Teillieferungen",
        copy: "Erfasse Lieferant, Preise und Mengen. Treffen zunächst 60 von 100 Teilen ein, buche den Wareneingang für 60. Die übrigen 40 bleiben offen.",
      },
      {
        id: "versand",
        icon: Truck,
        title: "Verkauf und Versand",
        copy: "Ordne verkaufte Artikel einem Kunden zu. Verteile die ausgegebenen Positionen auf Pakete und erfasse je Paket Versanddienst, Sendungsnummer und Versanddatum.",
      },
      {
        id: "kosten",
        icon: CircleDollarSign,
        title: "Kosten und Verpackungseinheiten",
        copy: "Kaufe Kabel in Rollen ein und buche den Verbrauch in Metern. Hinterlege die Umrechnung und die Preise, um Materialkosten nachzuvollziehen.",
      },
      {
        id: "stuecklisten",
        icon: Layers3,
        title: "Stücklisten und Baugruppen",
        copy: "Prüfe vor der Montage den Teilebedarf und die Kosten je Variante. Fehlende Preise bleiben als unbekannt markiert. Bei der Fertigung werden die Komponenten gemeinsam abgebucht.",
      },
      {
        id: "geraetecodes",
        icon: Barcode,
        title: "Gerätekennungen und Etiketten",
        copy: "Ändere die Kennung eines einzelnen Geräts und drucke sein Etikett neu. Ein bereits gedruckter QR-Link führt weiterhin zu diesem Exemplar.",
      },
    ],
  },
  {
    slug: "labels-api",
    menuTitle: "Etiketten, Drucken & API",
    eyebrow: "04 · Etiketten und Schnittstellen",
    title: "Etiketten, Import und Schnittstellen",
    intro: "Ein QR-Code am Koffer führt zur Ausrüstung. Bestimme, was auf dem Etikett steht und welche Schritte der Scan vorbereitet.",
    description: "Gestalte QR-Etiketten, richte gemeinsame Drucker ein oder verbinde dein Inventar mit WooCommerce und eigenen Systemen über die REST-API.",
    detailIntro:
      "Wähle Artikel oder einzelne Geräte, passe die Vorlage an und bereite eine Druckserie vor. Ein Scan führt später zum passenden Eintrag. CSV und API verbinden dein Inventar mit anderen Systemen.",
    outcomes: [
      "Einzelgeräte mit dauerhaften QR-Links kennzeichnen",
      "Drucklisten speichern und Drucker im Team nutzen",
    ],
    workflowTitle: "Vom Artikel zum gedruckten Etikett",
    workflowIntro:
      "Einzelne Etiketten sofort drucken oder mehrere Artikel und Vorlagen zu einer Serie sammeln.",
    workflow: [
      {
        title: "Artikel oder Gerät wählen",
        copy: "Wähle einen Artikel oder eine serialisierte Einheit. Ihr QR-Link bleibt auch nach einer Änderung der Gerätekennung gültig.",
      },
      {
        title: "Etikett gestalten",
        copy: "Kombiniere QR-Code, Barcode, Bilder und Text. Passe Titel, Untertitel und Kopien für den Druck an und prüfe die Vorschau.",
      },
      {
        title: "Druckziel wählen",
        copy: "Drucke über den Browser oder QZ Tray. Für einen gemeinsamen Drucker wählst du den eingerichteten Print Agent oder OpenGate.",
      },
      {
        title: "Scannen und weiterarbeiten",
        copy: "Öffne den Eintrag per Scan, prüfe den Vorgang und bestätige die gewünschte Bestandsaktion.",
      },
    ],
    example: {
      eyebrow: "Beispiel · Werkzeugausgabe",
      title: "Welcher Koffer wird ausgegeben?",
      copy: "Scanne das Etikett auf dem Werkzeugkoffer. Prüfe, ob die Kennung WERK-0042 mit dem Auftrag übereinstimmt, und bestätige erst dann die Ausgabe.",
      facts: [
        { label: "Einstieg", value: "Kurzer QR-Link" },
        { label: "Kennung", value: "WERK-0042" },
        { label: "Aktion", value: "Ausgabe bestätigen" },
      ],
    },
    screenshot: {
      src: "/marketing/screenshots/web-print-de.png",
      width: 1280, height: 858,
      alt: "Druckvorschau mit QR-Code, Barcode und Lagerort des Akku-Bohrschraubers",
      caption: "Auf 62 × 35 mm passen der Name, beide Codes und der Lagerort Regal A2.",
    },
    ios: {
      title: "Was öffnet der Scan?",
      copy: "Die iPhone-App erkennt QR-Codes, EAN-8 und EAN-13, UPC-E, Code 128, Data Matrix, PDF417 und Aztec. Auch in der Android-App kannst du QR-Codes und Barcodes scannen.",
      points: [
        "Eintrag per Inventarlink, SKU oder Seriennummer finden",
        "Artikel vor der Buchung prüfen",
        "Gespeicherte Aktionsabläufe ausführen",
      ],
    },
    trustTitle: "Zugriff auf die REST-API",
    trustCopy: "Lege für jede Integration fest, welche Daten sie lesen und ändern darf. Du kannst einen Token mit einem Ablaufdatum versehen oder jederzeit widerrufen.",
    trustPoints: [
      "Endpunkte in der interaktiven OpenAPI-Referenz prüfen",
      "Berechtigungen und Ablaufdatum pro API-Token festlegen",
      "Zustellung von Webhooks testen und Fehler nachsehen",
    ],
    items: [
      {
        id: "etiketten",
        icon: Barcode,
        title: "Etiketten gestalten",
        copy: "Kombiniere Text, Artikelbild, QR-Code oder Barcode. Prüfe das Ergebnis in der Vorschau und speichere die Vorlage für die nächste Serie.",
      },
      {
        id: "drucklisten",
        icon: ListChecks,
        title: "Gespeicherte Drucklisten",
        copy: "Stelle Artikel, Einzelgeräte, Vorlagen und Kopien zusammen. Deine persönliche Druckliste bleibt je Organisation gespeichert.",
      },
      {
        id: "drucken",
        icon: Printer,
        title: "Lokal oder gemeinsam drucken",
        copy: "Nutze den Browser oder QZ Tray für den Brother PT-P710BT per USB. Der Print Agent gibt Drucker unter Windows, macOS und Linux für das Team frei.",
      },
      {
        id: "opengate",
        icon: Wifi,
        title: "OpenGate am Etikettendrucker",
        copy: "Verbinde den Brother PT-P710BT per USB mit OpenGate und kopple das Gerät per Einmalcode. OpenGate holt die Druckaufträge über WLAN ab. Ein Drucker-PC entfällt.",
      },
      {
        id: "scan-aktionen",
        icon: QrCode,
        title: "Scan-Aktionen verknüpfen",
        copy: "Scanne etwa den QR-Code einer Platine, wähle die Rahmenfarbe und prüfe die benötigten Teile. Erst nach deiner Bestätigung bucht der Aktionsablauf die Montage.",
      },
      {
        id: "freigaben",
        icon: Globe2,
        title: "Öffentliche Freigaben",
        copy: "Teile einen einzelnen Eintrag oder eine gefilterte Liste per Link. Du kannst die Freigabe jederzeit widerrufen.",
      },
      {
        id: "bestandstool",
        icon: ScanLine,
        title: "Bestandstool für das Lager",
        copy: "Richte ein passwortgeschütztes Bestandstool auf dem Tablet ein. Das Team wählt freigegebene Artikel per Touch oder Scan und bucht Zugänge und Entnahmen.",
      },
      {
        id: "import-export",
        icon: FileSpreadsheet,
        title: "CSV, Excel und PDF",
        copy: "Importiere eine CSV-Datei oder das erste Blatt einer Excel-Datei (.xlsx). Die Vorschau zeigt Fehler pro Zeile. Exportiere dein Inventar als CSV, Excel oder PDF.",
      },
      {
        id: "umzug",
        icon: ArrowLeftRight,
        title: "Umzug von Homebox oder Snipe-IT",
        copy: "Wähle das Quellsystem und prüfe die Spaltenzuordnung vor dem Import. Für den Wechsel in die andere Richtung gibt es passende CSV-Exporte. Der Austausch erfolgt per Datei.",
      },
      {
        id: "dubletten",
        icon: Fingerprint,
        title: "Dubletten zusammenführen",
        copy: "Vergleiche mögliche Duplikate anhand von Name und Artikelnummer. Entscheide vor dem Zusammenführen, welchen Eintrag du behältst.",
      },
      {
        id: "api",
        icon: Braces,
        title: "REST-API und Webhooks",
        copy: "Lies und ändere Einträge mit einem widerrufbaren API-Token und passenden Rechten. Signierte Webhooks melden deinem System zum Beispiel jede Bestandsbewegung.",
      },
      {
        id: "woocommerce",
        icon: Store,
        title: "WooCommerce",
        copy: "Prüfe Shopdaten zuerst in der Vorschau. Beim aktivierten Bestellimport ordnet die SKU den Verbrauch zu. Stornos und Erstattungen werden gegengebucht. Den Shopbestand geeigneter einfacher Produkte aktualisierst du nach einem Vergleich von Hand.",
      },
      {
        id: "mcp",
        icon: Braces,
        title: "KI-Assistenten über MCP",
        copy: "Frage deinen Assistenten, welche Bohrschrauber verfügbar sind. Die optionale MCP-Schnittstelle begrenzt den Zugriff auf die gewählte Organisation und die erlaubten Aktionen. Änderungen erfordern eine Bestätigung.",
      },
    ],
  },
  {
    slug: "orte-raeume",
    menuTitle: "Orte, Karten & Räume",
    eyebrow: "05 · Orte und Räume",
    title: "Lagerorte, Karten und 3D-Räume",
    intro: "Ein Lagerort kann einfach „Schrank 3, Fach B“ heißen. Auf größeren Geländen zeigen dir Karten und Raumpläne den Weg dorthin.",
    description: "Markiere Lagerbereiche auf der Karte, ordne Geräte einem Raum zu und bearbeite gescannte Räume in 3D.",
    detailIntro: "Nutze einen Namen für den Lagerplatz, zeichne eine Fläche auf der Karte oder füge einen Raumscan hinzu.",
    outcomes: [
      "Vom Gebäude bis zum richtigen Schrank navigieren",
      "Inventar in einem gescannten Raum suchen",
    ],
    workflowTitle: "Den Aufbewahrungsort festhalten",
    workflowIntro: "Beginne mit einem Namen für den Lagerplatz. Für ein größeres Gelände kannst du Gebäude und Räume ergänzen.",
    workflow: [
      {
        title: "Standort anlegen",
        copy: "Nutze einen Inventareintrag als Raum, Schrank, Fahrzeug oder andere strukturierte Ablage.",
      },
      {
        title: "Bereich markieren",
        copy: "Zeichne den Umriss des Gebäudes auf der Karte. Setze einen Punkt für den Standort des Messgeräts.",
      },
      {
        title: "Zuordnung prüfen",
        copy: "Liegt der Punkt innerhalb der Fläche, kann die App das Gerät dem Gebäude zuordnen. Eine manuelle Zuordnung hat Vorrang.",
      },
      {
        title: "Raum optional erfassen",
        copy: "Vermesse mit einem LiDAR-fähigen iPhone Räume und Etagen und navigiere die Struktur anschließend im Web-Viewer.",
      },
    ],
    example: {
      eyebrow: "Beispiel · Standortkette",
      title: "Gelände, Gebäude, Raum, Schrank",
      copy: "Die Karte führt zum Gebäude Nord. Im Eintrag des Messgeräts findest du das Elektroniklabor und den genauen Lagerplatz in Schrank 3, Fach B.",
      facts: [
        { label: "Karte", value: "Gebäude Nord" },
        { label: "Raum", value: "Elektroniklabor" },
        { label: "Fundplatz", value: "Schrank 3 · Fach B" },
      ],
    },
    screenshot: {
      src: "/marketing/screenshots/web-room-de.png",
      width: 1590, height: 922,
      alt: "3D-Raum mit ausgewählter Lötstation am Fenster und einer zweiten Markierung für das Multimeter",
      caption: "Werkbank E1 · Ein Klick auf die Lötstation in der Liste markiert ihren Platz am Fenster.",
    },
    ios: {
      title: "Räume mit dem iPhone vermessen",
      copy: "Mit Apple RoomPlan und einem kompatiblen iPhone mit LiDAR erfasst du Räume und ganze Etagen. Die Karte und die Suche nach Lagerorten funktionieren auch ohne Raumscan.",
      points: [
        "Raum mit der Kamera abgehen",
        "Geräte im Raum platzieren",
        "Gespeicherte Räume im Browser durchsuchen",
      ],
    },
    trustTitle: "Geräte für die Raumerfassung",
    trustCopy: "Für Raumscans mit Apple RoomPlan brauchst du ein kompatibles iPhone mit LiDAR. Vorhandene Scans kannst du im Browser und auf Android ansehen.",
    trustPoints: [
      "Standortnamen und Karten ohne LiDAR nutzen",
      "Manuelle Zuordnungen haben Vorrang vor den Vorschlägen der Karte.",
      "Externe Karten- oder 3D-Dienste bei Bedarf einrichten",
    ],
    items: [
      {
        id: "karte",
        icon: MapPinned,
        title: "Karten und Lagerbereiche",
        copy: "Setze einen Punkt für den Eingang und markiere den Lagerbereich als Fläche. Wechsle zur Satellitenansicht, um die Grenzen am Gebäude auszurichten.",
      },
      {
        id: "zuordnung",
        icon: Layers3,
        title: "Automatische Zuordnung",
        copy: "Liegt der Kartenpunkt eines Geräts innerhalb einer markierten Fläche, kann die App es diesem Bereich zuordnen. Manuelle Zuordnungen haben Vorrang.",
      },
      {
        id: "lidar",
        icon: Smartphone,
        title: "Raumscan mit LiDAR",
        copy: "Vermesse Räume und Etagen mit Apple RoomPlan auf einem kompatiblen iPhone. Bereits erfasste Räume kannst du auch auf Android öffnen.",
      },
      {
        id: "finden",
        icon: Search,
        title: "Inventar im 3D-Raum finden",
        copy: "Öffne einen gescannten Raum im Browser und suche nach einem platzierten Gerät. Wechsle die Perspektive, um seine Position im Raum zu sehen.",
      },
      {
        id: "bearbeiten",
        icon: Box,
        title: "3D-Räume bearbeiten",
        copy: "Passe Maße und Materialien von Wänden an. Türen und Fenster bewegen sich mit der Wand. Für Möbel kannst du Modell und Farbe wählen.",
      },
      {
        id: "raumfotos",
        icon: WandSparkles,
        title: "Geräte auf Raumfotos erkennen",
        copy: "Wähle Fotos für die optionale Analyse aus. Prüfe die erkannten Gegenstände und ihre geschätzten Positionen, bevor du sie in den Raum übernimmst.",
      },
    ],
  },
  {
    slug: "betrieb-sicherheit",
    menuTitle: "Betrieb & Sicherheit",
    eyebrow: "06 · Betrieb und Sicherheit",
    title: "Server, Team und Zugriffsrechte",
    intro: "Betreibe Open Inventory auf deinem Server. Lege für jede Organisation fest, wer Bestände buchen, Preise sehen und Zugänge verwalten darf.",
    description: "Richte den Server mit Docker Compose ein, verwalte Rollen und Single Sign-on, wähle Benachrichtigungen und begrenze KI-Kosten.",
    detailIntro: "Die Datenbank und die hochgeladenen Dateien brauchen dauerhaften Speicher. Plane Backups und Updates ein und teste, ob du deine Daten wiederherstellen kannst.",
    outcomes: [
      "Mehrere Organisationen auf einem Server betreiben",
      "Zugriff auf Preise und Standorte getrennt vergeben",
    ],
    workflowTitle: "Server, Zugang und Backups einrichten",
    workflowIntro: "Wenn die Anwendung läuft, richte Konten ein und prüfe, ob sich Datenbank und Dateien gemeinsam wiederherstellen lassen.",
    workflow: [
      {
        title: "Instanz starten",
        copy: "Starte die Anwendung mit Docker Compose. Die Installationsanleitung beschreibt Datenbank, Speicher und die Prüfung, ob der Dienst läuft.",
      },
      {
        title: "Zugriff begrenzen",
        copy: "Lege Konten, Rollen und Regeln fest und entscheide bewusst, ob die Instanz intern oder öffentlich erreichbar sein soll.",
      },
      {
        title: "Daten sichern",
        copy: "Sichere PostgreSQL und den gewählten Dateispeicher gemeinsam und teste die Wiederherstellung regelmäßig.",
      },
      {
        title: "Updates pflegen",
        copy: "Lies vor einem Update die Änderungen und sichere deine Daten. Aktualisiere die Installation nach Anleitung und prüfe anschließend, ob sie erreichbar ist.",
      },
    ],
    example: {
      eyebrow: "Beispiel · Eigene Instanz",
      title: "Was auf deinem Server gespeichert wird",
      copy: "Web-App und API laufen im Container. PostgreSQL speichert die Einträge, ein separates Volume die Uploads. Externe Dienste für Anmeldung, KI und Dateispeicher richtest du bei Bedarf ein.",
      facts: [
        { label: "Anwendung", value: "Web · API · Jobs" },
        { label: "Daten", value: "PostgreSQL · Uploads" },
        { label: "Optional", value: "Auth · KI · Storage" },
      ],
    },
    screenshot: {
      src: "/marketing/screenshots/web-settings-access.png",
      alt: "Echte Open-Inventory-Zugriffsverwaltung mit Rollen und Mitgliedern einer Demo-Organisation",
      caption: "Rollen und Mitglieder im Arbeitsbereich · Beispieldaten",
    },
    ios: {
      title: "Die Apps mit deinem Server verbinden",
      copy: "Gib die HTTPS-Adresse deiner Installation auf dem iPhone oder Android-Gerät ein. Melde dich mit deinem Konto an und wähle deine Organisation.",
      points: [
        "Lokale Anmeldung oder eingerichtetes Single Sign-on nutzen",
        "Zwischen Organisationen wechseln",
        "Eigene Zugriffsrechte in der App nachsehen",
      ],
    },
    trustTitle: "Wartung der eigenen Installation",
    trustCopy: "Für Updates und Backups ist dein Team verantwortlich. Die Installationsanleitung beschreibt die benötigten Dienste und Speicherorte.",
    trustPoints: [
      "Quellcode für Web, API, iPhone und Android unter MIT-Lizenz",
      "Dauerhafter Speicher für Datenbank und Uploads",
      "Updates und Wiederherstellung im eigenen Betrieb testen",
    ],
    items: [
      {
        id: "organisationen",
        icon: Users,
        title: "Mehrere Organisationen",
        copy: "Betreibe mehrere Arbeitsbereiche auf einem Server. Jede Organisation verwaltet ihre eigenen Bestände, Mitglieder und Rechte.",
      },
      {
        id: "rechte",
        icon: ShieldCheck,
        title: "Rollen und Zugriffsrechte",
        copy: "Lege fest, wer welche Einträge lesen oder ändern darf. Vergib die Leserechte für Preise und Standorte getrennt und ergänze Regeln für bestimmte Artikelgruppen.",
      },
      {
        id: "sso",
        icon: KeyRound,
        title: "Anmeldung und Single Sign-on",
        copy: "Nutze lokale Konten oder binde Auth0, Supabase oder einen OpenID-Connect-Anbieter an. Die Apps für iPhone und Android unterstützen die Anmeldung per SSO im Browser.",
      },
      {
        id: "benachrichtigungen",
        icon: Bell,
        title: "Benachrichtigungen",
        copy: "Wähle Hinweise zu knappem Bestand, Ablaufdaten, Wartung und Rückgaben. Ergänze das Postfach um E-Mail, Web Push, Slack, Microsoft Teams oder Webhooks.",
      },
      {
        id: "offline",
        icon: WifiOff,
        title: "Offline-Zugriff",
        copy: "Speichere zuletzt besuchte Ansichten zum Lesen auf einem vertrauten Gerät. Wenn du dich abmeldest oder die Funktion ausschaltest, löscht die App die lokalen Kopien.",
      },
      {
        id: "ki",
        icon: CircleDollarSign,
        title: "KI-Vorlagen und Monatslimit",
        copy: "Hinterlege eigene Anweisungen für die Fotoanalyse. Prüfe die geschätzten Kosten je Aktion und Anbieter und setze der Organisation ein monatliches Limit.",
      },
      {
        id: "docker",
        icon: Container,
        title: "Docker Compose und PostgreSQL",
        copy: "Starte Web-App und Datenbank mit Docker Compose. Speichere die Daten in dauerhaften Volumes, damit sie beim Austausch der Container erhalten bleiben.",
      },
      {
        id: "backups",
        icon: Database,
        title: "Dateispeicher und Backups",
        copy: "Speichere Uploads lokal oder binde Openinary an. Sichere Datenbank und Dateien gemeinsam und prüfe, ob sich beides wiederherstellen lässt.",
      },
      {
        id: "lizenz",
        icon: Github,
        title: "Open Source unter MIT-Lizenz",
        copy: "Die Quellen von Web-App, API, iPhone- und Android-App liegen zusammen auf GitHub. Du kannst den Code prüfen, anpassen und weitergeben.",
      },
    ],
  },
  {
    slug: "raumbuchung",
    menuTitle: "Raumbuchung",
    eyebrow: "07 · Raumbuchung",
    title: "Räume und Arbeitsplätze buchen",
    intro: "Finde einen freien Raum mit der passenden Ausstattung. Reserviere ihn für jetzt, später oder als Serie. Ein E-Paper-Display von Paperless Paper zeigt an der Tür, wann der Raum wieder frei ist.",
    description: "Raumbuchung mit Raumfinder, Grundriss, Serienterminen, Check-in, Google- und Microsoft-Kalendern, Auswertungen und Türschildern von Paperless Paper.",
    detailIntro: "Im Buchungsbereich siehst du den Tagesplan jeder Ressource. Auch auf der Karte und am Raumschild kannst du eine Buchung beginnen.",
    outcomes: [
      "Nach Zeitraum, Personenzahl und Ausstattung suchen und direkt aus dem Grundriss buchen",
      "Freie Zeiten auf Paperless Paper anzeigen und per QR-Code am Handy buchen",
    ],
    screenshot: {
      src: "/marketing/paperlesspaper/room-overview.png",
      width: 800, height: 480,
      alt: "Paperless Paper zeigt Studio 01 als belegt und Meetingraum 02 als frei an. Daneben steht der gemeinsame Buchungs-QR-Code.",
      caption: "Raumübersicht von Paperless Paper mit Beispieldaten. Der Zeitstempel unten rechts zeigt den letzten Datenabruf.",
    },
    items: [
      {
        id: "raumfinder",
        icon: Search,
        title: "Raumfinder",
        copy: "Filtere Räume, Schreibtische, Stellplätze oder Geräte nach Zeit, Kapazität, Ausstattung, Gebäude und Etage. Der Raumfinder zeigt auch gesperrte und ungeklärte Zeiträume.",
      },
      {
        id: "grundriss",
        icon: MapPinned,
        title: "Buchung im Grundriss",
        copy: "Öffne den Tagesplan direkt auf der Karte. Buche sofort für 15, 30 oder 60 Minuten oder wähle Beginn und Ende eines späteren Termins.",
      },
      {
        id: "serien",
        icon: CalendarRange,
        title: "Serientermine",
        copy: "Plane bis zu 52 tägliche, wöchentliche oder monatliche Termine, etwa jeden zweiten Dienstag im Monat. Vor der Buchung prüft die App die ganze Serie auf Überschneidungen.",
      },
      {
        id: "aenderungen",
        icon: History,
        title: "Termin oder Raum ändern",
        copy: "Ändere einen Termin oder alle folgenden Treffen der Serie. Beim Wechsel zwischen Kalendern bleiben beide Räume bis zum Abschluss reserviert. Du kannst einen laufenden Wechsel abbrechen.",
      },
      {
        id: "einladungen",
        icon: Users,
        title: "Einladungen und Zusagen",
        copy: "Lade Gäste per E-Mail ein und plane Erinnerungen. Bei lokalen Terminen antworten Gäste per Link ohne Konto. Google und Microsoft liefern Antworten über den Kalender.",
      },
      {
        id: "check-in",
        icon: ClipboardCheck,
        title: "Check-in und Freigabe",
        copy: "Checke ein, verlängere um 15 Minuten oder beende das Treffen früher. Eine Frist für den Check-in kann ungenutzte Räume automatisch wieder freigeben.",
      },
      {
        id: "regeln",
        icon: ShieldCheck,
        title: "Buchungsregeln",
        copy: "Lege Vorlauf, Höchstdauer, Gastzugang und Check-in-Frist fest. Für einzelne Gebäude und Räume kannst du die Regeln der Organisation anpassen.",
      },
      {
        id: "kalender",
        icon: Link2,
        title: "Google, Microsoft und iCalendar",
        copy: "Verknüpfe Räume mit Google Kalender oder Microsoft 365. Beschreibbare Kalender gleichen Änderungen ab. HTTPS-iCalendar-Feeds zeigen die Belegung schreibgeschützt an.",
      },
      {
        id: "gaeste",
        icon: QrCode,
        title: "Gastbuchung per QR-Code",
        copy: "Gib Gastbuchungen für Organisation, Anzeige und Raum frei. Gäste buchen per QR-Code ohne Konto und können im selben Browser einchecken, verlängern oder stornieren.",
      },
      {
        id: "schilder",
        icon: Layers3,
        title: "Türschild und Raumübersicht",
        copy: "Zeige einen Raum oder bis zu 20 Räume im Browser oder auf Paperless Paper. Wähle, ob QR-Code, Agenda, Termintitel und Namen zu sehen sind.",
      },
      {
        id: "auswertung",
        icon: FileSpreadsheet,
        title: "Raumnutzung auswerten",
        copy: "Vergleiche Auslastung, Check-ins, verpasste Termine und Absagen pro Raum. Die Auslastung bezieht sich auf alle Stunden im gewählten Zeitraum. Exportiere die Ergebnisse als CSV.",
      },
      {
        id: "buchungs-api",
        icon: Braces,
        title: "Buchungs-API und Zustellstatus",
        copy: "Rufe Belegungen, Buchungen und Berichte per API ab. Prüfe fehlgeschlagene Kalender-, E-Mail- und Display-Aufträge in den Einstellungen und starte sie einzeln neu.",
      },
    ],
    workflowTitle: "Ein Raumschild mit Paperless Paper einrichten",
    workflowIntro: "Ein Schild an der Tür zeigt den nächsten Termin. Eine gemeinsame Anzeige am Empfang hilft Gästen, einen freien Raum zu finden.",
    workflow: [
      { title: "Ressourcen freigeben", copy: "Aktiviere vorhandene Inventareinträge für die Buchung und ergänze Kapazität und Ausstattung." },
      { title: "Anzeige zusammenstellen", copy: "Wähle in den Buchungseinstellungen Räume, Layout und sichtbare Termindetails. Aktiviere bei Bedarf Gastbuchungen." },
      { title: "Display verbinden", copy: "Trage in der Open-Inventory-Integration von Paperless Paper die Instanzadresse und einen API-Schlüssel mit Buchungs-Leserechten ein. Wähle die konfigurierte Anzeige und weise sie dem Rahmen zu." },
      { title: "Aktualisierung einstellen", copy: "Optional koppelst du die Anzeige per Einmalcode für Content Push. Änderungen stoßen dann ein neues Bild an. Ein schlafender Rahmen holt es bei seinem nächsten Abruf ab. In den Einstellungen siehst du den Zustellstatus je Rahmen." },
    ],
    example: {
      eyebrow: "Beispiel · Besprechungsraum",
      title: "Jeden zweiten Dienstag im Monat ins Studio",
      copy: "Das Designteam braucht sechs Plätze und einen Bildschirm. Es legt den Termin als monatliche Serie an. Für einen Workshop mit mehr Gästen verschiebt es nur das betreffende Treffen in einen größeren Raum.",
      facts: [{ label: "Suche", value: "6 Plätze · Bildschirm" }, { label: "Wiederholung", value: "Zweiter Dienstag" }, { label: "Raumwechsel", value: "Einzelner Termin" }],
    },
    trustTitle: "Buchung und Betrieb einrichten",
    trustCopy: "Der Buchungsbereich deiner Instanz verwaltet Regeln, Kalender und öffentliche Anzeigen.",
    trustPoints: [
      "Im Buchungsbereich legst du fest, wer Belegungen lesen, Termine verwalten und Anzeigen konfigurieren darf.",
      "Private Kalendertermine erscheinen mit geschützten Details. E-Mail-Adressen von Teilnehmenden bleiben auf öffentlichen Anzeigen verborgen.",
      "Für lokale Einladungen und Erinnerungen richtest du den E-Mail-Versand auf deiner Instanz ein.",
    ],
  },
  ...stockModules.map((stockModule) => stockFeature(stockModule, "de")),
];

export function getFeatureGroup(slug: string) {
  return featureGroups.find((group) => group.slug === slug);
}
