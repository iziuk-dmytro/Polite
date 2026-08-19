# Routes

Last verified: 2026-08-19

## Web App

| Route                   | File                                    | Notes                                                                                                |
| ----------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `/`                     | `apps/web/src/app/page.tsx`             | Static phrase browser page that renders `PhraseBrowser` from the widget public API.                  |
| `/clear`                | `apps/web/src/app/clear/page.tsx`       | Isolated mobile-first Polite Clear validation concept; fictional data only and not production-ready. |
| `/manifest.webmanifest` | `apps/web/src/app/manifest.webmanifest` | PWA manifest route served by the Next app directory.                                                 |

## Mobile App

| Entry point | File                   | Notes                                                                                  |
| ----------- | ---------------------- | -------------------------------------------------------------------------------------- |
| Expo root   | `apps/mobile/index.ts` | Registers `App`, which renders the single-screen RN phrase browser without navigation. |

## Routing Notes

- The web app has two public UI routes; `/clear` is intentionally not linked from the main `/` phrase-browser journey.
- `/clear` is a static learning prototype for E2 interviews. It has no document upload, OCR, AI, backend, payment, or
  automatic submission behavior and does not advance the opportunity beyond E1 by itself.
- `apps/web/next.config.mjs` enables typed routes, security headers, and the `next-intl` plugin.
- Localization is cookie-based and does not add locale-prefixed routes.
- The mobile app currently has no navigation stack or Expo Router routes; it is a single registered root screen.
- No redirects or route constants are defined yet.
