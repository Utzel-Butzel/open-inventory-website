import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  MarketingFooter,
  MarketingHeader,
} from "@/components/marketing/site-chrome";
import { ArticleProductCapture } from "@/components/marketing/article-product-capture";
import {
  marketingHref,
  marketingOgLocale,
  marketingPathAlternates,
} from "@/lib/marketing-i18n";
import { getMarketingLocale } from "@/lib/marketing-locale";

import { articles, getArticle } from "../articles";
import { englishArticles, getEnglishArticle } from "../articles.en";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getMarketingLocale();
  const article = locale === "de"
    ? getArticle(slug)
    : getEnglishArticle(slug);

  if (!article) return {};

  const path = `/blog/${article.slug}`;

  return {
    title: { absolute: `${article.title} — Open Inventory` },
    description: article.description,
    alternates: marketingPathAlternates(locale, path),
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      url: marketingHref(locale, path),
      ...marketingOgLocale(locale),
      publishedTime: article.publishedAt,
      authors: ["Open Inventory"],
      images: [
        {
          url: article.cover.src,
          width: article.cover.width,
          height: article.cover.height,
          alt: article.cover.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.cover.src],
    },
  };
}

function InlineCode({ text }: { text: string }) {
  return text.split(/(`[^`]+`)/g).map((part, index) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code
        key={`${part}-${index}`}
        className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[0.88em] text-foreground"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    ),
  );
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const locale = await getMarketingLocale();
  const article = locale === "de"
    ? getArticle(slug)
    : getEnglishArticle(slug);

  if (!article) notFound();

  const de = locale === "de";
  const list = de ? articles : englishArticles;
  const next = list[(list.indexOf(article) + 1) % list.length];
  const href = (path: string) => marketingHref(locale, path);

  return (
    <>
      <MarketingHeader />
      <main id="main-content" className="site-shell">
        <article className="[overflow-wrap:anywhere]">
          <header className="pt-8 pb-12 sm:pb-16">
            <Link href={href("/blog")} className="site-link"><ArrowLeft aria-hidden="true" />{de ? "Alle Artikel" : "All articles"}</Link>
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
              <div>
                <h1 className="site-title lg:!text-[clamp(42px,4vw,55px)]">{article.title}</h1>
                <p className="mt-6 max-w-[60ch] text-lg leading-8 text-muted-strong">{article.excerpt}</p>
                <p className="mt-5 text-sm text-muted">
                  {article.category} · <time dateTime={article.publishedAt}>{article.publishedLabel}</time> · {article.readingTime}
                </p>
              </div>
              <ArticleProductCapture slug={article.slug} locale={locale} />
            </div>
          </header>

          <div className="grid gap-10 border-t border-border py-12 lg:grid-cols-[240px_minmax(0,720px)] lg:justify-between lg:pr-[5%]">
            <nav aria-label={de ? "Inhaltsverzeichnis" : "Table of contents"} className="hidden self-start lg:sticky lg:top-28 lg:grid lg:gap-1">
              {article.sections.map(section => (
                <a key={section.id} href={"#" + section.id} className="rounded-lg px-3 py-2 text-sm font-medium leading-6 text-muted-strong hover:bg-brand-soft hover:text-brand">{section.title}</a>
              ))}
            </nav>
            <div className="min-w-0 text-[17px] leading-[1.8] text-muted-strong">
              <ul className="list-disc space-y-3 pl-5">
                {article.takeaways.map(text => <li key={text}><InlineCode text={text} /></li>)}
              </ul>
              {article.sections.map(section => (
                <section key={section.id} id={section.id} className="mt-12 scroll-mt-28 space-y-6">
                  <h2 className="text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl">{section.title}</h2>
                  {section.paragraphs?.map(text => <p key={text}><InlineCode text={text} /></p>)}
                  {section.steps && (
                    <ol className="site-steps text-foreground">
                      {section.steps.map(step => (
                        <li key={step.title}>
                          <h3><InlineCode text={step.title} /></h3>
                          <p><InlineCode text={step.body} /></p>
                        </li>
                      ))}
                    </ol>
                  )}
                  {section.bullets && (
                    <ul className="list-disc space-y-3 pl-5">
                      {section.bullets.map(text => <li key={text}><InlineCode text={text} /></li>)}
                    </ul>
                  )}
                  {section.note && (
                    <aside className="border-y border-border py-5 text-base">
                      <h3 className={section.note.tone === "warning" ? "font-semibold text-warning" : "font-semibold text-foreground"}>{section.note.title}</h3>
                      <p className="mt-1"><InlineCode text={section.note.body} /></p>
                    </aside>
                  )}
                </section>
              ))}
              <section className="mt-14">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">{de ? "Weiterführende Links" : "Further reading"}</h2>
                <dl className="mt-5 divide-y divide-border text-base">
                  {article.relatedLinks.map(link => (
                    <div className="py-3" key={link.href}>
                      <dt><a href={link.external ? link.href : href(link.href)} className="site-link">{link.label}</a></dt>
                      <dd>{link.description}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          </div>
        </article>
        <Link href={href("/blog/" + next.slug)} className="flex items-center justify-between gap-6 border-t border-border py-10 text-xl font-semibold hover:text-brand">
          {next.title}<ArrowRight className="shrink-0" aria-hidden="true" />
        </Link>
      </main>
      <MarketingFooter />
    </>
  );
}
