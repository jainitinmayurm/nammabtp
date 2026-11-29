# Namma BTP

**Bengaluru Traffic Vigilance Platform** is a responsive prototype for exploring citizen-facing traffic information and a police command-center experience.

- **Public app:** [nammabtp.lovable.app](https://nammabtp.lovable.app)
- **Police demo:** open **Personnel Login** from the public app footer

## What’s in the prototype

### Public mode

- Bengaluru map with sample VIP movement, waterlogging, roadwork, and incident markers.
- English and Kannada interface options.
- Quick-action demos for challan lookup, towed-vehicle lookup, and SOS.
- Public Eye reporting flow with sample location and category selection.
- Traffic-sign quiz, searchable sample fines, and driving tips.
- Community leaderboard and volunteer registration form.

### ASTraM command center

- Demo badge-ID and simulated biometric verification screen.
- War Room map with sample patrol, ambulance, and drone units.
- Citizen-report review controls and sample operational indicators.
- Green Wave and mass-alert controls with simulated confirmation messages.

## Important: prototype only

This project currently uses demonstration data and browser-only state. It is **not connected to a live police service or backend**. Map markers, reports, leaderboard values, fines, vehicle lookups, patrol positions, broadcasts, and SOS confirmations are examples—not live or authoritative information. Form submissions and progress are not saved between visits.

The ASTraM badge ID (`BTP-ADMIN`) and biometric scan are a demonstration flow, not authentication or an access-control system. Do not use this prototype for emergency response, official traffic decisions, or real citizen-data collection.

The public map loads OpenStreetMap tiles over the internet and applies a visual theme in the app. A network connection is required to load map tiles; offline map support is not configured.

## Run locally

### Requirements

- Node.js and npm
- Internet access for map tiles and remote demo imagery

### Install and start

```sh
git clone <repository-url>
cd <repository-directory>
npm install
npm run dev
```

Vite prints the local development URL after startup.

### Available commands

```sh
npm run dev       # Start the development server
npm run build     # Create a production build
npm run build:dev # Create a development-mode build
npm run preview   # Preview a production build locally
npm run lint      # Run ESLint
```

## Technology

- React 18, TypeScript, and Vite
- Tailwind CSS with shadcn/ui and Radix UI
- React Router for the public and ASTraM demo screens
- React Leaflet and Leaflet for maps
- Framer Motion for interface animations
- Sonner and the project toast components for feedback

## Main screens and source locations

| Screen or area | Location |
| --- | --- |
| Public dashboard and tab navigation | `src/pages/Index.tsx`, `src/components/BottomNav.tsx` |
| Bengaluru map | `src/components/CityMap.tsx` |
| Citizen reporting | `src/components/PublicEyeReport.tsx` |
| Awareness hub and quiz | `src/components/AwarenessHub.tsx` |
| Community and volunteer form | `src/components/CommunityView.tsx` |
| ASTraM demo login | `src/pages/AstramLogin.tsx` |
| ASTraM command center | `src/pages/AstramDashboard.tsx`, `src/components/astram/` |
| App routes and shared providers | `src/App.tsx` |

The public screen is served at `/`. The ASTraM demo flow uses `/astram-login` and `/astram-dashboard`.

## PWA note

The repository includes `public/manifest.json` with app name and display settings. Offline caching and a service worker are not configured in this prototype.

## Continue in Lovable

[Open this project in the Lovable editor](https://lovable.dev/projects/38801a08-75bd-4a8f-a66e-fe56d71f13d2).