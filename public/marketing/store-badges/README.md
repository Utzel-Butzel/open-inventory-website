# Official store badges

Unmodified SVG artwork downloaded on 2026-11-01. Keep the original colors,
lettering, borders and aspect ratios. The shared component displays both badges
at equal heights, 40 px on small screens and 48 px on larger screens, with the App Store first.

## Apple App Store

- [Marketing guidelines](https://developer.apple.com/app-store/marketing/guidelines/)
- [German black badge](https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/de-de) → `app-store-de.svg`
- [English black badge](https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/en-us) → `app-store-en.svg`

## Google Play

- [Official guidelines and localized SVG downloads](https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/?folder=86718)
- `GetItOnGooglePlay_Badge_Web_color_German.svg` → `google-play-de.svg`
- `GetItOnGooglePlay_Badge_Web_color_English.svg` → `google-play-en.svg`

Both store badges link to their public listings, configured as `appStoreUrl`
and `googlePlayUrl` in `lib/site-config.ts`, with localized accessible labels.
