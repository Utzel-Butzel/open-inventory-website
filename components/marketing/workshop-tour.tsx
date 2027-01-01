"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { marketingHref, type MarketingLocale } from "@/lib/marketing-i18n";
import { ProductCapture } from "./product-capture";
import { StockWalkthrough } from "./stock-walkthrough";
import styles from "./workshop-tour.module.css";

export function WorkshopTour({ locale }: { locale: MarketingLocale }) {
  const de = locale === "de";
  const [active, setActive] = useState(0);
  const steps = [
    {
      slug: "erfassen",
      title: de ? "Inventar erfassen" : "Catalogue your equipment",
      copy: de
        ? "Fotografiere die Werkzeuge aus einem Regal nacheinander. Den Lagerort trägst du einmal für die ganze Serie ein. Auf Wunsch schlägt die KI Namen und Beschreibungen vor."
        : "Photograph the tools on a shelf one by one. Set the location once for the whole batch. Optional AI can suggest names and descriptions for you to review.",
      link: de ? "Zur Fotoerfassung" : "Explore photo capture",
      visual: <ProductCapture locale={locale} src={`/marketing/screenshots/web-workshop-${locale}.png`} width={1280} height={870}
        alt={de ? "Inventarkarten für Multimeter, Akku-Bohrschrauber und Kabelbinder mit Status, Menge und Standort" : "Inventory cards for the multimeter, cordless drill and cable ties with status, quantity and location"}
        caption={de ? "Werkstatt Nord · Das Multimeter ist in Wartung. In Fach K3 liegen noch 34 Kabelbinder." : "Workshop demo · The multimeter is in for service. There are 34 cable ties left in bin K3."} />,
    },
    {
      slug: "bestand-ausleihe",
      title: de ? "Ausleihe und Verbrauch" : "Track loans and supplies",
      copy: de
        ? "Ein Bohrschrauber ist für das Lastenradprojekt im Einsatz. Von 200 Schrauben sind noch 126 da. Im Verlauf siehst du, welches Gerät zurückkommen soll und wie viel Material verbraucht wurde."
        : "One drill is out on the cargo bike project. Of the original 200 screws, 126 remain. The history shows which drill is due back and how many screws the team used.",
      link: de ? "Zu Bestand und Ausleihe" : "Explore stock and loans",
      visual: <><StockWalkthrough locale={locale} /><p className="mt-3 text-xs leading-5 text-muted">
        {de ? "Bildschirmaufnahme aus der Werkstatt-Demo · 18 Sekunden bei doppelter Geschwindigkeit" : "Workshop demo in German · 18 seconds at double speed"}
      </p></>,
    },
    {
      slug: "orte-raeume",
      title: de ? "Geräte im Raum finden" : "Locate equipment in a room",
      copy: de
        ? "Meist reichen Raum und Regal als Ortsangabe. Für größere Werkstätten kannst du mit einem LiDAR-iPhone den Raum scannen und Geräte im 3D-Modell markieren."
        : "A room and shelf often tell you enough. For a larger workshop, scan the space with a LiDAR-equipped iPhone and mark each tool in the 3D model.",
      link: de ? "Zu Karten und 3D-Räumen" : "Explore maps and 3D rooms",
      visual: <ProductCapture locale={locale} src={`/marketing/screenshots/web-room-${locale}.png`} width={1590} height={922}
        alt={de ? "Zwei markierte Arbeitsplätze im 3D-Modell der Werkstatt" : "Two marked workstations in the 3D workshop model"}
        caption={de ? "Werkbank E1 · Die Lötstation steht am Fenster, das Multimeter am vorderen Tisch." : "Workbench E1 · The soldering station is by the window. The multimeter is on the front table."} />,
    },
    {
      slug: "raumbuchung",
      title: de ? "Räume buchen" : "Book a room",
      copy: de
        ? "Suche für den nächsten Workshop einen freien Raum mit passender Ausstattung. Reserviere ihn einmalig oder als Serie. Ein E-Paper-Schild an der Tür zeigt, wann er wieder frei wird."
        : "Find an available room with the equipment you need for a workshop. Make a single or recurring booking. An e-paper sign at the door shows when the room will be free again.",
      link: de ? "Zur Raumbuchung" : "Explore room booking",
      visual: <ProductCapture locale={locale} src="/marketing/paperlesspaper/room-overview.png" width={800} height={480}
        alt={de ? "Übersicht freier und belegter Räume auf einem Paperless Paper Display" : "Paperless Paper display of free and occupied rooms in German"}
        caption={de ? "Paperless Paper · Die Raumübersicht zeigt die Belegung beim letzten Abruf." : "Paperless Paper · Room availability at the last refresh, with German demo data."} />,
    },
  ];

  return (
    <section className={`site-section ${styles.section}`} id="feature-explorer" aria-labelledby="tour-heading">
      <div className="site-shell">
        <div className={styles.heading}>
          <h2 className="site-heading" id="tour-heading">{de ? "Ein Blick in die Werkstatt" : "Inside the workshop"}</h2>
          <Link className="site-link" href={marketingHref(locale, "/features")}>
            {de ? "Alle Funktionen" : "All features"}<ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.steps}>
          {steps.map((step, index) => {
            const selected = index === active;
            const Icon = selected ? Minus : Plus;
            return (
              <div key={step.slug} className={styles.step} id={index === 0 ? "ki-werkzeuge" : undefined}>
                <h3>
                  <button type="button" aria-expanded={selected} aria-disabled={selected}
                    aria-controls={`tour-${step.slug}`} onClick={(event) => {
                      if (selected) return;
                      const button = event.currentTarget;
                      setActive(index);
                      requestAnimationFrame(() => {
                        if (button.getBoundingClientRect().top < 84) button.scrollIntoView({ block: "start" });
                      });
                    }}>
                    {step.title}<Icon aria-hidden="true" />
                  </button>
                </h3>
                <div hidden={!selected} id={`tour-${step.slug}`}>
                  <p>{step.copy}</p>
                  <Link href={marketingHref(locale, `/features/${step.slug}`)} className="site-link">
                    {step.link}<ArrowRight aria-hidden="true" />
                  </Link>
                  {selected && <div className={styles.visual}>{step.visual}</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
