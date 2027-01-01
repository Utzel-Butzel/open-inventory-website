"use client";

import Image from "next/image";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { MarketingLocale } from "@/lib/marketing-i18n";

type Capture = {
  locale: MarketingLocale;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  eager?: boolean;
  sizes?: string;
  desktopOnly?: boolean;
};

export function ProductCapture({ locale, src, width, height, alt, caption, eager, sizes, desktopOnly }: Capture) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [loadOriginal, setLoadOriginal] = useState(false);
  const title = useId();
  const de = locale === "de";
  const enlarge = de ? "Bild vergrößern" : "Enlarge image";

  return (
    <figure className="min-w-0">
      <a
        href={src}
        aria-label={`${enlarge} · ${alt}`}
        aria-haspopup="dialog"
        className="site-product-frame group relative block cursor-zoom-in"
        onClick={(event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
          event.preventDefault();
          setLoadOriginal(true);
          dialog.current.showModal();
        }}
      >
        <picture>
          {desktopOnly && <source media="(max-width: 639px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" />}
          <Image src={src} width={width} height={height} alt={alt}
            loading={eager ? "eager" : "lazy"}
            sizes={sizes ?? "(max-width: 899px) 94vw, (max-width: 1280px) 58vw, 710px"}
            className="block h-auto w-full" />
        </picture>
        <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-md border border-black/10 bg-white/95 text-zinc-800 shadow-sm transition-colors group-hover:text-brand-solid">
          <Maximize2 className="size-4" aria-hidden="true" />
        </span>
      </a>
      <figcaption className="mt-3 text-xs leading-5 text-muted">{caption}</figcaption>
      <dialog ref={dialog} aria-labelledby={title}
        className="fixed inset-0 m-auto max-h-[95dvh] w-fit max-w-[96vw] overscroll-contain rounded-lg bg-surface text-foreground shadow-xl backdrop:bg-black/70"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="flex items-center justify-between gap-4 px-4 py-2">
          <p className="text-sm leading-5" id={title}>{caption}</p>
          <button type="button" className="grid size-10 shrink-0 place-items-center rounded-md hover:bg-surface-muted"
            aria-label={de ? "Bild schließen" : "Close image"} onClick={() => dialog.current?.close()}>
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="max-h-[70dvh] overflow-auto border-y border-border">
          {loadOriginal && <Image unoptimized loading="eager" src={src} width={width} height={height} alt={alt}
            className="block h-auto w-auto max-w-[max(900px,94vw)]" />}
        </div>
        <a className="site-link mx-4 my-3" href={src} target="_blank" rel="noreferrer">
          {de ? "Originalgröße öffnen" : "Open full size"}<ArrowUpRight aria-hidden="true" />
        </a>
      </dialog>
    </figure>
  );
}
