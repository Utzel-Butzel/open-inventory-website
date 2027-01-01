import {
  ArrowLeftRight, CalendarCheck, ClipboardList, FileSpreadsheet, Gauge, History,
  ListChecks, MapPin, PackageCheck, ScanLine, ShieldCheck, Timer, Users, Wrench,
} from "lucide-react";
import type { FeatureGroup } from "./features";
import type { MarketingLocale } from "@/lib/marketing-i18n";
import { stockCapture, type StockModule } from "./stock-modules";

type ModuleCopy = Omit<FeatureGroup, "slug" | "menuTitle" | "screenshot"> & {
  screenshot: Pick<FeatureGroup["screenshot"], "alt" | "caption">;
};

const copy: Record<StockModule["slug"], Record<MarketingLocale, ModuleCopy>> = {
  inventur: {
    de: {
      eyebrow: "08 · Inventur",
      title: "Inventur im Team",
      intro: "Öffnet dieselbe Inventur auf dem Handy oder im Browser. Ihr seht, welche Positionen noch offen sind und wo jemand nachzählen muss. Erst beim Abschluss ändert sich der Bestand.",
      description: "Inventur im Team mit Vollinventur, Stichproben, Zykluszählung, Blindzählung und Freigabe von Differenzen je Lagerplatz und Charge.",
      detailIntro: "Zählt gemeinsam an mehreren Lagerplätzen und prüft Differenzen vor der Buchung.",
      outcomes: ["Beim Blindzählen bleibt die Sollmenge im Zähldialog verborgen.", "Die Inventurleitung sieht, welche Abweichungen eine Freigabe brauchen."],
      screenshot: {
        alt: "Inventur in Fach K3 mit vier von fünf gezählten Positionen. Bei Charge KB-200-044 fehlen zwei Kabelbinder.",
        caption: "Werkstatt-Demo · Das Team hat 16 von 18 Kabelbindern gefunden. Die Freigabe steht aus.",
      },
      items: [
        { id: "umfang", icon: ClipboardList, title: "Umfang festlegen", copy: "Zähle alle aktiven Artikel, wähle eine Stichprobe oder prüfe nur fällige Inventurzyklen. Du kannst die Zählung auf einen Lagerplatz beschränken." },
        { id: "team", icon: Users, title: "Im Team arbeiten", copy: "Lege fest, wer mitzählt. Speichern zwei Personen dieselbe Position gleichzeitig, meldet die App den Konflikt. Die Leitung kann eine neue Zählung anstoßen." },
        { id: "scan", icon: ScanLine, title: "Am Regal scannen", copy: "Scanne das Etikett mit der Kamera. Lagerplatz, Charge und Restbestand ohne Charge erscheinen als getrennte Positionen." },
        { id: "blindzaehlung", icon: ListChecks, title: "Blind zählen", copy: "Blende die Sollmenge beim Zählen aus. Nach dem Speichern kann die Leitung das Ergebnis mit dem Soll vergleichen." },
        { id: "toleranzen", icon: ShieldCheck, title: "Toleranzen setzen", copy: "Gib Grenzen in Stück und Prozent vor. Überschreitet die Differenz eine davon, prüft die Leitung die Position vor dem Abschluss." },
        { id: "bericht", icon: FileSpreadsheet, title: "Ergebnis festhalten", copy: "Mit Exportrecht kannst du die Inventur als CSV weiterverarbeiten oder den Bericht über die Druckansicht als PDF sichern." },
      ],
      workflowTitle: "Zwei Kabelbinder fehlen",
      workflowIntro: "Nach dem Bau der Lastenräder zählt das Team Fach K3. Vier der fünf Positionen sind schon erfasst.",
      workflow: [
        { title: "Die richtige Packung auswählen", copy: "Kim scannt das Etikett, prüft die Chargennummer KB-200-044 und zählt 16 Kabelbinder. Im Bestand stehen 18." },
        { title: "Die Differenz prüfen", copy: "Kim hinterlässt einen Hinweis auf die Materialkiste am Prüfstand. Mira kann eine Nachzählung starten oder die bestätigte Abweichung freigeben." },
        { title: "Die Inventur abschließen", copy: "Sobald alle Positionen gezählt und geprüft sind, bucht die Leitung die Korrekturen gemeinsam. Hat sich der Sollbestand inzwischen geändert, stoppt der Abschluss." },
      ],
      example: {
        eyebrow: "Abgeschlossene Inventur · M4-Schrauben",
        title: "Von 128 auf 126 Stück",
        copy: "Bei der letzten Zykluszählung bestätigte die zweite Zählung den Fehlbestand. Die freigegebene Korrektur ist im Verlauf der betroffenen Charge zu sehen.",
        facts: [{ label: "Soll", value: "128 Stück" }, { label: "Gezählt", value: "126 Stück" }, { label: "Korrektur", value: "−2 Stück" }],
      },
      trustTitle: "Rechte und Abschluss",
      trustCopy: "Die Person, die die Inventur anlegt, übernimmt die Leitung.",
      trustPoints: ["Öffne die Inventur im Web unter Inventar oder auf iOS und Android unter Mehr.", "Für die gemeinsame Zählung brauchen alle Geräte eine Serververbindung.", "Eine Pause speichert den Fortschritt. Wer die Inventur abbricht, löst keine Bestandsbuchung aus."],
    },
    en: {
      eyebrow: "08 · Team stocktaking",
      title: "Count stock together",
      intro: "Open the same stocktake on a phone or in a browser. See which lines still need counting and which need a second look. Stock changes only when the lead closes the count.",
      description: "Run team stocktakes, spot checks and cycle counts. Count blind, compare quantities by location and lot, and review discrepancies before posting.",
      detailIntro: "Count across multiple locations and review discrepancies together before posting.",
      outcomes: ["Blind counts hide expected quantities during entry.", "The lead can filter the list to see which lines need approval."],
      screenshot: {
        alt: "Four of five lines counted in bin K3. The team found two fewer cable ties than expected in lot KB-200-044.",
        caption: "Workshop demo · The team counted 16 of 18 cable ties. The difference is awaiting approval.",
      },
      items: [
        { id: "umfang", icon: ClipboardList, title: "Choose what to count", copy: "Count all active items, pick a sample or include only items due for a cycle count. Narrow the scope to a single storage location." },
        { id: "team", icon: Users, title: "Share a count", copy: "Choose who can take part. If two people save the same line at once, the app flags the conflict. The lead can start a recount." },
        { id: "scan", icon: ScanLine, title: "Scan at the shelf", copy: "Use the camera to scan a label. Each location and lot has its own line, with unassigned quantities counted separately." },
        { id: "blindzaehlung", icon: ListChecks, title: "Count blind", copy: "Hide the expected quantity during entry. Once a line is saved, the lead can compare the result with the stock record." },
        { id: "toleranzen", icon: ShieldCheck, title: "Set tolerances", copy: "Set limits in units and as a percentage. A difference beyond either limit needs the lead’s approval before closing." },
        { id: "bericht", icon: FileSpreadsheet, title: "Keep a report", copy: "With export permission, download the stocktake as CSV for analysis or save the print view as a PDF." },
      ],
      workflowTitle: "Two cable ties are missing",
      workflowIntro: "The team checks bin K3 after building a batch of cargo bikes. Four of the five lines are already counted.",
      workflow: [
        { title: "Identify the pack", copy: "Kim scans the label, checks lot KB-200-044 and counts 16 cable ties. The stock record shows 18." },
        { title: "Investigate the difference", copy: "Kim leaves a note to check the box by the test bench. Mira can request a recount or approve the confirmed difference." },
        { title: "Close the stocktake", copy: "Once every line has been counted and reviewed, the lead posts the adjustments together. If the expected quantity has changed, the app stops the close." },
      ],
      example: {
        eyebrow: "Completed count · M4 screws",
        title: "From 128 screws to 126",
        copy: "A recount confirmed the shortage during the last cycle count. The approved adjustment appears in the history of the affected lot.",
        facts: [{ label: "Expected", value: "128 units" }, { label: "Counted", value: "126 units" }, { label: "Adjustment", value: "−2 units" }],
      },
      trustTitle: "Access and closing",
      trustCopy: "The person who starts the stocktake leads it.",
      trustPoints: ["Open Stocktakes under Inventory on the web or More on iOS and Android.", "Each device needs a server connection to share a count.", "Pausing saves your progress. Cancelling leaves stock unchanged."],
    },
  },
  chargenverwaltung: {
    de: {
      eyebrow: "09 · Chargenverwaltung",
      title: "Jede Charge verfolgen",
      intro: "Welche Lieferung läuft zuerst ab? Wer hat Teile daraus bekommen? Über die Chargennummer findest du Restmengen je Lagerplatz und siehst, an wen das Material ging.",
      description: "Chargenverwaltung für Mengenbestand. Verfolge Lieferanten, Mindesthaltbarkeit, Lagerplätze und Empfänger vom Wareneingang bis zum Rückruf.",
      detailIntro: "Eine Artikelnummer kann mehrere Lieferungen mit unterschiedlichen Preisen und Fristen umfassen.",
      outcomes: ["Die Liste zeigt das früheste Ablaufdatum zuerst.", "Bei einem Rückruf findest du die Ausgaben der betroffenen Charge."],
      screenshot: {
        alt: "Fünf Chargen in Fach K3 mit Lieferanten, Restmengen, farbigen Ablaufdaten und Hinweisen zur Mindestmenge.",
        caption: "Werkstatt-Demo · In Fach K3 verteilen sich 34 Kabelbinder auf drei Chargen und 126 Schrauben auf zwei.",
      },
      items: [
        { id: "wareneingang", icon: PackageCheck, title: "Lieferung erfassen", copy: "Erfasse Chargennummer, Lieferant, Stückpreis und Ablaufdatum beim Wareneingang. Bereits gebuchte Mengen kannst du nachträglich zuordnen." },
        { id: "orte", icon: MapPin, title: "Restmengen finden", copy: "Verteile eine Charge auf mehrere Lagerplätze. Beim Öffnen der Charge siehst du, wie viel an jedem Ort liegt." },
        { id: "ablauf", icon: Timer, title: "Fristen beachten", copy: "Filtere nach abgelaufenen Chargen oder solchen, die in den nächsten 30 Tagen ablaufen. Die App kennzeichnet auch unterschrittene Mindestmengen." },
        { id: "buchung", icon: ArrowLeftRight, title: "Material buchen", copy: "Wähle die Charge für eine Ausgabe, Umlagerung oder Ausschussbuchung. Bei einer abgelaufenen Charge verlangt die Oberfläche eine Bestätigung." },
        { id: "rueckruf", icon: History, title: "Ausgaben nachverfolgen", copy: "Trage bei der Ausgabe das Projekt oder den Empfänger ein. So lässt sich später im Verlauf nachsehen, wo Teile aus der Lieferung verbaut wurden." },
        { id: "bericht", icon: FileSpreadsheet, title: "Verlauf weitergeben", copy: "Öffne die betroffene Charge und exportiere ihren Bericht mit den nötigen Rechten als CSV oder PDF." },
      ],
      workflowTitle: "Eine Lieferung wird zurückgerufen",
      workflowIntro: "Angenommen, Nordkabel meldet ein Problem mit KB-200-044. In Fach K3 liegen drei Packungen desselben Artikels.",
      workflow: [
        { title: "Chargennummer suchen", copy: "Suche nach KB-200-044 und vergleiche die Nummer mit dem Etikett. So grenzt du die Lieferung auf eine der drei Chargen ein." },
        { title: "Lagerplätze prüfen", copy: "Für diese Charge sind in Fach K3 noch 18 Stück gebucht. Prüfe den tatsächlichen Bestand und lege die betroffenen Teile getrennt ab." },
        { title: "Das Projekt ermitteln", copy: "Im Verlauf steht, dass 28 Kabelbinder für die Kabelbäume der Lastenräder ausgegeben wurden. Das Team weiß, welche Baugruppe es überprüfen muss." },
      ],
      example: {
        eyebrow: "Beispiel · Kabelbinder in Fach K3",
        title: "Drei Packungen mit unterschiedlichen Fristen",
        copy: "Die erste Charge ist abgelaufen. Die zweite läuft demnächst ab. Bei der jüngsten Lieferung liegt die Restmenge schon unter dem festgelegten Minimum.",
        facts: [{ label: "KB-200-031", value: "8 Stück" }, { label: "KB-200-044", value: "18 Stück" }, { label: "KB-200-058", value: "8 Stück" }],
      },
      trustTitle: "Chargen im Lager einführen",
      trustCopy: "Beginne mit einer Lieferung oder ordne vorhandene Mengen zu.",
      trustPoints: ["Chargen gehören zu Artikeln mit Mengenbestand. Für Geräte mit Seriennummern verwendest du die Einzelverwaltung.", "Eine Chargennummer ist pro Artikel eindeutig. Jede Auslieferung kannst du mit einem Empfänger oder Projekt verknüpfen.", "Auf iOS und Android öffnest du die Chargen direkt am Artikel oder über Mehr."],
    },
    en: {
      eyebrow: "09 · Lot tracking",
      title: "Trace each lot",
      intro: "Which delivery expires first? Who received parts from it? Look up the lot number to see what remains at each location and where the rest went.",
      description: "Track batches and lots by supplier, expiry date, location and recipient. Trace a delivery from receipt to issue and identify affected stock in a recall.",
      detailIntro: "One item can have several deliveries with different costs and expiry dates.",
      outcomes: ["Lots with the earliest expiry dates appear first.", "During a recall, look up issues from the affected lot."],
      screenshot: {
        alt: "Five lots in bin K3 with suppliers, remaining quantities, expiry dates and low stock warnings.",
        caption: "Workshop demo · Bin K3 holds 34 cable ties across three lots and 126 screws across two.",
      },
      items: [
        { id: "wareneingang", icon: PackageCheck, title: "Receive a delivery", copy: "Record the lot number, supplier, unit cost and expiry date on receipt. You can also assign stock that is already on the shelf." },
        { id: "orte", icon: MapPin, title: "Locate remaining stock", copy: "Split a lot across multiple storage locations. Open the lot to see the balance at each one." },
        { id: "ablauf", icon: Timer, title: "Check expiry dates", copy: "Filter for expired lots or those due to expire in the next 30 days. The list also flags quantities below their minimum." },
        { id: "buchung", icon: ArrowLeftRight, title: "Move material", copy: "Select the lot when issuing, transferring or scrapping stock. The app asks for confirmation if the lot has expired." },
        { id: "rueckruf", icon: History, title: "Trace issues", copy: "Record the project or recipient when issuing parts. The history shows which projects received material from a delivery." },
        { id: "bericht", icon: FileSpreadsheet, title: "Share a lot report", copy: "Open the affected lot. With export permission you can share its report as a CSV or PDF." },
      ],
      workflowTitle: "A supplier recalls a lot",
      workflowIntro: "Suppose Nordkabel reports a problem with lot KB-200-044. Bin K3 contains three packs of the same item.",
      workflow: [
        { title: "Look up the lot", copy: "Search for KB-200-044 and match the number on the label. This identifies the affected delivery among the three packs." },
        { title: "Check the shelf", copy: "The record shows 18 units from this lot in bin K3. Check what is physically there and set the affected parts aside." },
        { title: "Find the project", copy: "The history shows 28 cable ties issued for the cargo bike wiring harnesses. The team knows which assembly to inspect." },
      ],
      example: {
        eyebrow: "Example · Cable ties in bin K3",
        title: "Three packs with different expiry dates",
        copy: "The first lot has expired. The second expires soon. The newest delivery is already below its minimum quantity.",
        facts: [{ label: "KB-200-031", value: "8 units" }, { label: "KB-200-044", value: "18 units" }, { label: "KB-200-058", value: "8 units" }],
      },
      trustTitle: "Introduce lot tracking",
      trustCopy: "Start with an incoming delivery or assign existing stock.",
      trustPoints: ["Use lots for items tracked by quantity. Use individual units for serialised equipment.", "Lot numbers are unique within each item. Record a recipient or project on each issue.", "On iOS and Android, open Lots from the item or from More."],
    },
  },
  "wartung-pruefungen": {
    de: {
      eyebrow: "10 · Wartung & Prüfungen",
      title: "Wann muss das Gerät zur Prüfung?",
      intro: "Plane Wartungen nach Datum oder Betriebsstunden. Bei einem Mangel sperrt die App die Ausgabe und dokumentiert Reparatur und Nachprüfung im Gerätelogbuch.",
      description: "Wartung und Prüfungen für Geräte planen, Checklisten abarbeiten und Mängel, Reparaturkosten und Nachprüfungen im Gerätelogbuch dokumentieren.",
      detailIntro: "Ein Prüfplan verbindet die Frist mit einer Checkliste und einem zuständigen Team.",
      outcomes: ["Bei zwei Grenzwerten entscheidet der zuerst erreichte.", "Ein durchgefallenes Gerät bleibt bis zur bestandenen Nachprüfung gesperrt."],
      screenshot: {
        alt: "Vier Prüfpläne mit einem Multimeter in Reparatur und einem fälligen Akkuschrauber mit 423 von 420 Betriebsstunden.",
        caption: "Werkstatt-Demo · Der erste Schrauber hat sein Wartungsintervall um drei Stunden überschritten. Der zweite hat noch 100 Stunden Zeit.",
      },
      items: [
        { id: "checklisten", icon: ClipboardList, title: "Checklisten vorbereiten", copy: "Lege für jede Prüfart eine Vorlage mit Prüfpunkten und Intervall an. Verknüpfe sie mit einem Artikel oder einem einzelnen Gerät." },
        { id: "betriebsstunden", icon: Gauge, title: "Nutzung berücksichtigen", copy: "Ergänze die Frist in Tagen um Betriebsstunden, Kilometer oder Zyklen. Trage den aktuellen Zählerstand beim Gerät ein." },
        { id: "pruefung", icon: CalendarCheck, title: "Fällige Aufgaben finden", copy: "Filtere nach fälligen Prüfungen oder offenen Reparaturen. Unter „Meine Aufgaben“ findest du die Pläne, die deiner E-Mail-Adresse zugewiesen sind." },
        { id: "reparatur", icon: Wrench, title: "Mängel beheben", copy: "Eine fehlgeschlagene Prüfung eröffnet einen Reparaturvorgang. Dokumentiere die Arbeiten und prüfe das Gerät erneut, bevor du es wieder ausgibst." },
        { id: "kosten", icon: History, title: "Kosten nachvollziehen", copy: "Im Gerätelogbuch stehen Prüfergebnisse, Messwerte, Reparaturnotizen und Kosten. Der Prüfplan summiert die Beträge." },
        { id: "import", icon: FileSpreadsheet, title: "Prüfdaten übernehmen", copy: "Importiere den letzten Prüfnachweis je Gerät aus einer CSV-Datei. Prüfe in der Vorschau, welche Geräte zugeordnet sind und welche gesperrt würden." },
      ],
      workflowTitle: "Die Lötstation fällt aus",
      workflowIntro: "Am Arbeitsplatz E1 schaltet sich eine Station sporadisch ab. Das Logbuch zeigt den Weg vom ersten Befund bis zur Freigabe.",
      workflow: [
        { title: "Den Fehler festhalten", copy: "Bei der Funktionskontrolle bricht die Spannung unter Last ein. Das Prüfteam dokumentiert den Mangel. Die Ausgabe ist gesperrt." },
        { title: "Das Netzteil austauschen", copy: "Der Werkstattservice erfasst den Austausch und 39,50 € Kosten. Die Station wartet jetzt auf die Nachprüfung." },
        { title: "Die Funktion erneut prüfen", copy: "Die Spannung bleibt stabil, der Prüfpunkt erreicht 350 °C. Nach der bestandenen Prüfung für 15 € sind alle drei Stationen wieder verfügbar." },
      ],
      example: {
        eyebrow: "Offener Mangel · Digitalmultimeter",
        title: "9,82 Volt statt 10,00 Volt",
        copy: "Das Multimeter DMM-TRMS-01 weicht bei der Vergleichsmessung ab. Das Team hat die Kalibrierung beauftragt. Bis zur bestandenen Nachprüfung bleibt dieses Gerät gesperrt.",
        facts: [{ label: "Referenz", value: "10,00 V" }, { label: "Messwert", value: "9,82 V" }, { label: "Ausgabe", value: "Gesperrt" }],
      },
      trustTitle: "Prüfungen im Team organisieren",
      trustCopy: "Lege fest, wer die Prüfung am Gerät übernimmt.",
      trustPoints: ["Auf iOS und Android kannst du Geräte scannen und die Checkliste vor Ort ausfüllen.", "Bei Seriennummern gilt die Sperre für das betroffene Exemplar. Bei Mengenbestand umfasst sie den gesamten Artikel.", "Eine bestandene Nachprüfung hebt die Sperre dieses Plans auf. Andere offene Mängel blockieren die Ausgabe weiterhin."],
    },
    en: {
      eyebrow: "10 · Maintenance & inspections",
      title: "When is the next service due?",
      intro: "Schedule maintenance by date or operating hours. If a device fails inspection, the app blocks checkout. Follow the repair and retest in the device log.",
      description: "Schedule equipment maintenance and inspections, work through checklists and log faults, repair costs and retests for each device.",
      detailIntro: "An inspection plan brings the interval, checklist and assigned team together.",
      outcomes: ["When two limits apply, the first one reached determines when service is due.", "A failed device stays on hold until it passes a retest."],
      screenshot: {
        alt: "Four inspection plans showing a multimeter under repair and a drill due for service after 423 hours against a 420-hour limit.",
        caption: "Workshop demo · One drill is three hours overdue for service. The second has 100 hours left.",
      },
      items: [
        { id: "checklisten", icon: ClipboardList, title: "Prepare checklists", copy: "Create a template with checks and an interval for each inspection type. Assign it to an item or an individual device." },
        { id: "betriebsstunden", icon: Gauge, title: "Account for use", copy: "Add an operating hour, mileage or cycle limit to the interval in days. Enter the current meter reading on the device record." },
        { id: "pruefung", icon: CalendarCheck, title: "Find work due", copy: "Filter for inspections due or repairs still open. My tasks shows the plans assigned to your email address." },
        { id: "reparatur", icon: Wrench, title: "Resolve a fault", copy: "A failed inspection opens a repair. Record the work and retest the equipment before issuing it again." },
        { id: "kosten", icon: History, title: "Review costs", copy: "The device log holds results, readings, repair notes and costs. The plan totals the charges." },
        { id: "import", icon: FileSpreadsheet, title: "Import inspection records", copy: "Import the latest result for each device from a CSV file. Preview the matches and see which devices would be put on hold before confirming." },
      ],
      workflowTitle: "A soldering station cuts out",
      workflowIntro: "A station at bench E1 keeps switching off. Its log shows what happened between the initial fault and its return to service.",
      workflow: [
        { title: "Log the fault", copy: "The voltage drops under load during a functional check. The inspector records the failure and the app blocks checkout." },
        { title: "Replace the power supply", copy: "The technician records the replacement and its €39.50 cost. The station is now awaiting a retest." },
        { title: "Test the station again", copy: "The voltage holds and the test point reaches 350 °C. The station passes its €15 retest and all three stations are available again." },
      ],
      example: {
        eyebrow: "Open fault · Digital multimeter",
        title: "A 10.00 V reference reads 9.82 V",
        copy: "Multimeter DMM-TRMS-01 failed its reference check. The team has requested calibration. The device remains on hold until it passes a retest.",
        facts: [{ label: "Reference", value: "10.00 V" }, { label: "Reading", value: "9.82 V" }, { label: "Checkout", value: "Blocked" }],
      },
      trustTitle: "Organise inspections",
      trustCopy: "Assign each inspection to the responsible person.",
      trustPoints: ["On iOS and Android, scan the equipment and complete the checklist on site.", "For serialised equipment, only the affected unit is blocked. For quantity stock, the hold applies to the whole item.", "Passing a retest clears the hold for that plan. Other open faults still prevent checkout."],
    },
  },
};

export function stockFeature(stockModule: StockModule, locale: MarketingLocale): FeatureGroup {
  const content = copy[stockModule.slug][locale];
  return {
    ...content,
    slug: stockModule.slug,
    menuTitle: stockModule.title[locale],
    screenshot: {
      ...content.screenshot,
      ...stockCapture(stockModule.area, locale),
    },
  };
}
