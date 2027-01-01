import { featureGroups } from "@/app/features/features";
import { useCases } from "@/app/use-cases/use-cases";
import { articles } from "@/app/blog/articles";
import { englishArticles } from "@/app/blog/articles.en";
import { localizedFeature } from "@/components/marketing/english-feature-pages";
import { englishUseCases } from "@/components/marketing/english-use-case-pages";
import { marketingHref, type MarketingLocale } from "@/lib/marketing-i18n";
import { searchFallbackImage, type SearchDocument } from "@/lib/site-search";

// Index the same editorial content used by the pages, including their detailed sections.
function textContent(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(textContent).join(" ");
  if (value && typeof value === "object") return Object.entries(value)
    .filter(([key]) => !["icon", "src", "href", "image", "accent", "softAccent", "accentSoft"].includes(key))
    .map(([, child]) => textContent(child)).join(" ");
  return "";
}

const overviewPages = {
  de: [
    ["/", "Open Inventory – Inventarverwaltung für Teams", "Inventar für Geräte, Werkzeug und Material: Fotos, KI-Erfassung, Bestände, Ausleihen, QR-Etiketten und Standorte."],
    ["/features", "Funktionen", "Fotoerfassung, Inventur, Chargen, Wartung, Ausleihe, Etiketten, Raumbuchung, 3D-Räume und Schnittstellen."],
    ["/use-cases", "Einsatzbereiche", "Inventar für Makerspace, Familie, Startup, Verein, Sammlung, Schule, Handwerk und Labor."],
    ["/app", "Apps für iPhone und Android", "Mobile Apps herunterladen: Android, Google Play, App Store, iPhone, iOS, Kamera, Barcode-Scanner, LiDAR, RoomPlan und Offline-Erfassung."],
    ["/open-source", "Open Source und Self-Hosting", "MIT-Lizenz, GitHub, eigener Server, Docker, Datenschutz, Backups, Datenexport, CSV, REST API und Integrationen."],
    ["/docs", "Installation und Self-Hosting", "Open Inventory installieren: Docker Compose, Dokploy, Coolify, Railway, Portainer. Umgebung konfigurieren und Daten sichern."],
    ["/blog", "Blog", "Anleitungen, Hintergründe und Praxisbeispiele zu Serienerfassung, Beständen, QR-Etiketten, Self-Hosting und iPhone LiDAR."],
    ["/impressum", "Impressum", "Rechtliche Angaben, Anbieter und Kontakt."],
  ],
  en: [
    ["/", "Open Inventory – Inventory for teams", "Inventory for equipment, tools and materials: photos, AI capture, stock, lending, QR labels and locations."],
    ["/features", "Features", "Photo capture, stocktaking, lots, maintenance, loans, labels, room booking, 3D rooms and integrations."],
    ["/use-cases", "Use cases", "Inventory for makerspaces, families, startups, clubs, collections, schools, trades and labs."],
    ["/app", "Apps for iPhone and Android", "Download mobile apps: Android, Google Play, App Store, iPhone, iOS, camera, barcode scanner, LiDAR, RoomPlan and offline capture."],
    ["/open-source", "Open source and self-hosting", "MIT license, GitHub, your own server, Docker, privacy, backups, data export, CSV, REST API and integrations."],
    ["/docs", "Installation and self-hosting", "Install Open Inventory with Docker Compose, Dokploy, Coolify, Railway or Portainer. Configure the environment and back up your data."],
    ["/blog", "Blog", "Guides and practical examples for batch capture, stock, QR labels, self-hosting and iPhone LiDAR."],
    ["/impressum", "Legal notice", "Legal information, provider and contact."],
  ],
};

export function websiteSearchDocuments(locale: MarketingLocale): SearchDocument[] {
  const href = (path: string) => marketingHref(locale, path);
  const overviewImages: Record<string, string> = {
    "/": "/og.png", "/features": "/og.png", "/app": "/marketing/ios-app-icon-current.png",
    "/use-cases": "/marketing/photography/workshop-team.webp",
    "/open-source": "/marketing/photography/server-rack.webp",
    "/docs": "/marketing/photography/server-rack.webp",
    "/blog": articles[0].cover.src,
  };
  return [
    ...overviewPages[locale].map(([url, title, description]) => ({ url: href(url), title, description, body: description, image: overviewImages[url] ?? searchFallbackImage(url) })),
    ...featureGroups.flatMap((group) => {
      const { items, title, description, screenshot, ...chapter } = localizedFeature(locale, group);
      const url = href(`/features/${group.slug}`);
      const image = screenshot.src;
      return [
        { url, title, description, body: textContent(chapter), image },
        ...items.map(item => ({
          url: `${url}#${item.id}`,
          title: item.title,
          description: item.copy,
          body: "",
          image,
        })),
      ];
    }),
    ...(locale === "de" ? useCases : englishUseCases).map((item) => ({ url: href(`/use-cases/${item.slug}`), title: item.name, description: item.description, body: textContent(item), image: item.image ?? "/og.png" })),
    ...(locale === "de" ? articles : englishArticles).map((item) => ({ url: href(`/blog/${item.slug}`), title: item.title, description: item.description, body: textContent(item), image: item.cover.src })),
  ];
}
