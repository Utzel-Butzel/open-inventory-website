const fallbackAppUrl = "http://localhost:3001";

export const appStoreUrl =
  "https://apps.apple.com/us/app/open-inventory-by-polyxo/id6830115776";

export const googlePlayUrl =
  "https://play.google.com/store/apps/details?id=de.polyxo.openinventory";

export const publicDemoUrl =
  "https://demo.openinventory.polyxo.de/login?demo=1";

export function appHref(path = "/") {
  const baseUrl = (
    process.env.APP_URL ??
    process.env.NEXT_PUBLIC_APP_URL ??
    fallbackAppUrl
  ).replace(
    /\/+$/,
    "",
  );
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${normalizedPath}`;
}
