import type { MarketingLocale } from "@/lib/marketing-i18n";
import { AppStoreBadges } from "./app-store-badges";

export function AppDownloads({ locale }: { locale: MarketingLocale }) {
  const de = locale === "de";
  return (
    <>
      <AppStoreBadges locale={locale} />
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm leading-6 text-muted">
        {de ? "Ab iOS 17 oder Android 8.0" : "Requires iOS 17+ or Android 8.0+"}
        <a
          href="https://github.com/Utzel-Butzel/inventory/tree/main/ios/Inventory"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-foreground"
        >
          {de ? "iPhone-App auf GitHub" : "iPhone app on GitHub"}
        </a>
      </p>
    </>
  );
}
