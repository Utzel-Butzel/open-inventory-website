import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";

import {
  DesktopMarketingNavigation,
  MobileMarketingNavigation,
} from "@/components/marketing/marketing-navigation";
import {
  MarketingDocumentLanguage,
  MarketingLanguageSwitcher,
} from "@/components/marketing/marketing-language-switcher";
import { SiteSearch } from "@/components/marketing/site-search";
import { ThemeToggle } from "@/components/theme-toggle";
import { OpenSourceBadge } from "@/components/marketing/open-source-badge";
import {
  marketingHref,
} from "@/lib/marketing-i18n";
import { getMarketingLocale } from "@/lib/marketing-locale";
import { appHref, appStoreUrl, googlePlayUrl, publicDemoUrl } from "@/lib/site-config";

const githubUrl = "https://github.com/Utzel-Butzel/inventory";

export function OpenInventoryBrand({
  inverse = false,
  href = "/",
  homeLabel = "Open Inventory Startseite",
}: {
  inverse?: boolean;
  href?: string;
  homeLabel?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 items-center gap-2.5 rounded-md ${
        inverse ? "text-white" : "text-foreground"
      }`}
      aria-label={homeLabel}
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-brand-solid text-on-brand shadow-sm sm:size-9">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-6">
          <path d="m12 1 10 5.5-10 5.6L2 6.5z" />
          <path d="M2 7.8 11.4 13v10L2 17.7z" opacity=".92" />
          <path d="M22 7.8 12.6 13v10l9.4-5.3z" opacity=".68" />
          <path d="m5.1 9.5 3.2 1.8v4.4l-3.2-1.8z" className="fill-brand-solid" />
        </svg>
      </span>
      <span className="whitespace-nowrap text-base font-[650] tracking-[-0.045em] sm:text-[19px]">
        Open Inventory
      </span>
    </Link>
  );
}

export async function MarketingHeader({ home = false }: { home?: boolean } = {}) {
  const locale = await getMarketingLocale();
  const copy = locale === "de"
    ? {
        home: "Open Inventory Startseite",
        skip: "Zum Inhalt springen",
        openApp: "Live-Demo öffnen",
        lightTheme: "Helles Farbschema verwenden",
        darkTheme: "Dunkles Farbschema verwenden",
        toggleTheme: "Farbschema wechseln",
      }
    : {
        home: "Open Inventory home",
        skip: "Skip to content",
        openApp: "Open live demo",
        lightTheme: "Use light theme",
        darkTheme: "Use dark theme",
        toggleTheme: "Toggle color theme",
      };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <MarketingDocumentLanguage locale={locale} />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-3 focus:text-sm focus:text-background">
        {copy.skip}
      </a>
      <div className="site-shell max-[359px]:!px-3 flex h-16 items-center justify-between gap-1 sm:h-[72px] sm:gap-3">
        <OpenInventoryBrand
          href={marketingHref(locale, "/")}
          homeLabel={copy.home}
        />

        <DesktopMarketingNavigation locale={locale} />

        <div className="flex shrink-0 items-center gap-0 sm:gap-1">
          <SiteSearch locale={locale} />
          <div className="hidden min-[1180px]:block"><MarketingLanguageSwitcher locale={locale} /></div>
          <ThemeToggle
            className="site-control w-10"
            lightLabel={copy.lightTheme}
            darkLabel={copy.darkTheme}
            pendingLabel={copy.toggleTheme}
          />
          <div className="ml-1 hidden items-center min-[1180px]:flex">
            {!home && (
              <a href={publicDemoUrl} className="site-button site-button-primary site-control !px-3 !text-sm">
                {copy.openApp}<ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            )}
            <a href={githubUrl} target="_blank" rel="noreferrer" className={home ? "site-button site-button-secondary site-control !px-4" : "site-control grid w-10 place-items-center ml-1 rounded-lg hover:bg-surface-muted"} aria-label="GitHub">
              <Github size={17} aria-hidden="true" />{home && "GitHub"}
            </a>
          </div>
          <div className="min-[1180px]:hidden">
            <MobileMarketingNavigation appUrl={publicDemoUrl} githubUrl={githubUrl} locale={locale} />
          </div>
        </div>
      </div>
    </header>
  );
}

export async function MarketingFooter() {
  const locale = await getMarketingLocale();
  const href = (path: string) => marketingHref(locale, path);
  const copy = locale === "de"
    ? {
        home: "Open Inventory Startseite",
        intro: "Open-Source-Inventarverwaltung für den eigenen Server.",
        product: "Produkt",
        features: "Funktionen",
        docs: "Dokumentation",
        api: "API-Referenz",
        useCases: "Einsatzbereiche",
        family: "Familie",
        club: "Verein & Verleih",
        collection: "Sammlung",
        school: "Schule",
        trades: "Handwerk",
        project: "Projekt",
        license: "MIT-Lizenz",
        openApp: "Web-App öffnen",
        imprint: "Impressum",
      }
    : {
        home: "Open Inventory home",
        intro: "Open-source inventory management for your own server.",
        product: "Product",
        features: "Features",
        docs: "Documentation",
        api: "API reference",
        useCases: "Use cases",
        family: "Family",
        club: "Club & lending",
        collection: "Collection",
        school: "School",
        trades: "Trades",
        project: "Project",
        license: "MIT license",
        openApp: "Open web app",
        imprint: "Legal notice",
      };

  return (
    <footer className="border-t border-border bg-surface-subtle text-foreground">
      <div className="site-shell py-14 sm:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <OpenInventoryBrand href={href("/")} homeLabel={copy.home} />
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              {copy.intro}
            </p>
            <div className="mt-6"><OpenSourceBadge locale={locale} compact /></div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">{copy.product}</p>
            <div className="mt-4 grid gap-3 text-sm text-muted">
              <Link href={href("/features")} className="w-fit transition-colors hover:text-foreground">{copy.features}</Link>
              <Link href={href("/app")} className="w-fit transition-colors hover:text-foreground">Apps</Link>
              <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="w-fit transition-colors hover:text-foreground">{locale === "de" ? "iPhone-App im App Store" : "iPhone app on the App Store"}</a>
              <a href={googlePlayUrl} target="_blank" rel="noopener noreferrer" className="w-fit transition-colors hover:text-foreground">{locale === "de" ? "Android-App bei Google Play" : "Android app on Google Play"}</a>
              <Link href={href("/open-source")} className="w-fit transition-colors hover:text-foreground">Open Source</Link>
              <Link href={href("/docs")} className="w-fit transition-colors hover:text-foreground">{copy.docs}</Link>
              <Link href={href("/api-docs")} className="w-fit transition-colors hover:text-foreground">{copy.api}</Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">{copy.useCases}</p>
            <div className="mt-4 grid gap-3 text-sm text-muted">
              <Link href={href("/use-cases/makerspace")} className="w-fit transition-colors hover:text-foreground">Makerspace</Link>
              <Link href={href("/use-cases/familie")} className="w-fit transition-colors hover:text-foreground">{copy.family}</Link>
              <Link href={href("/use-cases/startup")} className="w-fit transition-colors hover:text-foreground">Startup</Link>
              <Link href={href("/use-cases/verein")} className="w-fit transition-colors hover:text-foreground">{copy.club}</Link>
              <Link href={href("/use-cases/sammlung")} className="w-fit transition-colors hover:text-foreground">{copy.collection}</Link>
              <Link href={href("/use-cases/schule")} className="w-fit transition-colors hover:text-foreground">{copy.school}</Link>
              <Link href={href("/use-cases/handwerk")} className="w-fit transition-colors hover:text-foreground">{copy.trades}</Link>
              <Link href={href("/use-cases/labor")} className="w-fit transition-colors hover:text-foreground">Lab</Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">{copy.project}</p>
            <div className="mt-4 grid gap-3 text-sm text-muted">
              <a href={githubUrl} target="_blank" rel="noreferrer" className="w-fit transition-colors hover:text-foreground">GitHub</a>
              <a href={`${githubUrl}/issues`} target="_blank" rel="noreferrer" className="w-fit transition-colors hover:text-foreground">Issues</a>
              <a href={`${githubUrl}/blob/main/LICENSE`} target="_blank" rel="noreferrer" className="w-fit transition-colors hover:text-foreground">{copy.license}</a>
              <Link href={href("/blog")} className="w-fit transition-colors hover:text-foreground">Blog</Link>
              <a href={appHref("/login")} className="w-fit transition-colors hover:text-foreground">{copy.openApp}</a>
              <Link href={href("/app/privacy")} className="w-fit transition-colors hover:text-foreground">{locale === "de" ? "Datenschutz" : "Privacy"}</Link>
              <Link href={href("/app/support")} className="w-fit transition-colors hover:text-foreground">{locale === "de" ? "App-Hilfe" : "App support"}</Link>
              <Link href={href("/impressum")} className="w-fit transition-colors hover:text-foreground">{copy.imprint}</Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{locale === "de"
            ? "Das OSI-Logo ist eine Marke der Open Source Initiative."
            : "The OSI logo is a trademark of the Open Source Initiative."}</p>
          <MarketingLanguageSwitcher locale={locale} />
        </div>
      </div>
    </footer>
  );
}
