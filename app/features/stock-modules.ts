import { Boxes, ClipboardCheck, Wrench } from "lucide-react";
import type { MarketingLocale } from "@/lib/marketing-i18n";

export const stockModules = [
  {
    slug: "inventur",
    area: "stocktakes",
    icon: ClipboardCheck,
    title: { de: "Professionelle Inventur", en: "Team stocktaking" },
    description: {
      de: "Gemeinsam zählen und Abweichungen vor der Buchung prüfen.",
      en: "Count together and review discrepancies before posting changes.",
    },
  },
  {
    slug: "chargenverwaltung",
    area: "lots",
    icon: Boxes,
    title: { de: "Chargenverwaltung", en: "Lot tracking" },
    description: {
      de: "Ablaufdaten prüfen und Lieferungen bis zur Ausgabe verfolgen.",
      en: "Check expiry dates and trace each lot from receipt to issue.",
    },
  },
  {
    slug: "wartung-pruefungen",
    area: "maintenance",
    icon: Wrench,
    title: { de: "Wartung & Prüfungen", en: "Maintenance & inspections" },
    description: {
      de: "Prüfungen planen und Mängel bis zur Freigabe verfolgen.",
      en: "Schedule inspections and track faults through to release.",
    },
  },
] as const;

export type StockModule = (typeof stockModules)[number];

export function stockCapture(area: StockModule["area"], locale: MarketingLocale) {
  return { src: `/marketing/screenshots/web-${area}-${locale}.png`, width: 1380, height: 864 };
}
