"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Github, Menu, X, CalendarRange, Camera, Shapes, PackageCheck, Printer, MapPin, ShieldCheck, Wrench, House, Rocket, Users, Archive, GraduationCap, Hammer, FlaskConical, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { stockModules } from "@/app/features/stock-modules";
import { MarketingLanguageSwitcher } from "@/components/marketing/marketing-language-switcher";
import {
  marketingHref,
  type MarketingLocale,
} from "@/lib/marketing-i18n";

type DropdownKey = "features" | "use-cases";

const desktopNavigationItemClassName =
  "site-control inline-flex items-center whitespace-nowrap rounded-md px-1 text-[15px] font-medium transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-border focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const mobileNavigationItemClassName =
  "flex w-full items-center justify-between rounded-md px-3 py-3 text-left text-base font-medium text-muted-strong transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-border";

type DropdownItem = {
  icon: LucideIcon;
  label: string;
  href: string;
  description: string;
};

function stockNavigation(locale: MarketingLocale): DropdownItem[] {
  return stockModules.map(({ slug, icon, title, description }) => ({
    label: title[locale],
    description: description[locale],
    icon,
    href: `/features/${slug}`,
  }));
}

const featureItemsDe: DropdownItem[] = [
  {
    label: "Foto & KI-Erfassung",
    href: "/features/erfassen", icon: Camera,
    description: "Freistellen, Titel und Beschreibung vorschlagen lassen.",
  },
  {
    label: "Inventar strukturieren",
    href: "/features/strukturieren", icon: Shapes,
    description: "Typen, Varianten, Optionen und Beziehungen abbilden.",
  },
  {
    label: "Bestand & Ausleihe",
    href: "/features/bestand-ausleihe", icon: PackageCheck,
    description: "Bestand und Ausleihe verfolgen, Nachbestellung und Fertigung planen.",
  },
  ...stockNavigation("de"),
  {
    label: "Etiketten, Drucken & API",
    href: "/features/labels-api", icon: Printer,
    description: "Etiketten gestalten, lokal oder gemeinsam drucken und per API verbinden.",
  },
  {
    label: "Orte & 3D-Räume",
    href: "/features/orte-raeume", icon: MapPin,
    description: "Karten, Räume und Fundorte verbinden.",
  },
  { label: "Raumbuchung", href: "/features/raumbuchung", icon: CalendarRange, description: "Räume finden, Termine planen und die Belegung auf Paperless Paper anzeigen." },
  {
    label: "Betrieb & Sicherheit",
    href: "/features/betrieb-sicherheit", icon: ShieldCheck,
    description: "Self-hosting, Rollen und Datenkontrolle.",
  },
];

const featureItemsEn: DropdownItem[] = [
  { label: "Photo & AI capture", href: "/features/erfassen", icon: Camera, description: "Remove backgrounds and draft titles and descriptions." },
  { label: "Structure inventory", href: "/features/strukturieren", icon: Shapes, description: "Model types, variants, options and relations." },
  { label: "Stock & lending", href: "/features/bestand-ausleihe", icon: PackageCheck, description: "Track stock and loans, plan replenishment and production." },
  ...stockNavigation("en"),
  { label: "Labels, printing & API", href: "/features/labels-api", icon: Printer, description: "Design labels, print locally or share a printer, and connect the API." },
  { label: "Locations & 3D spaces", href: "/features/orte-raeume", icon: MapPin, description: "Connect maps, rooms and storage locations." },
  { label: "Room booking", href: "/features/raumbuchung", icon: CalendarRange, description: "Find rooms, schedule meetings and show availability on Paperless Paper." },
  { label: "Operations & security", href: "/features/betrieb-sicherheit", icon: ShieldCheck, description: "Self-hosting, roles and data control." },
];

const useCaseItemsDe: DropdownItem[] = [
  {
    label: "Makerspace",
    href: "/use-cases/makerspace", icon: Wrench,
    description: "Werkzeuge, Maschinen und Material.",
  },
  {
    label: "Familie",
    href: "/use-cases/familie", icon: House,
    description: "Keller, Kisten und geteilte Dinge.",
  },
  {
    label: "Startup",
    href: "/use-cases/startup", icon: Rocket,
    description: "Assets für wachsende Teams.",
  },
  {
    label: "Verein & Verleih",
    href: "/use-cases/verein", icon: Users,
    description: "Material, Ausgabe und Rückgabe.",
  },
  {
    label: "Sammlung",
    href: "/use-cases/sammlung", icon: Archive,
    description: "Objekte und Herkunft dokumentieren.",
  },
  {
    label: "Schule & Bildung",
    href: "/use-cases/schule", icon: GraduationCap,
    description: "Geräte, Lernmittel und Fachräume.",
  },
  {
    label: "Handwerk",
    href: "/use-cases/handwerk", icon: Hammer,
    description: "Werkzeug zwischen Lager und Baustelle.",
  },
  {
    label: "Labor",
    href: "/use-cases/labor", icon: FlaskConical,
    description: "Geräte, Probenbedarf und Standorte.",
  },
];

const useCaseItemsEn: DropdownItem[] = [
  { label: "Makerspace", href: "/use-cases/makerspace", icon: Wrench, description: "Tools, machines and materials." },
  { label: "Family", href: "/use-cases/familie", icon: House, description: "Basements, boxes and shared belongings." },
  { label: "Startup", href: "/use-cases/startup", icon: Rocket, description: "Assets for growing teams." },
  { label: "Club & lending", href: "/use-cases/verein", icon: Users, description: "Equipment, checkout and returns." },
  { label: "Collection", href: "/use-cases/sammlung", icon: Archive, description: "Document objects and provenance." },
  { label: "School & education", href: "/use-cases/schule", icon: GraduationCap, description: "Devices, learning materials and rooms." },
  { label: "Trades", href: "/use-cases/handwerk", icon: Hammer, description: "Tools between storage and job sites." },
  { label: "Lab", href: "/use-cases/labor", icon: FlaskConical, description: "Equipment, supplies and locations." },
];

const directLinksDe = [
  { label: "Open Source", href: "/open-source" },
  { label: "Dokumentation", href: "/docs" },
];

const directLinksEn = [
  { label: "Open Source", href: "/open-source" },
  { label: "Documentation", href: "/docs" },
];

function DesktopDropdown({
  dropdownKey,
  label,
  overviewHref,
  overviewLabel,
  overviewDescription,
  items,
  isOpen,
  onToggle,
  onClose,
  buttonRef,
  relatedLink,
}: {
  dropdownKey: DropdownKey;
  label: string;
  overviewHref: string;
  overviewLabel: string;
  overviewDescription: string;
  items: DropdownItem[];
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
  relatedLink?: { label: string; href: string };
}) {
  const panelId = `marketing-${dropdownKey}-dropdown`;

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onClose();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className={`${desktopNavigationItemClassName} gap-1 ${
          isOpen ? "text-foreground" : "text-muted"
        }`}
      >
        {label}
        <ChevronDown
          className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute left-1/2 top-[calc(100%+16px)] z-50 max-h-[calc(100dvh-110px)] w-[560px] -translate-x-1/2 overflow-y-auto rounded-lg border border-border bg-surface p-3 shadow-[0_12px_32px_rgb(0_0_0/0.10)]"
      >
        <Link
          href={overviewHref}
          onClick={onClose}
          className="group flex items-center justify-between rounded-md border-b border-border px-3 pb-4 pt-2 transition hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-border"
        >
          <span>
            <span className="block text-sm font-semibold text-foreground">
              {overviewLabel}
            </span>
            <span className="mt-1 block text-xs leading-5 text-muted">
              {overviewDescription}
            </span>
          </span>
          <ArrowRight
            className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand"
            aria-hidden="true"
          />
        </Link>

        <div className="mt-2 grid grid-cols-2 gap-1">
          {items.map((item) => {
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="group flex min-h-[86px] items-start gap-3 rounded-md p-3 transition hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-border"
              >
                <item.icon className="mt-1 size-5 shrink-0 text-muted" strokeWidth={1.7} aria-hidden="true" />
                <span className="min-w-0 pt-0.5">
                  <span className="block text-[13px] font-semibold text-foreground">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-muted">
                    {item.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        {relatedLink && (
          <Link
            href={relatedLink.href}
            onClick={onClose}
            className="mt-2 flex items-center justify-between rounded-md border-t border-border px-3 pb-1 pt-3 text-xs font-medium text-muted transition hover:text-foreground"
          >
            {relatedLink.label}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

export function DesktopMarketingNavigation({
  locale,
}: {
  locale: MarketingLocale;
}) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const featureButtonRef = useRef<HTMLButtonElement>(null);
  const useCaseButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!openDropdown) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!navigationRef.current?.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const button =
        openDropdown === "features"
          ? featureButtonRef.current
          : useCaseButtonRef.current;
      setOpenDropdown(null);
      button?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDropdown]);

  const closeDropdown = () => setOpenDropdown(null);
  const featureItems = (locale === "de" ? featureItemsDe : featureItemsEn).map(
    (item) => ({ ...item, href: marketingHref(locale, item.href) }),
  );
  const useCaseItems = (locale === "de" ? useCaseItemsDe : useCaseItemsEn).map(
    (item) => ({ ...item, href: marketingHref(locale, item.href) }),
  );
  const directLinks = (locale === "de" ? directLinksDe : directLinksEn).map(
    (item) => ({ ...item, href: marketingHref(locale, item.href) }),
  );
  const copy = locale === "de"
    ? {
        navigation: "Hauptnavigation",
        features: "Funktionen",
        allFeatures: "Alle Funktionen",
        featuresDescription: "Erfassen, wiederfinden und gemeinsam nutzen.",
        useCases: "Einsatzbereiche",
        allUseCases: "Alle Einsatzbereiche",
        useCasesDescription: "Für Werkstätten, Teams und gemeinsame Ausrüstung.",
        ios: "Apps für iPhone und Android",
      }
    : {
        navigation: "Main navigation",
        features: "Features",
        allFeatures: "All features",
        featuresDescription: "Capture, find and share your inventory.",
        useCases: "Use cases",
        allUseCases: "All use cases",
        useCasesDescription: "For workshops, teams and shared equipment.",
        ios: "Apps for iPhone and Android",
      };

  return (
    <nav
      ref={navigationRef}
      className="hidden items-center gap-3 xl:flex 2xl:gap-4"
      aria-label={copy.navigation}
    >
      <DesktopDropdown
        dropdownKey="features"
        label={copy.features}
        overviewHref={marketingHref(locale, "/features")}
        overviewLabel={copy.allFeatures}
        overviewDescription={copy.featuresDescription}
        items={featureItems}
        isOpen={openDropdown === "features"}
        onToggle={() =>
          setOpenDropdown((current) =>
            current === "features" ? null : "features",
          )
        }
        onClose={closeDropdown}
        buttonRef={featureButtonRef}
        relatedLink={{ label: copy.ios, href: marketingHref(locale, "/app") }}
      />
      <DesktopDropdown
        dropdownKey="use-cases"
        label={copy.useCases}
        overviewHref={marketingHref(locale, "/use-cases")}
        overviewLabel={copy.allUseCases}
        overviewDescription={copy.useCasesDescription}
        items={useCaseItems}
        isOpen={openDropdown === "use-cases"}
        onToggle={() =>
          setOpenDropdown((current) =>
            current === "use-cases" ? null : "use-cases",
          )
        }
        onClose={closeDropdown}
        buttonRef={useCaseButtonRef}
      />
      {directLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={closeDropdown}
          className={`${desktopNavigationItemClassName} text-muted`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function MobileAccordion({
  accordionKey,
  label,
  overviewHref,
  overviewLabel,
  items,
  expanded,
  onToggle,
  onNavigate,
}: {
  accordionKey: DropdownKey;
  label: string;
  overviewHref: string;
  overviewLabel: string;
  items: DropdownItem[];
  expanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}) {
  const panelId = `mobile-${accordionKey}-navigation`;

  return (
    <div>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={onToggle}
        className={mobileNavigationItemClassName}
      >
        {label}
        <ChevronDown
          className={`size-4 text-muted transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div id={panelId} hidden={!expanded} className="ml-3 border-l border-border pl-2">
        <Link
          href={overviewHref}
          onClick={onNavigate}
          className="flex items-center justify-between rounded-md px-3 py-2.5 text-[13px] font-semibold text-brand hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-border"
        >
          {overviewLabel}
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
        {items.map((item) => {
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className="flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] font-medium text-muted-strong transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-border"
            >
              <item.icon className="size-4 shrink-0 text-brand" strokeWidth={1.7} aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function MobileMarketingNavigation({
  appUrl,
  githubUrl,
  locale,
}: {
  appUrl: string;
  githubUrl: string;
  locale: MarketingLocale;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedAccordion, setExpandedAccordion] =
    useState<DropdownKey | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const featureItems = (locale === "de" ? featureItemsDe : featureItemsEn).map(
    (item) => ({ ...item, href: marketingHref(locale, item.href) }),
  );
  const useCaseItems = (locale === "de" ? useCaseItemsDe : useCaseItemsEn).map(
    (item) => ({ ...item, href: marketingHref(locale, item.href) }),
  );
  const directLinks = (locale === "de" ? directLinksDe : directLinksEn).map(
    (item) => ({ ...item, href: marketingHref(locale, item.href) }),
  );
  const copy = locale === "de"
    ? {
        close: "Navigation schließen",
        open: "Navigation öffnen",
        mobile: "Mobile Navigation",
        features: "Funktionen",
        allFeatures: "Alle Funktionen",
        useCases: "Einsatzbereiche",
        allUseCases: "Alle Einsatzbereiche",
        openApp: "Live-Demo öffnen",
        docker: "Selbst hosten",
        ios: "Mobile Apps",
      }
    : {
        close: "Close navigation",
        open: "Open navigation",
        mobile: "Mobile navigation",
        features: "Features",
        allFeatures: "All features",
        useCases: "Use cases",
        allUseCases: "All use cases",
        openApp: "Open live demo",
        docker: "Self-hosting",
        ios: "Mobile apps",
      };

  const closeNavigation = () => {
    setIsOpen(false);
    setExpandedAccordion(null);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        closeNavigation();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeNavigation();
      menuButtonRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeNavigation();
      }}
    >
      <button
        ref={menuButtonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-marketing-navigation"
        onClick={() => {
          setIsOpen((current) => !current);
          if (isOpen) setExpandedAccordion(null);
        }}
        className="site-control grid w-10 place-items-center rounded-md border border-border text-foreground transition hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-border focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {isOpen ? (
          <X className="size-5" aria-hidden="true" />
        ) : (
          <Menu className="size-5" aria-hidden="true" />
        )}
        <span className="sr-only">
          {isOpen ? copy.close : copy.open}
        </span>
      </button>

      <nav
        id="mobile-marketing-navigation"
        hidden={!isOpen}
        className="absolute right-0 top-14 max-h-[calc(100dvh-96px)] w-[min(390px,calc(100vw-40px))] overflow-y-auto rounded-lg border border-border bg-surface p-3 shadow-[0_12px_32px_rgb(0_0_0/0.10)]"
        aria-label={copy.mobile}
      >
        <div className="mb-1 flex items-center justify-end px-2 py-1">
          <MarketingLanguageSwitcher locale={locale} />
        </div>
        <a
          href={appUrl}
          onClick={closeNavigation}
          className="site-button site-button-primary mb-2 w-full !justify-between"
        >
          {copy.openApp}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          onClick={closeNavigation}
          className="mb-3 flex w-full items-center gap-3 px-3 py-2 text-sm hover:text-brand"
        >
          <Github size={16} aria-hidden="true" />GitHub
          <ArrowUpRight className="ml-auto size-4" aria-hidden="true" />
        </a>
        <MobileAccordion
          accordionKey="features"
          label={copy.features}
          overviewHref={marketingHref(locale, "/features")}
          overviewLabel={copy.allFeatures}
          items={featureItems}
          expanded={expandedAccordion === "features"}
          onToggle={() =>
            setExpandedAccordion((current) =>
              current === "features" ? null : "features",
            )
          }
          onNavigate={closeNavigation}
        />
        <MobileAccordion
          accordionKey="use-cases"
          label={copy.useCases}
          overviewHref={marketingHref(locale, "/use-cases")}
          overviewLabel={copy.allUseCases}
          items={useCaseItems}
          expanded={expandedAccordion === "use-cases"}
          onToggle={() =>
            setExpandedAccordion((current) =>
              current === "use-cases" ? null : "use-cases",
            )
          }
          onNavigate={closeNavigation}
        />

        <div className="mt-1 border-t border-border pt-1">
          {directLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeNavigation}
              className={mobileNavigationItemClassName}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-1 flex gap-4 border-t border-border px-3 pb-2 pt-4 text-[13px] text-muted">
            <Link href={marketingHref(locale, "/app")} onClick={closeNavigation} className="hover:text-foreground">{copy.ios}</Link>
            <Link href={marketingHref(locale, "/blog")} onClick={closeNavigation} className="hover:text-foreground">Blog</Link>
          </div>
          <Link
            href={marketingHref(locale, "/docs#docker")}
            onClick={closeNavigation}
            className="site-button site-button-secondary mt-2 w-full !justify-between"
          >
            {copy.docker}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </div>
  );
}
