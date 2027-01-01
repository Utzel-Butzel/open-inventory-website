"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronDown, Search, X } from "lucide-react";
import { marketingHref, type MarketingLocale } from "@/lib/marketing-i18n";
import { normalizeSearch } from "@/lib/site-search";
import type { FeatureGroup, FeatureItem } from "@/app/features/features";
import styles from "./feature-explorer.module.css";

type Chapter = Pick<FeatureGroup, "slug" | "menuTitle" | "description" | "screenshot"> & {
  items: Omit<FeatureItem, "icon">[];
};

export function FeatureExplorer({ locale, chapters }: { locale: MarketingLocale; chapters: Chapter[] }) {
  const de = locale === "de";
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const index = useRef<HTMLDivElement>(null);
  const terms = normalizeSearch(query).match(/[\p{L}\p{N}]+/gu) ?? [];
  const searching = terms.length > 0;
  const results = chapters.map(chapter => {
    const direct = chapter.items.filter(item => {
      const text = normalizeSearch(`${item.title} ${item.copy}`);
      return terms.every(term => text.includes(term));
    });
    const category = normalizeSearch(chapter.menuTitle);
    const matches = !direct.length && terms.every(term => category.includes(term)) ? chapter.items : direct;
    return { ...chapter, matches };
  }).filter(chapter => chapter.matches.length);
  const total = results.reduce((sum, chapter) => sum + chapter.matches.length, 0);

  function filter(value: string) {
    setQuery(value);
    if (index.current && index.current.getBoundingClientRect().top < 80) {
      index.current.scrollIntoView({ behavior: "instant" });
    }
  }

  return (
    <div className={styles.directory} ref={index}>
      <div className={styles.sidebar}>
        <div className={styles.search}>
          <Search size={18} aria-hidden="true" />
          <input ref={input} value={query} onChange={event => filter(event.target.value)}
            aria-label={de ? "Funktionen durchsuchen" : "Search features"} maxLength={100}
            placeholder={de ? "Funktionen suchen" : "Search features"}
            onKeyDown={event => { if (event.key === "Escape") filter(""); }} />
          {query && <button type="button" aria-label={de ? "Suche leeren" : "Clear search"}
            onClick={() => { filter(""); input.current?.focus(); }}><X size={17} aria-hidden="true" /></button>}
        </div>
        <p role="status" className={searching ? styles.status : "sr-only"}>
          {searching && (de ? `${total} Treffer` : `${total} ${total === 1 ? "match" : "matches"}`)}
        </p>
        {!searching && (
          <select className={styles.picker} aria-label={de ? "Funktionsbereich wählen" : "Choose feature area"}
            value="" onChange={event => { window.location.hash = event.currentTarget.value; }}>
            <option value="" disabled>{de ? "Zum Bereich springen" : "Jump to a section"}</option>
            {chapters.map(chapter => <option key={chapter.slug} value={chapter.slug}>{chapter.menuTitle}</option>)}
          </select>
        )}
        <nav className={styles.nav} aria-label={de ? "Funktionsbereiche" : "Feature areas"}>
          {results.map(chapter => (
            <a key={chapter.slug} href={`#${chapter.slug}`}>
              {chapter.menuTitle}<ArrowDown size={14} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
      <div className={styles.results}>
        {!results.length && <p className={styles.empty}>
          {de ? "Kein passender Eintrag. Versuche es mit „Etikett“, „Excel“ oder „Ausleihe“." : "No matching feature. Try “label”, “Excel” or “loan”."}
        </p>}
        {results.map(({ slug, menuTitle, description, matches, screenshot }, index) => {
          const path = marketingHref(locale, `/features/${slug}`);
          const links = matches.map(item => (
            <li key={item.id}>
              <a href={`${path}#${item.id}`}>
                <span>{item.title}<ArrowRight size={15} aria-hidden="true" /></span>
                {searching && <p>{item.copy}</p>}
              </a>
            </li>
          ));
          return (
            <section id={slug} className={styles.chapter} key={slug}>
              <Link href={path} className={styles.intro}>
                {!searching && <Image src={screenshot.src} width={screenshot.width ?? 1440}
                  height={screenshot.height ?? 960} alt="" sizes="(max-width: 640px) 90vw, 320px"
                  loading={index < 2 ? "eager" : "lazy"} className="site-product-frame" />}
                <div>
                  <h2>{menuTitle}<ArrowRight size={21} aria-hidden="true" /></h2>
                  {!searching && <p>{description}</p>}
                </div>
              </Link>
              {searching ? <ul className={styles.matches}>{links}</ul> : (
                <details>
                  <summary>{matches.length} {de ? "Themen" : "topics"}<ChevronDown size={16} aria-hidden="true" /></summary>
                  <ul className={styles.links}>{links}</ul>
                </details>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
