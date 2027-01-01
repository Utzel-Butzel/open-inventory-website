import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";

import {
  featureIOSCaptures,
  featureGroups,
  getFeatureGroup,
  type FeatureGroup,
  type FeatureSlug,
} from "@/app/features/features";
import {
  MarketingFooter,
  MarketingHeader,
} from "@/components/marketing/site-chrome";
import { marketingHref, technicalDocsHref, type MarketingLocale } from "@/lib/marketing-i18n";
import { stockModules, type StockModule } from "@/app/features/stock-modules";
import { stockFeature } from "@/app/features/stock-module-content";
import { StockModuleLinks } from "@/components/marketing/stock-module-links";
import { publicDemoUrl } from "@/lib/site-config";
import { AiPhotoExample } from "@/components/marketing/ai-photo-example";
import { FeatureExplorer } from "@/components/marketing/feature-explorer";
import { ProductCapture } from "@/components/marketing/product-capture";
import { BusinessFlow } from "@/components/marketing/business-flow";
import { RealWorldLabels } from "@/components/marketing/real-world-labels";

export type EnglishFeatureCopy = Omit<
  FeatureGroup,
  "slug" | "items" | "screenshot"
> & {
  items: Array<Pick<FeatureGroup["items"][number], "title" | "copy">>;
  screenshot: Omit<FeatureGroup["screenshot"], "src"> & { src?: string };
};

const englishFeatureCopy = {
  erfassen: {
    menuTitle: "Capture",
    eyebrow: "01 · Capture",
    title: "Capture inventory from photos",
    intro: "Photograph an item and its model label. If you enable AI, it suggests a title, description and tags.",
    description: "Capture a batch of items, scan documents with text recognition and review optional AI suggestions for model details and quantities.",
    detailIntro: "Batch settings apply to all photos. Add quantities and serial numbers to each record individually.",
    outcomes: [
      "Set a location once for the whole batch",
      "Review suggestions and keep the original photos",
    ],
    workflowTitle: "Photograph, review, save",
    workflowIntro:
      "Set the location once for your batch. Take photos in sequence, then check the suggestions together.",
    workflow: [
      {
        title: "Set batch context",
        copy: "Choose the type, location and optional analysis or cover settings once for the series.",
      },
      {
        title: "Take the photos",
        copy: "Capture a primary image and, when useful, additional views or a separate nameplate photo.",
      },
      {
        title: "Process in stages",
        copy: "Images upload while AI prepares the details and optional cutout. You can see progress and retry a failed step.",
      },
      {
        title: "Review the result",
        copy: "Check the suggested details and images. Add quantity and location, and correct anything the AI misidentified.",
      },
    ],
    example: {
      eyebrow: "Example · Workshop shelf",
      title: "Twelve objects with one shared location",
      copy: "Choose “Tool” and “Shelf B2” for all twelve items. Photograph each tool separately, then add serial numbers for the power tools.",
      facts: [
        { label: "Shared context", value: "Tool · Shelf B2" },
        { label: "Captures", value: "12 objects" },
        { label: "Final action", value: "Review suggestions" },
      ],
    },
    screenshot: {
      src: "/marketing/screenshots/web-workshop-en.png",
      alt: "Inventory cards for the multimeter, cordless drill and cable ties in the workshop demo",
      caption: "Once saved, each item shows its photo, location and availability.",
    },
    ios: {
      title: "Keep taking photos when reception drops",
      copy: "The iPhone and Android apps queue pending uploads. When you reconnect, you can resume the transfer.",
      points: [
        "Photograph the model label and other views",
        "Add photos from your library",
        "Open existing records by barcode",
      ],
    },
    trustTitle: "Which images leave the server?",
    trustCopy: "You can capture photos without AI. When you enable image analysis, the configured provider receives the photos needed for the task.",
    trustPoints: [
      "Record photos and documents without AI",
      "Choose providers for image analysis and editing",
      "Check usage and estimated AI costs in settings",
    ],
    items: [
      {
        title: "Batch photo capture",
        copy: "Choose a location and type for the whole batch. Photograph the next device while the first images upload.",
      },
      {
        title: "iPhone and Android",
        copy: "Scan the barcode at the shelf or create a record from a photo. Both apps can resume interrupted uploads.",
      },
      {
        title: "Document scanning with OCR",
        copy: "Scan a multi-page manual. Text recognition runs on your device. Save the searchable PDF alongside photos and videos on the item record.",
      },
      {
        title: "Item details from photos",
        copy: "Photograph the device and its model label. Optional AI suggests a title, description, type and tags for you to review.",
      },
      {
        title: "Background removal",
        copy: "Create a cover image with a white or transparent background. Keep the original photo on the record.",
      },
      {
        title: "Photo matching and product research",
        copy: "Compare a photo with existing records. If you need model details, ask AI to look them up online and choose which results to keep.",
      },
      {
        title: "Count parts in a photo",
        copy: "Photo counting marks matching parts. Review the markers and adjust the quantity before confirming a receipt or withdrawal.",
      },
      {
        title: "Bin estimates · experimental",
        copy: "Several photos produce an estimate whose accuracy has yet to be verified. Optional 3D mode needs a dedicated GPU. Check the quantity before recording it separately.",
      },
      {
        title: "3D object scanning on iPhone",
        copy: "On a compatible iPhone Pro with LiDAR, use Apple Object Capture to build a 3D model. Attach the USDZ file to the item.",
      },
    ],
  },
  strukturieren: {
    menuTitle: "Organise inventory",
    eyebrow: "02 · Structure",
    title: "Custom fields, variants and relationships",
    intro: "Record which case holds a camera and which lenses fit it. Link the records to go directly from the camera to its accessories.",
    description: "Define inventory types, manage variants, link accessories and save filtered views for your team.",
    detailIntro: "For measuring instruments, record the next calibration date. For a case, a list of the equipment inside may be enough.",
    outcomes: [
      "Record calibration dates and owners on each device",
      "Link devices to their cases and accessories",
    ],
    workflowTitle: "Set up your own fields and storage locations",
    workflowIntro:
      "A measuring instrument needs a calibration date. For a carrying case, you mainly want to know which instruments are inside.",
    workflow: [
      {
        title: "Define inventory types",
        copy: "Choose an existing type such as tool or furniture. Create your own type for other kinds of items.",
      },
      {
        title: "Add typed fields",
        copy: "Add only the required text, number, choice, date or reference fields for that type.",
      },
      {
        title: "Link accessories",
        copy: "Record which box holds a device and which accessories belong to it.",
      },
      {
        title: "Search and update in bulk",
        copy: "Filter records and apply shared fields or additional tags to a selected set in one operation.",
      },
    ],
    example: {
      eyebrow: "Example · Equipment catalog",
      title: "When is the multimeter due for calibration?",
      copy: "Record the next calibration date and the person responsible. Link the case and test leads so your team can find the complete kit.",
      facts: [
        { label: "Type", value: "Measuring device" },
        { label: "Custom fields", value: "Calibration · Owner" },
        { label: "Relations", value: "Accessory · Location" },
      ],
    },
    screenshot: {
      src: "/marketing/screenshots/web-drill-en.png",
      width: 1280, height: 850,
      alt: "Cordless drill with photo, product code and storage location",
      caption: "Workshop demo · The drill belongs on shelf A2 and is currently in use.",
    },
    ios: {
      title: "Which device is this?",
      copy: "Compare the photo and serial number on your phone with the device in front of you. Changes to its location also appear in the browser.",
      points: [
        "Search by name, SKU, tag or location",
        "Add photos and details on site",
        "Check the location on the map",
      ],
    },
    trustTitle: "Reuse your inventory data",
    trustCopy: "Read types and fields using the API. Before moving systems, check which fields the destination supports.",
    trustPoints: [
      "Stable API keys for custom inventory types",
      "Preview CSV and Excel files before importing",
      "Read and update inventory records through the API",
    ],
    items: [
      {
        title: "Custom inventory types",
        copy: "Start with built-in types such as tools, furniture and vehicles. Add your own type for a group such as measuring instruments.",
      },
      {
        title: "Custom fields",
        copy: "Add a calibration date or a choice of conditions alongside the serial number. Use a reference field to link to another record.",
      },
      {
        title: "Search, filters and favourites",
        copy: "Search by name, SKU or location. Save frequently used items as favourites and use bulk editing to change fields or tags across several results.",
      },
      {
        title: "Saved views",
        copy: "Save filters, columns and sorting for yourself or your organisation. Your personal default view takes precedence over the shared one.",
      },
      {
        title: "Contents and accessories",
        copy: "Link a camera to its case and compatible lenses. Open an accessory directly from the camera record.",
      },
      {
        title: "Variants and options",
        copy: "Define options such as colour and size or group existing items into a variant family. Each variant has its own SKU, barcode and stock.",
      },
      {
        title: "Relationships and costs",
        copy: "Follow a component through the diagram to see which assemblies use it. Show costs to compare each part’s contribution.",
      },
      {
        title: "Contacts and comments",
        copy: "Link equipment to contacts and leave comments on either record. A company can be both a customer and a supplier.",
      },
      {
        title: "Multilingual records",
        copy: "Keep titles and descriptions in several languages. Write translations yourself or edit optional AI suggestions.",
      },
    ],
  },
  "bestand-ausleihe": {
    menuTitle: "Stock and lending",
    eyebrow: "03 · Stock and lending",
    title: "Stock, loans and orders",
    intro:
      "Record deliveries, consumption and loans. The history shows when stock changed and what was issued or returned.",
    description: "Track usage and deliveries, document loans with photos and plan purchases and assemblies.",
    detailIntro: "Review dated receipts and withdrawals with quantities. For a serialised device, check who borrowed that particular unit.",
    outcomes: [
      "Check usage by location and lot",
      "Document equipment handovers with photos",
    ],
    workflowTitle: "Receive a delivery and take parts from stock",
    workflowIntro: "A delivery of 200 screws arrives. The workshop takes 74 for assembly.",
    workflow: [
      {
        title: "Create the item",
        copy: "Create a bulk-stock record for the screws and choose pieces as the unit.",
      },
      {
        title: "Receive the delivery",
        copy: "Count the screws delivered and book them into the correct storage bin.",
      },
      {
        title: "Record a withdrawal",
        copy: "Record a withdrawal of 74 screws. That leaves 126 in the bin. The history shows the date, quantity and location.",
      },
      {
        title: "Plan the reorder",
        copy: "Set a minimum quantity and lead time. Use past consumption to see when more stock is needed.",
      },
    ],
    example: {
      eyebrow: "Example · Makerspace",
      title: "Count screws, track oscilloscopes individually",
      copy: "M4 screws are stored as a quantity per shelf. Each oscilloscope has its own code, state and location and can be assigned to a person.",
      facts: [
        { label: "Bulk stock", value: "126 screws" },
        { label: "Serialized", value: "4 devices" },
        { label: "Current operation", value: "1 device issued" },
      ],
    },
    screenshot: {
      src: "/marketing/screenshots/web-forecast-en.png",
      width: 1280, height: 830,
      alt: "Stock history and 90-day forecast for screws and cable ties",
      caption: "126 screws and 34 cable ties remain. The dashed lines project stock levels, with a step up for an expected delivery.",
    },
    ios: {
      title: "Record stock at the shelf",
      copy: "Scan a label on iPhone or Android. Once you confirm the movement, it also appears in the web app’s history.",
      points: [
        "Check the matching item",
        "Choose a receipt or withdrawal",
        "Verify quantity and location before confirming",
      ],
    },
    trustTitle: "Review stock changes",
    trustCopy: "Open the item history to compare recorded quantities with the parts on the shelf.",
    trustPoints: [
      "Corrections stay visible in the history.",
      "Each partial return in the web app has its own handover report.",
      "Your organisation decides whether to allow negative stock.",
    ],
    items: [
      {
        title: "Quantities or individual units",
        copy: "Track screws by quantity. Give each measuring instrument its own serial number, condition and location.",
      },
      {
        title: "Stock by location",
        copy: "There are 50 parts on the shelf and 10 in the van. When supplies move, record a transfer between the two locations.",
      },
      {
        title: "Movement history",
        copy: "Check when stock arrived, was used or moved. Corrections stay visible. Your organisation decides whether to allow negative stock.",
      },
      {
        title: "Requests and reservations",
        copy: "Review internal requests and check planned use in the calendar. Approve or decline a request and reserve the equipment until collection.",
      },
      {
        title: "Lending and partial returns",
        copy: "Lend a camera, tripod and microphone to one contact. If the tripod comes back first, you can still see which items are out and when they are due.",
      },
      {
        title: "Handover reports as PDF",
        copy: "Record condition, accessories and up to four photos at checkout in the browser. Compare the report at return and download both reports as a PDF.",
      },
      {
        title: "Stock forecasts and purchasing",
        copy: "Set minimum stock and lead time. Review the suggested quantity based on usage and outstanding orders, then decide when to reorder.",
      },
      {
        title: "Orders and partial deliveries",
        copy: "Record the supplier, prices and quantities. If 60 of 100 parts arrive, receive those 60 against the purchase order. The other 40 stay open.",
      },
      {
        title: "Sales and shipping",
        copy: "Record a sale against a customer. Split the issued items into parcels and record the carrier, tracking number and shipping date for each one.",
      },
      {
        title: "Costs and purchase units",
        copy: "Buy cable by the reel and record use by the metre. Set the unit conversion and record prices to track material costs.",
      },
      {
        title: "Bills of materials and assemblies",
        copy: "Check parts and costs for each variant before assembly. Missing prices stay marked as unknown. Building an assembly deducts all components together.",
      },
      {
        title: "Device codes and labels",
        copy: "Change an individual device’s code and print a new label. The original QR link still opens the same unit.",
      },
    ],
  },
  "labels-api": {
    menuTitle: "Labels, printing and API",
    eyebrow: "04 · Labels and integrations",
    title: "Labels, imports and integrations",
    intro: "A QR code on a case leads to its equipment record. Choose what appears on the label and which actions a scan prepares.",
    description: "Design QR labels, share printers, connect WooCommerce or integrate your own systems through the REST API.",
    detailIntro:
      "Choose items or individual units, adjust a template and prepare a print series. Scan the label later to open the matching record. CSV and the API connect your inventory to other systems.",
    outcomes: [
      "Identify individual devices with persistent QR links",
      "Save print lists and share printers with your team",
    ],
    workflowTitle: "From an item to a printed label",
    workflowIntro:
      "Print a single label or collect multiple items and templates into a series.",
    workflow: [
      { title: "Choose an item or device", copy: "Select an item or serialised unit. Its QR link stays valid when the device code changes." },
      { title: "Design the label", copy: "Combine QR codes, barcodes, images and text. Adjust print-only titles, subtitles and copies, then check the preview." },
      { title: "Choose a printer", copy: "Print through your browser or QZ Tray. For a shared printer, select the configured Print Agent or OpenGate." },
      { title: "Scan and continue", copy: "Open the record by scanning, review the operation and confirm the stock action." },
    ],
    example: {
      eyebrow: "Example · Tool issue",
      title: "Which case is going out?",
      copy: "Scan the label on the tool case. Check that the code TOOL-0042 matches the order before confirming the issue.",
      facts: [
        { label: "Entry point", value: "Short QR link" },
        { label: "Item code", value: "TOOL-0042" },
        { label: "Operation", value: "Confirm issue" },
      ],
    },
    screenshot: {
      src: "/marketing/screenshots/web-print-en.png",
      width: 1280, height: 858,
      alt: "Print preview of the cordless drill label with QR code, barcode and location",
      caption: "The 62 × 35 mm label fits the name, both codes and the drill’s home on shelf A2.",
    },
    ios: {
      title: "What does a scan open?",
      copy: "The iPhone app reads QR, EAN-8, EAN-13, UPC-E, Code 128, Data Matrix, PDF417 and Aztec codes. The Android app also scans QR codes and barcodes.",
      points: [
        "Look up an inventory link, SKU or serial number",
        "Check the item before recording a movement",
        "Run a saved scan workflow",
      ],
    },
    trustTitle: "REST API access",
    trustCopy: "Choose what each integration can read and change. Set an expiry date for its token or revoke it at any time.",
    trustPoints: [
      "Inspect endpoints in the interactive OpenAPI reference",
      "Set permissions and expiry dates per API token",
      "Test webhook delivery and review failures",
    ],
    items: [
      {
        title: "Label templates",
        copy: "Combine text, an item photo, a QR code or a barcode. Check the preview and save the layout for the next print run.",
      },
      {
        title: "Saved print lists",
        copy: "Collect items, individual units, templates and copy counts. Each organisation keeps a separate personal print list for you.",
      },
      {
        title: "Local and shared printing",
        copy: "Print from your browser or connect a Brother PT-P710BT over USB with QZ Tray. Use the Print Agent to share printers on Windows, macOS and Linux.",
      },
      {
        title: "OpenGate label printing",
        copy: "Connect a Brother PT-P710BT to OpenGate over USB and pair it with a one-time code. OpenGate collects jobs over Wi-Fi without a dedicated computer.",
      },
      {
        title: "Scan workflows",
        copy: "Scan a circuit board’s QR code, choose a frame colour and review the parts needed. Confirm the preview to record the assembly.",
      },
      {
        title: "Public sharing",
        copy: "Share one record or a filtered list through a link. Revoke access at any time.",
      },
      {
        title: "Stock tool for the storeroom",
        copy: "Open a password-protected stock tool on a shared tablet. Tap or scan an approved item and record incoming or outgoing quantities.",
      },
      {
        title: "CSV, Excel and PDF",
        copy: "Import a CSV file or the first sheet of an Excel workbook (.xlsx). Preview errors by row. Export inventory as CSV, Excel or PDF.",
      },
      {
        title: "Migration from Homebox or Snipe-IT",
        copy: "Select the source system and review column mappings before import. Export a matching CSV to move in the other direction. Transfers are file-based.",
      },
      {
        title: "Merge duplicates",
        copy: "Compare possible duplicates by item name and SKU. Choose which record to keep before merging.",
      },
      {
        title: "REST API and webhooks",
        copy: "Read and update records using a revocable API token with limited permissions. Subscribe to signed webhooks to receive events such as stock movements.",
      },
      {
        title: "WooCommerce",
        copy: "Review shop data in the preview. If you enable order imports, the SKU identifies the stock to deduct. Cancellations and refunds reverse deductions. For eligible simple products, compare quantities before manually updating stock in the shop.",
      },
      {
        title: "AI assistants via MCP",
        copy: "Ask your assistant which drills are available. The optional Model Context Protocol (MCP) interface limits access to the selected organisation and permitted actions. Changes require confirmation.",
      },
    ],
  },
  "orte-raeume": {
    menuTitle: "Locations, maps and rooms",
    eyebrow: "05 · Locations and rooms",
    title: "Storage locations, maps and 3D rooms",
    intro: "A location can be as simple as “Cabinet 3, shelf B”. On a larger site, maps and room plans can help you get there.",
    description: "Mark storage areas on the map, assign devices to a room and edit room scans in 3D.",
    detailIntro: "Name the storage location, draw an area on the map or add a room scan.",
    outcomes: [
      "Find a cabinet within a building",
      "Search for items in a scanned room",
    ],
    workflowTitle: "Record where an item belongs",
    workflowIntro: "Start with a name for the storage location. For larger sites, add buildings and rooms.",
    workflow: [
      {
        title: "Create a location record",
        copy: "Represent a room, cabinet, vehicle or other structured container as an inventory record.",
      },
      {
        title: "Mark an area",
        copy: "Trace the outline of the building on the map. Add a pin for the measuring instrument.",
      },
      {
        title: "Check the location",
        copy: "If the pin is inside the outline, the app can assign the instrument to that building. Manual placements take precedence.",
      },
      {
        title: "Capture a room when useful",
        copy: "Use a compatible iPhone to capture rooms and floors, then inspect the resulting structure in the web viewer.",
      },
    ],
    example: {
      eyebrow: "Example · Location chain",
      title: "Site, building, room, cabinet",
      copy: "The map leads to the north building. The instrument record gives you the exact location in the electronics lab, down to cabinet 3 and shelf B.",
      facts: [
        { label: "Map", value: "North building" },
        { label: "Room", value: "Electronics lab" },
        { label: "Storage", value: "Cabinet 3 · Shelf B" },
      ],
    },
    screenshot: {
      src: "/marketing/screenshots/web-room-en.png",
      width: 1590, height: 922,
      alt: "3D room with the soldering station selected by the window and a second pin for the multimeter",
      caption: "Workbench E1 · Selecting the soldering station in the list highlights its position by the window.",
    },
    ios: {
      title: "Scan rooms with an iPhone",
      copy: "Use Apple RoomPlan on a compatible iPhone with LiDAR to capture rooms and floors. You can also use maps and search for locations without scanning a room.",
      points: [
        "Walk through a room with the camera",
        "Place devices in the room",
        "Search saved rooms in a browser",
      ],
    },
    trustTitle: "Devices for room capture",
    trustCopy: "Apple RoomPlan scans require a compatible iPhone with LiDAR. View existing scans in your browser and on Android.",
    trustPoints: [
      "Use location names and maps without LiDAR",
      "Manual placements take precedence over map suggestions.",
      "Set up external map or 3D services as needed",
    ],
    items: [
      {
        title: "Maps and storage areas",
        copy: "Drop a pin at the entrance and draw an area around the warehouse. Switch to satellite imagery to align its edges with the building.",
      },
      {
        title: "Automatic location assignment",
        copy: "When a device’s map pin falls within a marked area, the app can assign it to that location. Manual assignments take priority.",
      },
      {
        title: "LiDAR room scans",
        copy: "Capture rooms and floors with Apple RoomPlan on a compatible iPhone. View existing scans on Android too.",
      },
      {
        title: "Find items in a 3D room",
        copy: "Open a scanned room in your browser and search for a device placed in it. Change the viewing angle to check its position.",
      },
      {
        title: "Edit 3D rooms",
        copy: "Adjust wall dimensions and materials. Doors and windows move with their wall. Choose furniture models and colours.",
      },
      {
        title: "Identify items in room photos",
        copy: "Choose photos for optional analysis. Check the suggested objects and their estimated positions before adding them to the room.",
      },
    ],
  },
  "betrieb-sicherheit": {
    menuTitle: "Hosting and access",
    eyebrow: "06 · Hosting and access",
    title: "Hosting, teams and access controls",
    intro: "Run Open Inventory on your server. Decide who can record stock movements, see prices and manage access in each organisation.",
    description: "Set up the server with Docker Compose, manage roles and single sign-on, choose notifications and limit AI spending.",
    detailIntro: "Use persistent storage for the database and uploaded files. Plan backups and updates, then test that you can restore your data.",
    outcomes: [
      "Run multiple organisations on one server",
      "Set separate permissions for prices and locations",
    ],
    workflowTitle: "Set up the server, access and backups",
    workflowIntro: "Once the app is running, create accounts and check that you can restore the database and files together.",
    workflow: [
      {
        title: "Start the instance",
        copy: "Start the application with Docker Compose. The installation guide covers the database, storage and checking that the service is running.",
      },
      {
        title: "Restrict access",
        copy: "Configure accounts, roles and rules, then decide whether the instance is private or exposed through a hardened reverse proxy.",
      },
      {
        title: "Back up all persistent data",
        copy: "Back up PostgreSQL and the selected file store together, and verify restoration regularly.",
      },
      {
        title: "Apply updates deliberately",
        copy: "Read the changes and back up your data before an update. Follow the update instructions, then check that the installation is reachable.",
      },
    ],
    example: {
      eyebrow: "Example · Self-hosted instance",
      title: "What is stored on your server",
      copy: "The web app and API run in a container. PostgreSQL stores the records and a separate volume holds uploads. You can connect external sign-in, AI and storage services as needed.",
      facts: [
        { label: "Application", value: "Web · API · jobs" },
        { label: "Persistent data", value: "PostgreSQL · uploads" },
        { label: "Optional", value: "Identity · AI · storage" },
      ],
    },
    screenshot: {
      alt: "Actual Open Inventory access settings with roles and members in a demo organization",
      caption: "Roles and workspace members · Demo data, German interface",
    },
    ios: {
      title: "Connect the apps to your server",
      copy: "Enter the HTTPS address of your installation on iPhone or Android. Sign in with your account and select your organisation.",
      points: [
        "Use local credentials or configured single sign-on",
        "Switch between organisations",
        "Review your permissions in the app",
      ],
    },
    trustTitle: "Maintain your installation",
    trustCopy: "Your team handles updates and backups. The installation guide describes the services and storage locations involved.",
    trustPoints: [
      "MIT-licensed source for the web app, API, iPhone and Android",
      "Persistent storage for the database and uploads",
      "Test updates and recovery on your infrastructure",
    ],
    items: [
      {
        title: "Multiple organisations",
        copy: "Run multiple workspaces on one server. Each organisation manages its own inventory, members and permissions.",
      },
      {
        title: "Roles and permissions",
        copy: "Control who can view and edit records. Grant separate access to prices and locations, and add rules for specific groups of items.",
      },
      {
        title: "Sign-in and single sign-on",
        copy: "Use local accounts or connect Auth0, Supabase or an OpenID Connect provider. The iPhone and Android apps support browser-based SSO.",
      },
      {
        title: "Notifications",
        copy: "Choose alerts for low stock, expiry dates, maintenance and returns. Add email, web push, Slack, Microsoft Teams or webhooks alongside the in-app inbox.",
      },
      {
        title: "Offline access",
        copy: "Save recently visited views for offline reading on a trusted device. Signing out or turning off offline access clears the local copies.",
      },
      {
        title: "AI templates and monthly budget",
        copy: "Save instructions for photo analysis. Review estimated costs by action and provider, and set a monthly limit for your organisation.",
      },
      {
        title: "Docker Compose and PostgreSQL",
        copy: "Start the web app and database with Docker Compose. Persistent volumes keep data available when you replace the containers.",
      },
      {
        title: "File storage and backups",
        copy: "Store uploads locally or connect Openinary. Back up the database and files together and check that you can restore both.",
      },
      {
        title: "MIT-licensed open source",
        copy: "The web app, API and native iPhone and Android apps share one GitHub repository. You can inspect, modify and redistribute the code.",
      },
    ],
  },
  raumbuchung: {
    menuTitle: "Room booking",
    eyebrow: "07 · Room booking",
    title: "Book rooms and workspaces",
    intro: "Find a free room with the equipment you need. Book it now, schedule it for later or reserve a recurring slot. A Paperless Paper e-paper sign at the door shows when the room will be free again.",
    description: "Room booking with availability search, floor plans, recurring meetings, check-in, Google and Microsoft calendars, usage reports and Paperless Paper room signs.",
    detailIntro: "Check each resource’s daily schedule in the booking dashboard. You can also start a booking from the map or a room sign.",
    outcomes: [
      "Find rooms by time, capacity and equipment, and book from the floor plan",
      "Show free slots on Paperless Paper and book by scanning a QR code",
    ],
    screenshot: {
      alt: "Paperless Paper shows Studio 01 as occupied and Meeting Room 02 as free, alongside a shared booking QR code.",
      caption: "Paperless Paper room overview with German demo data. The timestamp at the bottom right shows when the schedule was retrieved.",
    },
    items: [
      {
        title: "Find a space",
        copy: "Filter rooms, desks, parking spaces or equipment by time, capacity, amenities, building and floor. The finder flags blocked slots and unknown availability.",
      },
      {
        title: "Book from the floor plan",
        copy: "Open the day’s schedule from the map. Start a 15-, 30- or 60-minute meeting now or choose a start and end time for later.",
      },
      {
        title: "Recurring meetings",
        copy: "Schedule up to 52 daily, weekly or monthly meetings, such as the second Tuesday of each month. The app checks the whole series for conflicts before booking.",
      },
      {
        title: "Change a meeting or room",
        copy: "Edit a single meeting or all following meetings in the series. Both rooms stay reserved during a calendar transfer. You can cancel a pending move.",
      },
      {
        title: "Invitations and replies",
        copy: "Invite people by email and schedule reminders. For local meetings, guests reply via a personal link without an account. Google and Microsoft calendars collect their own responses.",
      },
      {
        title: "Check in and release the room",
        copy: "Check in, extend by 15 minutes or finish early. Set a check-in deadline to release unused rooms automatically.",
      },
      {
        title: "Booking rules",
        copy: "Set advance booking limits, duration, guest access and check-in deadlines. Override organisation defaults for individual buildings and rooms.",
      },
      {
        title: "Google, Microsoft and iCalendar",
        copy: "Connect rooms to Google Calendar or Microsoft 365. Writable calendars sync changes. HTTPS iCalendar feeds display read-only schedules.",
      },
      {
        title: "Guest booking by QR code",
        copy: "Enable guest bookings for the organisation, display and room. Visitors can scan the QR code to book without an account, then check in, extend or cancel in the same browser.",
      },
      {
        title: "Room signs and directories",
        copy: "Display one room or a directory of up to 20 rooms in a browser or on Paperless Paper. Choose whether to show the QR code, agenda, meeting titles and names.",
      },
      {
        title: "Room usage reports",
        copy: "Compare occupancy, check-ins, no-shows and cancellations by room. Occupancy uses all hours in the selected period. Export the results as CSV.",
      },
      {
        title: "Booking API and delivery status",
        copy: "Retrieve schedules, bookings and reports through the API. Review failed calendar, email or display jobs in settings and retry each one individually.",
      },
    ],
    workflowTitle: "Set up a Paperless Paper room sign",
    workflowIntro: "A sign at the door shows the next meeting. A shared display at reception helps visitors find a free room.",
    workflow: [
      { title: "Enable resources", copy: "Make existing inventory records bookable and add their capacity and equipment." },
      { title: "Choose what to show", copy: "In booking settings, select the rooms, layout and meeting details to display. Enable guest booking if visitors should be able to reserve a room." },
      { title: "Connect the frame", copy: "In the Paperless Paper integration for Open Inventory, enter your instance URL and an API key with booking read access. Select the configured display and assign it to the frame." },
      { title: "Set the refresh behaviour", copy: "Optionally pair the display with a one-time code for content push. A booking change then requests a new image. A sleeping frame retrieves it on its next refresh. Settings show delivery status for each frame." },
    ],
    example: {
      eyebrow: "Example · Meeting room",
      title: "Studio time on the second Tuesday of each month",
      copy: "The design team needs six seats and a screen, so it books a monthly slot in the studio. When extra guests join for a workshop, the organiser moves just that meeting to a larger room.",
      facts: [{ label: "Search", value: "6 seats · Screen" }, { label: "Repeat", value: "Second Tuesday" }, { label: "Room change", value: "One meeting" }],
    },
    trustTitle: "Configure booking and access",
    trustCopy: "The booking area in your instance manages rules, calendars and public displays.",
    trustPoints: [
      "Choose who can read schedules, manage meetings and configure displays.",
      "Private calendar events have their details protected. Public displays keep attendee email addresses private.",
      "Configure outgoing email on your instance for local invitations and reminders.",
    ],
  },
} satisfies Record<Exclude<FeatureSlug, StockModule["slug"]>, EnglishFeatureCopy>;

export function getEnglishFeatureCopy(
  slug: string,
): EnglishFeatureCopy | undefined {
  const stockModule = stockModules.find((item) => item.slug === slug);
  if (stockModule) return stockFeature(stockModule, "en");
  return Object.prototype.hasOwnProperty.call(englishFeatureCopy, slug)
    ? englishFeatureCopy[slug as keyof typeof englishFeatureCopy]
    : undefined;
}

export function localizedFeature(locale: MarketingLocale, group: FeatureGroup) {
  const copy = locale === "en" ? getEnglishFeatureCopy(group.slug)! : group;
  const { slug, items, screenshot } = group;
  return {
    ...copy,
    slug,
    screenshot: { ...screenshot, ...copy.screenshot },
    items: items.map(({ id }, index) => {
      const { title, copy: body } = copy.items[index];
      return { id, title, copy: body };
    }),
  };
}

function FeatureActions({ locale, slug }: { locale: MarketingLocale; slug?: FeatureSlug }) {
  const stockModule = stockModules.find((item) => item.slug === slug);
  const demo = new URL(publicDemoUrl);
  const areas: Partial<Record<FeatureSlug, string>> = {
    "strukturieren": "inventory",
    "bestand-ausleihe": "stock/forecast",
    "labels-api": "labels",
    "orte-raeume": "spaces",
  };
  const area = stockModule ? `stock/${stockModule.area}` : slug && areas[slug];
  if (area) demo.searchParams.set("callbackUrl", `/demo/${area}`);
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <a href={demo.href} className="site-button site-button-primary">
        {locale === "de" ? "Live-Demo öffnen" : "Open live demo"}
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </a>
      <Link href={marketingHref(locale, "/docs#docker")} className="site-button site-button-secondary">
        {locale === "de" ? "Selbst hosten" : "Self-host"}
      </Link>
    </div>
  );
}

export function FeatureOverviewPage({ locale }: { locale: MarketingLocale }) {
  const de = locale === "de";
  const href = (path: string) => marketingHref(locale, path);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <MarketingHeader />
      <main id="main-content">
        <div className="site-shell pt-12 pb-10 sm:pt-16 sm:pb-16">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
            <h1 className="site-title">{de ? "Alle Funktionen" : "All features"}</h1>
            <Link href={href("/app")} className="site-link pb-1">
              {de ? "Apps für iPhone und Android" : "iPhone and Android apps"}<ArrowRight aria-hidden="true" />
            </Link>
          </div>
          <FeatureExplorer locale={locale} chapters={featureGroups.map(group => {
            const { slug, menuTitle, description, items, screenshot } = localizedFeature(locale, group);
            return { slug, menuTitle, description, items, screenshot };
          })} />
        </div>

        <section className="site-section border-y border-border bg-surface">
          <div className="site-shell">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 pr-1 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="site-heading block">{de ? "Wie Einkauf, Lager und Verkauf zusammenhängen" : "How purchasing, stock and sales connect"}</span>
                  <span className="mt-4 block max-w-2xl text-base leading-7 text-muted">{de ? "Was passiert im Lager, wenn eine Teillieferung ankommt oder ein Gerät zurückgegeben wird?" : "What changes in stock when a partial delivery arrives or someone returns a tool?"}</span>
                </span>
                <ChevronDown className="mt-3 size-6 shrink-0 text-brand transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <BusinessFlow locale={locale} />
            </details>
          </div>
        </section>

        <section className="site-section">
          <div className="site-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <h2 className="site-heading mt-4">{de ? "Open Inventory selbst betreiben" : "Host Open Inventory on your server"}</h2>
              <p className="mt-5 text-base leading-7 text-muted">{de ? "Web-App, mobile Apps und API sind MIT-lizenziert. Für den eigenen Betrieb findest du die Installation, Konfiguration und Hinweise zu Backups in der Dokumentation." : "The web app, mobile apps and API are MIT-licensed. The documentation covers installation, configuration and backups for your own instance."}</p>
              <Link href={href("/open-source")} className="site-link mt-6 inline-flex items-center gap-2">{de ? "Mehr zum offenen Projekt" : "About the open-source project"}<ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
            <FeatureActions locale={locale} />
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}

export function EnglishFeaturesPage() {
  return <FeatureOverviewPage locale="en" />;
}

export function FeatureDetailContent({ locale, group }: { locale: MarketingLocale; group: FeatureGroup }) {
  const de = locale === "de";
  const copy = localizedFeature(locale, group);
  const href = (path: string) => marketingHref(locale, path);
  const nextGroup = featureGroups[(featureGroups.findIndex((item) => item.slug === group.slug) + 1) % featureGroups.length];
  const nextCopy = localizedFeature(locale, nextGroup);
  const iosCapture = featureIOSCaptures[group.slug];

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <MarketingHeader />
      <main id="main-content">
        <section className="border-b border-border pb-16 pt-8 sm:pb-24 sm:pt-10">
          <div className="site-shell">
            <Link href={href(`/features#${group.slug}`)} className="site-link inline-flex items-center gap-2 text-sm"><ArrowLeft className="size-4" aria-hidden="true" />{de ? "Alle Funktionen" : "All features"}</Link>
            <div className="mt-10 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="site-eyebrow">{copy.eyebrow}</p>
                <h1 className="site-title mt-5 hyphens-auto [overflow-wrap:anywhere] lg:!text-[clamp(44px,4vw,58px)]">{copy.title}</h1>
                <p className="mt-6 text-lg leading-8 text-muted">{copy.intro}</p>
                <FeatureActions locale={locale} slug={group.slug} />
              </div>
              <ProductCapture locale={locale} width={1440} height={960} {...copy.screenshot} eager />
            </div>
          </div>
        </section>

        {group.slug === "bestand-ausleihe" && <StockModuleLinks locale={locale} previews />}

        {group.slug === "labels-api" && <RealWorldLabels locale={locale} printingLink />}
        <section className="site-section border-y border-border bg-surface">
          <div className="site-shell">
            <p className="site-eyebrow">{de ? "Funktionen im Detail" : "Features in detail"}</p>
            <h2 className="site-heading mt-4">{copy.menuTitle}</h2>
            <div className="mt-10 grid gap-x-10 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
              {copy.items.map((item, index) => {
                const Icon = group.items[index]?.icon;
                return <article key={item.id} id={item.id} className="scroll-mt-28 border-t border-border pt-5 target:border-brand target:bg-brand-soft target:shadow-[0_0_0_12px_var(--color-brand-soft)]">
                  {Icon && <Icon className="size-6 text-brand" strokeWidth={1.6} aria-hidden="true" />}
                  <h3 className="mt-4 text-xl font-semibold leading-7">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-muted-strong">{item.copy}</p>
                  {item.id === "mcp" && (
                    <a href={technicalDocsHref("mcp")} className="site-link mt-4">
                      {de ? "MCP einrichten" : "Set up MCP"}<ArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </article>;
              })}
            </div>
          </div>
        </section>

        <section className="site-section">
          <div className="site-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="site-eyebrow">{de ? "Schritt für Schritt" : "Step by step"}</p>
              <h2 className="site-heading mt-4">{copy.workflowTitle}</h2>
              <p className="mt-5 text-base leading-7 text-muted">{copy.workflowIntro}</p>
              {group.slug === "labels-api" && <Link href={href("/docs#printing")} className="site-link mt-5 inline-block">{de ? "Drucker einrichten und erste Etiketten drucken →" : "Set up a printer and print your first labels →"}</Link>}
            </div>
            <ol className="divide-y divide-border border-y border-border">
              {copy.workflow.map((step, index) => <li key={step.title} className="flex gap-5 py-6"><span className="pt-1 font-mono text-sm text-brand">{String(index + 1).padStart(2, "0")}</span><div><h3 className="text-lg font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-7 text-muted">{step.copy}</p></div></li>)}
            </ol>
          </div>
          <div className="site-shell mt-14">
            <aside className="rounded-xl border border-border bg-surface-muted p-6 sm:p-10">
              <p className="site-eyebrow">{copy.example.eyebrow}</p>
              <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:gap-14">
                <div><h3 className="text-2xl font-semibold leading-8">{copy.example.title}</h3><p className="mt-3 text-base leading-7 text-muted">{copy.example.copy}</p></div>
                <dl className="grid content-start gap-5 sm:grid-cols-3">{copy.example.facts.map((fact) => <div key={fact.label} className="border-t border-border-strong pt-4"><dt className="text-xs leading-5 text-muted">{fact.label}</dt><dd className="mt-2 text-sm font-semibold leading-6">{fact.value}</dd></div>)}</dl>
              </div>
            </aside>
          </div>
        </section>

        {group.slug === "erfassen" && (
          <section className="site-section bg-surface" id="ki-werkzeuge">
            <div className="site-shell grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <h2 className="site-heading">{de ? "Original und Titelbild vergleichen" : "Compare the original and the cover image"}</h2>
                <p className="mt-5 text-base leading-7 text-muted">
                  {de ? "Beim Freistellen bleibt der abgenutzte Griff sichtbar. Ein neu erzeugtes Produktbild kann solche Gebrauchsspuren verdecken. Bewahre für die Übergabe deshalb Fotos vom tatsächlichen Zustand auf." : "Removing the background leaves wear on the handle visible. A new AI-generated product image can hide it. Keep photos of the actual condition for handovers."}
                </p>
              </div>
              <AiPhotoExample locale={locale} />
            </div>
          </section>
        )}

        {group.slug === "raumbuchung" ? (
          <section className="site-section border-y border-border bg-surface">
            <div className="site-shell grid items-center gap-12 lg:grid-cols-2">
              <figure>
                <div className="site-product-frame">
                  <Image src="/marketing/paperlesspaper/room-sign.png" width={800} height={480} sizes="(max-width: 1024px) 100vw, 48vw" alt={de ? "Türschild für Studio 01 mit laufender Besprechung, Endzeit und nächstem Termin" : "Studio 01 door sign showing the current meeting, its end time and the next booking"} className="h-auto w-full" />
                </div>
                <figcaption className="mt-3 text-xs leading-5 text-muted">{de ? "Einzelraumansicht mit Beispieldaten · Buchung mit Anmeldung" : "Single-room view with German demo data · Sign-in required to book"}</figcaption>
              </figure>
              <div>
                <h2 className="site-heading">{de ? "Am Türschild sehen, wann der Raum frei wird" : "See when the room will be free, right at the door"}</h2>
                <p className="mt-5 text-base leading-7 text-muted">{de ? "Auf Paperless Paper liest du die Belegung im Vorbeigehen. In der Einzelraumansicht öffnet der QR-Code den Buchungsbereich für angemeldete Teammitglieder. Für Gäste wählst du eine konfigurierte Anzeige mit öffentlicher Buchung. Der Scan führt dann zur Buchung am eigenen Handy." : "Read the schedule on Paperless Paper as you walk past. In the single-room view, the QR code opens the booking dashboard for signed-in team members. For visitors, choose a configured display with guest booking enabled. Scanning its code lets them book on their own phone."}</p>
                <a href="https://paperlesspaper.de" className="site-link mt-6 inline-flex items-center gap-2">Paperless Paper<ArrowUpRight className="size-4" aria-hidden="true" /></a>
              </div>
            </div>
          </section>
        ) : copy.ios && iosCapture && (
        <section className="site-section border-y border-border bg-surface">
          <div className="site-shell grid items-center gap-12 lg:grid-cols-[0.65fr_1fr] lg:gap-20">
            <figure className="mx-auto w-full max-w-[248px]">
              <div className="overflow-hidden rounded-[36px] border-[6px] border-[#242722] bg-[#242722]">
                <Image src={iosCapture} width={1206} height={2622} sizes="248px" alt={de ? `Open Inventory auf dem iPhone: ${copy.menuTitle}` : `Open Inventory on iPhone: ${copy.menuTitle}`} className="h-auto w-full" />
              </div>
              <figcaption className="mt-4 text-center text-xs leading-5 text-muted">{de ? "Native iOS-App · Beispieldaten" : "iPhone · German interface with demo data"}</figcaption>
            </figure>
            <div>
              <p className="site-eyebrow">{de ? "Auch vor Ort" : "On site, too"}</p>
              <h2 className="site-heading mt-4">{copy.ios.title}</h2>
              <p className="mt-5 text-base leading-7 text-muted">{copy.ios.copy}</p>
              <ul className="mt-6 space-y-3">{copy.ios.points.map((point) => <li key={point} className="flex gap-3 text-sm leading-6"><Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />{point}</li>)}</ul>
              <Link href={href("/app")} className="site-link mt-7 inline-flex items-center gap-2">{de ? "Apps für iPhone und Android" : "Explore the mobile apps"}<ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
        )}

        <section className="site-section">
          <div className="site-shell grid gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-2xl font-semibold">{copy.trustTitle}</h2>
              <p className="mt-4 text-base leading-7 text-muted">{copy.trustCopy}</p>
              {group.slug === "labels-api" && <a className="site-link mt-5" href={technicalDocsHref("api-reference")}>API<ArrowUpRight aria-hidden="true" /></a>}
              {group.slug === "bestand-ausleihe" && <a className="site-link mt-5" href={technicalDocsHref("planning")}>{de ? "Bestandsplanung" : "Stock planning"}<ArrowUpRight aria-hidden="true" /></a>}
              {group.slug === "betrieb-sicherheit" && <a className="site-link mt-5" href={technicalDocsHref("operations")}>{de ? "Betrieb und Backups" : "Operations and backups"}<ArrowUpRight aria-hidden="true" /></a>}
            </div>
            <ul className="space-y-5">
              {copy.trustPoints.map(point => <li key={point} className="flex gap-3 text-sm leading-7"><Check className="mt-1.5 size-4 shrink-0 text-brand" aria-hidden="true" />{point}</li>)}
            </ul>
          </div>
        </section>

        <section className="site-section border-t border-border bg-surface">
          <div className="site-shell grid gap-10 lg:grid-cols-2 lg:gap-20">
            <Link href={href(`/features/${nextGroup.slug}`)} className="group block min-w-0">
              <p className="site-eyebrow">{de ? "Nächster Funktionsbereich" : "Next feature area"}</p>
              <h2 className="mt-4 flex items-center gap-3 text-2xl font-semibold leading-tight sm:text-3xl">{nextCopy.menuTitle}<ArrowRight className="size-6 shrink-0 text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" /></h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-muted">{nextCopy.description}</p>
            </Link>
            <div className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"><FeatureActions locale={locale} slug={group.slug} /></div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}

export function EnglishFeatureDetailPage({ slug }: { slug: string }) {
  const group = getFeatureGroup(slug);
  if (!group || !getEnglishFeatureCopy(slug)) return null;
  return <FeatureDetailContent locale="en" group={group} />;
}
