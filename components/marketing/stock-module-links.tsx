import Image from "next/image";
import Link from "next/link";
import { stockCapture, stockModules } from "@/app/features/stock-modules";
import { marketingHref, type MarketingLocale } from "@/lib/marketing-i18n";

export function StockModuleLinks({ locale, previews = false }: { locale: MarketingLocale; previews?: boolean }) {
  return (
    <section className={previews ? "border-b border-border py-12" : "py-6 [&_a:first-child]:border-0"}>
      <div className="site-shell">
        <h2 className="sr-only">{locale === "de" ? "Inventur, Chargen und Wartung" : "Stocktaking, lots and maintenance"}</h2>
        <div className={previews ? "divide-y divide-border" : "site-rows"}>
          {stockModules.map(({ slug, area, title, description }) => (
            <Link key={slug} href={marketingHref(locale, `/features/${slug}`)} className={previews ? "group grid items-center gap-5 py-6 sm:grid-cols-[32%_1fr] sm:gap-10" : "group min-w-0"}>
              {previews && (
                <div className="site-product-frame relative aspect-[1136/752]">
                  {/* The demo workspace starts after a 244px sidebar and a 112px header. */}
                  <Image {...stockCapture(area, locale)} alt=""
                    sizes="(max-width: 767px) 122vw, (max-width: 1280px) 41vw, 450px"
                    className="absolute right-0 bottom-0 h-auto w-[121.5%] max-w-none" />
                </div>
              )}
              <div className={previews ? "max-w-xl" : "contents"}>
                <h3 className="font-semibold leading-6 underline decoration-border-strong underline-offset-4 group-hover:text-brand sm:text-lg">{title[locale]}</h3>
                <p className={previews ? "mt-2 leading-7 text-muted" : undefined}>{description[locale]}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
