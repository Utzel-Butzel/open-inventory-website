"use client";

import {
  BellRing,
  Boxes,
  Camera,
  ClipboardCheck,
  ClipboardList,
  ContactRound,
  Factory,
  History,
  Users,
  PackageCheck,
  PackageOpen,
  QrCode,
  ScanLine,
  ShoppingCart,
  Store,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import {
  marketingHref,
  type MarketingLocale,
} from "@/lib/marketing-i18n";

type FlowNodeId =
  | "capture"
  | "demand"
  | "commerce"
  | "resource"
  | "variants"
  | "context"
  | "purchase"
  | "requests"
  | "loans"
  | "sales"
  | "assembly"
  | "scans"
  | "stock"
  | "movements"
  | "units"
  | "counts"
  | "alerts"
  | "integrations"
  | "audit";

type ScenarioId = "all" | "procure" | "operate" | "sell" | "build" | "audit";

type FlowNode = {
  id: FlowNodeId;
  phase: number;
  row: number;
  de: string;
  en: string;
  href: string;
  icon: LucideIcon;
};

const nodes: FlowNode[] = [
  { id: "capture", phase: 0, row: 0, de: "Fotoerfassung", en: "Photo capture", href: "/features/erfassen#serie", icon: Camera },
  { id: "demand", phase: 0, row: 2, de: "Materialbedarf", en: "Supply needs", href: "/features/bestand-ausleihe#prognose", icon: ClipboardList },
  { id: "commerce", phase: 0, row: 4, de: "Shopbestellung", en: "Shop order", href: "/features/labels-api#woocommerce", icon: Store },
  { id: "resource", phase: 1, row: 0, de: "Inventareintrag", en: "Inventory record", href: "/features/strukturieren#felder", icon: PackageOpen },
  { id: "variants", phase: 1, row: 2, de: "Varianten", en: "Variants", href: "/features/strukturieren#varianten", icon: Boxes },
  { id: "context", phase: 1, row: 4, de: "Kontakte", en: "Contacts", href: "/features/strukturieren#kontakte", icon: Users },
  { id: "purchase", phase: 2, row: 0, de: "Einkauf und Wareneingang", en: "Purchasing and receiving", href: "/features/bestand-ausleihe#bestellungen", icon: ShoppingCart },
  { id: "requests", phase: 2, row: 1, de: "Reservierung", en: "Reservation", href: "/features/bestand-ausleihe#reservierungen", icon: ClipboardCheck },
  { id: "loans", phase: 2, row: 2, de: "Ausleihe und Rückgabe", en: "Loans and returns", href: "/features/bestand-ausleihe#ausleihe", icon: ContactRound },
  { id: "sales", phase: 2, row: 3, de: "Verkauf und Versand", en: "Sales and shipping", href: "/features/bestand-ausleihe#versand", icon: PackageCheck },
  { id: "assembly", phase: 2, row: 4, de: "Montage", en: "Assembly", href: "/features/bestand-ausleihe#stuecklisten", icon: Factory },
  { id: "scans", phase: 2, row: 5, de: "Etikett scannen", en: "Scan a label", href: "/features/labels-api#scan-aktionen", icon: QrCode },
  { id: "stock", phase: 3, row: 0, de: "Bestand je Ort", en: "Stock by location", href: "/features/bestand-ausleihe#lagerort", icon: PackageCheck },
  { id: "movements", phase: 3, row: 2, de: "Buchungen", en: "Stock movements", href: "/features/bestand-ausleihe#verlauf", icon: History },
  { id: "units", phase: 3, row: 4, de: "Einzelgeräte", en: "Individual units", href: "/features/bestand-ausleihe#einzelgeraete", icon: Boxes },
  { id: "counts", phase: 4, row: 0, de: "Inventur", en: "Stocktaking", href: "/features/inventur#toleranzen", icon: ScanLine },
  { id: "alerts", phase: 4, row: 2, de: "Nachbestellung", en: "Reordering", href: "/features/bestand-ausleihe#prognose", icon: BellRing },
  { id: "integrations", phase: 4, row: 4, de: "API und Webhooks", en: "API and webhooks", href: "/features/labels-api#api", icon: Webhook },
  { id: "audit", phase: 4, row: 5, de: "Benachrichtigungen", en: "Notifications", href: "/features/betrieb-sicherheit#benachrichtigungen", icon: BellRing },
];

type FlowEdge = {
  from: FlowNodeId;
  to: FlowNodeId;
};

const phases = {
  de: ["Anlass", "Inventardaten", "Vorgang", "Bestand", "Nachverfolgung"],
  en: ["Starting point", "Records", "Action", "Stock", "Follow-up"],
};

type Scenario = {
  id: ScenarioId;
  de: [string, string];
  en: [string, string];
  nodes: FlowNodeId[];
};

const scenarios: Scenario[] = [
  {
    id: "all",
    de: ["Alle Abläufe", "Wähle einen Ablauf aus oder öffne eine Funktion, um die einzelnen Schritte nachzulesen."],
    en: ["All workflows", "Choose a workflow or open any feature to read how it works."],
    nodes: [],
  },
  {
    id: "procure",
    de: ["Einkauf", "Von 100 bestellten Schrauben kommen 60 an. Du buchst die Lieferung ein, die übrigen 40 bleiben offen."],
    en: ["Purchasing", "Only 60 of the 100 screws you ordered arrive. Receive those 60 and leave the other 40 on the order."],
    nodes: ["demand", "resource", "context", "purchase", "stock", "movements", "alerts"],
  },
  {
    id: "operate",
    de: ["Ausleihe", "Das Team gibt zwei Messgeräte aus. Kommt eines zurück, siehst du an der Seriennummer, welches noch fehlt."],
    en: ["Loans", "Your team lends out two meters. When one comes back, the serial number tells you which one is still out."],
    nodes: ["capture", "resource", "context", "requests", "loans", "scans", "stock", "movements", "units", "audit"],
  },
  {
    id: "sell",
    de: ["Verkauf", "Ein Auftrag geht in zwei Paketen in den Versand. Du ordnest die Artikel zu und hinterlegst beide Sendungsnummern."],
    en: ["Sales", "An order ships in two parcels. Assign the items to each parcel and save both tracking numbers."],
    nodes: ["commerce", "resource", "variants", "context", "sales", "stock", "movements", "integrations"],
  },
  {
    id: "build",
    de: ["Montage", "Für fünf Baugruppen brauchst du je vier Schrauben. Bei der Montage gehen 20 Schrauben vom Bestand ab."],
    en: ["Assembly", "Five assemblies need four screws each. Building them takes 20 screws out of stock."],
    nodes: ["resource", "variants", "assembly", "scans", "stock", "movements"],
  },
  {
    id: "audit",
    de: ["Inventur", "In Fach K3 liegen 16 Kabelbinder. Im Bestand stehen 18. Nach der Prüfung bucht die Inventurleitung die Differenz."],
    en: ["Stocktaking", "You count 16 cable ties in bin K3. The records show 18. The lead reviews the difference and posts the adjustment."],
    nodes: ["resource", "scans", "stock", "movements", "units", "counts"],
  },
];

const edges: FlowEdge[] = [
  { from: "capture", to: "resource" },
  { from: "capture", to: "context" },
  { from: "demand", to: "purchase" },
  { from: "demand", to: "requests" },
  { from: "commerce", to: "resource" },
  { from: "commerce", to: "sales" },
  { from: "resource", to: "purchase" },
  { from: "resource", to: "requests" },
  { from: "resource", to: "loans" },
  { from: "resource", to: "sales" },
  { from: "resource", to: "assembly" },
  { from: "variants", to: "sales" },
  { from: "variants", to: "assembly" },
  { from: "context", to: "purchase" },
  { from: "context", to: "requests" },
  { from: "context", to: "loans" },
  { from: "context", to: "sales" },
  { from: "purchase", to: "stock" },
  { from: "purchase", to: "movements" },
  { from: "requests", to: "stock" },
  { from: "loans", to: "units" },
  { from: "loans", to: "movements" },
  { from: "sales", to: "stock" },
  { from: "sales", to: "movements" },
  { from: "assembly", to: "stock" },
  { from: "assembly", to: "movements" },
  { from: "scans", to: "movements" },
  { from: "stock", to: "counts" },
  { from: "stock", to: "alerts" },
  { from: "stock", to: "integrations" },
  { from: "movements", to: "counts" },
  { from: "movements", to: "audit" },
  { from: "units", to: "counts" },
  { from: "units", to: "audit" },
  { from: "sales", to: "integrations" },
];

export function BusinessFlow({ locale }: { locale: MarketingLocale }) {
  const labels = phases[locale];
  const scenarioLabel = locale === "de" ? "Ablauf auswählen" : "Choose a workflow";
  const boardRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef(new Map<FlowNodeId, HTMLAnchorElement>());
  const [activeScenario, setActiveScenario] = useState<ScenarioId>("all");
  const [hoveredNodeId, setHoveredNodeId] = useState<FlowNodeId | null>(null);
  const [paths, setPaths] = useState<Array<FlowEdge & { d: string }>>([]);

  const current = scenarios.find(({ id }) => id === activeScenario) ?? scenarios[0];
  const inScenario = (id: FlowNodeId) => activeScenario === "all" || current.nodes.includes(id);

  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return;

    const draw = () => {
      const bounds = board.getBoundingClientRect();
      if (!bounds.width) return;
      const nextPaths = edges.flatMap((edge) => {
        const fromElement = nodeRefs.current.get(edge.from);
        const toElement = nodeRefs.current.get(edge.to);
        if (!fromElement || !toElement) return [];

        const from = fromElement.getBoundingClientRect();
        const to = toElement.getBoundingClientRect();
        const x1 = from.right - bounds.left;
        const y1 = from.top + from.height / 2 - bounds.top;
        const x2 = to.left - bounds.left;
        const y2 = to.top + to.height / 2 - bounds.top;
        const bend = Math.max(28, (x2 - x1) * 0.48);
        return [{ ...edge, d: `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}` }];
      });
      setPaths(nextPaths);
    };

    draw();
    const resizeObserver = new ResizeObserver(draw);
    resizeObserver.observe(board);
    nodeRefs.current.forEach((node) => resizeObserver.observe(node));
    return () => resizeObserver.disconnect();
  }, []);

  const isNodeActive = (id: FlowNodeId) => {
    if (hoveredNodeId) {
      return (
        hoveredNodeId === id ||
        edges.some(
          (edge) =>
            (edge.from === hoveredNodeId && edge.to === id) ||
            (edge.to === hoveredNodeId && edge.from === id),
        )
      );
    }
    return inScenario(id);
  };

  const isEdgeActive = (edge: FlowEdge) => {
    if (hoveredNodeId) return edge.from === hoveredNodeId || edge.to === hoveredNodeId;
    return activeScenario !== "all" && inScenario(edge.from) && inScenario(edge.to);
  };

  const renderNode = (node: FlowNode, compact = false) => {
    const Icon = node.icon;
    const active = compact || isNodeActive(node.id);
    return (
      <a
        key={node.id}
        href={marketingHref(locale, node.href)}
        ref={compact ? undefined : (element) => {
          if (element) nodeRefs.current.set(node.id, element);
          else nodeRefs.current.delete(node.id);
        }}
        id={compact ? undefined : `flow-node-${node.id}`}
        onPointerEnter={() => setHoveredNodeId(node.id)}
        onPointerLeave={() => setHoveredNodeId(null)}
        onFocus={() => setHoveredNodeId(node.id)}
        onBlur={() => setHoveredNodeId(null)}
        className={`relative z-10 flex min-h-14 items-center gap-3 rounded-lg border p-3 text-sm font-medium leading-5 transition-colors hover:border-brand hover:text-brand focus-visible:border-brand xl:min-h-16 ${
          active ? "border-border-strong bg-surface text-foreground" : "border-border bg-surface-subtle text-muted"
        }`}
      >
        <Icon className={`size-5 shrink-0 ${active ? "text-brand" : ""}`} strokeWidth={1.7} aria-hidden="true" />
        {node[locale]}
      </a>
    );
  };

  return (
    <div className="pt-6">
      <div role="group" aria-label={scenarioLabel} className="flex flex-wrap gap-2">
        {scenarios.map(scenario => (
          <button
            key={scenario.id}
            type="button"
            aria-pressed={scenario.id === activeScenario}
            onClick={() => setActiveScenario(scenario.id)}
            className="min-h-11 rounded-lg border border-border px-4 text-sm font-medium hover:border-brand aria-pressed:border-brand aria-pressed:bg-brand-soft aria-pressed:text-brand"
          >
            {scenario[locale][0]}
          </button>
        ))}
      </div>
      <p className="mt-5 max-w-3xl text-base leading-7 text-muted-strong" aria-live="polite">
        {current[locale][1]}
      </p>
      <div className="mt-8 hidden grid-cols-5 gap-6 xl:grid" aria-hidden="true">
        {labels.map((phase, index) => (
          <div key={phase} className="flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold">
            <span className="font-mono text-xs font-normal text-brand">{String(index + 1).padStart(2, "0")}</span>
            {phase}
          </div>
        ))}
      </div>
      <div
        ref={boardRef}
        className="relative mt-5 hidden min-h-[506px] grid-cols-5 grid-rows-6 gap-x-6 gap-y-4 xl:grid"
        role="group"
        aria-label={locale === "de" ? "Verknüpfte Funktionen" : "Related features"}
      >
        <svg
          className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <marker id="flow-arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-border-strong)" />
            </marker>
            <marker id="flow-arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--color-brand)" />
            </marker>
          </defs>
          {paths.map((path) => {
            const active = isEdgeActive(path);
            return (
              <path
                key={`${path.from}-${path.to}`}
                d={path.d}
                fill="none"
                stroke={active ? "var(--color-brand)" : "var(--color-border-strong)"}
                strokeWidth={active ? 1.75 : 1}
                markerEnd={`url(#flow-arrow-${active ? "active" : "muted"})`}
              />
            );
          })}
        </svg>

        {nodes.map((node) => (
          <div
            key={node.id}
            className="self-center"
            style={{ gridColumn: node.phase + 1, gridRow: node.row + 1 }}
          >
            {renderNode(node)}
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-6 xl:hidden">
        {labels.map((phase, index) => {
          const visible = nodes.filter(node => node.phase === index && inScenario(node.id));
          if (!visible.length) return null;
          return (
            <div key={phase}>
              <h3 className="border-t border-border pt-4 text-sm font-semibold">{phase}</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {visible.map(node => renderNode(node, true))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
