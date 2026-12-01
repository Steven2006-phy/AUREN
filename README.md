# AUREN Creative & Brand Studio — v1.0 foundation

A responsive React + Vite starter for the AUREN web/PWA experience.

## Included
- Responsive landing page and mobile navigation
- Portfolio, services, academy, recommendations, journal, booking and newsletter sections
- PWA web manifest and app icon
- Placeholder content clearly identified for replacement

## Run locally
1. Install Node.js (18+ recommended).
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open the local URL shown by Vite.

## Build
Run `npm run build`. The production site is generated in `dist/`.

## Important before public launch
- Replace sample portfolio entries with approved real projects.
- Replace the placeholder `hello@aurenstudio.com` address with your confirmed business email.
- Connect the booking enquiry to a real backend and add validation, storage and notifications.
- Connect newsletter signup to an email service and obtain consent/privacy wording.
- Add privacy policy, terms, refund policy and cookie/privacy disclosures as applicable.
- Add real social profile URLs.
- Configure HTTPS and test installability on Android.
- The PWA manifest is included; a production service worker/offline caching strategy is still to be implemented.

## Next development milestone
Connect Supabase for authentication, portfolio content management, booking records, client portal and admin access. Never put service-role keys in frontend code.
