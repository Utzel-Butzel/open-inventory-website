import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { stockCapture, stockModules } from "@/app/features/stock-modules";
import { marketingHref, type MarketingLocale } from "@/lib/marketing-i18n";

export function StockModuleLinks({ locale, previews = false }: { locale: MarketingLocale; previews?: boolean }) {
  return (
    <section className="border-b border-border py-12">
      <div className="site-shell">
        <h2 className="sr-only">{locale === "de" ? "Inventur, Chargen und Wartung" : "Stocktaking, lots and maintenance"}</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {stockModules.map(({ slug, area, title, description, icon: Icon }) => (
            <Link key={slug} href={marketingHref(locale, `/features/${slug}`)} className="group min-w-0">
              {previews && (
                <div className="site-product-frame relative mb-5 aspect-[1136/752]">
                  {/* The demo workspace starts after a 244px sidebar and a 112px header. */}
                  <Image {...stockCapture(area, locale)} alt=""
                    sizes="(max-width: 767px) 122vw, (max-width: 1280px) 41vw, 450px"
                    className="absolute right-0 bottom-0 h-auto w-[121.5%] max-w-none" />
                </div>
              )}
              <h3 className="flex items-center gap-2 font-semibold leading-6 group-hover:text-brand">
                <Icon className="size-5 shrink-0 text-brand" aria-hidden="true" />
                {title[locale]}
                <ArrowRight className="ml-auto size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{description[locale]}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
