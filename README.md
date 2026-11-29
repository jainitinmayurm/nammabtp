# Namma BTP

### Bengaluru Traffic Vigilance Platform

A bilingual, mobile-friendly prototype connecting Bengaluru commuters with traffic-awareness tools and an ASTraM-inspired police command-center experience.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=20232A)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?logo=leaflet&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

**[Open the live demo](https://nammabtp.lovable.app/)** · [Open in Lovable](https://lovable.dev/projects/38801a08-75bd-4a8f-a66e-fe56d71f13d2)

> **Prototype notice:** Namma BTP is a demonstration project, not an official Bengaluru Traffic Police service. Its sample information and actions are not live or authoritative.

## The problem and the idea

Bengaluru commuters need a clear way to understand local traffic disruptions, while traffic teams need a shared view of reports and response activity. Namma BTP brings those ideas together in a bilingual public dashboard and a separate police-command demo, using simulated data to illustrate the experience.

## Screenshots

Add screenshots at the paths below to display them in this table. The image files are not included in the repository yet.

| Screenshot | Screenshot |
| --- | --- |
| <img width="3310" height="1847" alt="Prototype 11" src="https://github.com/user-attachments/assets/bde48ed9-d05a-4e28-aad2-c3a3b62b0da1" />
<br>**Home Map** | <img width="2990" height="1865" alt="Prototype_04" src="https://github.com/user-attachments/assets/311f8485-4d96-410f-8dc9-ea5dd8c8cdce" />
<br>**Public Eye Report** |
| <img width="3255" height="1862" alt="Prototype 05" src="https://github.com/user-attachments/assets/ab99edd1-b9a6-4dd4-b083-053069ecb1d2" />
<br>**Learn and Quiz Hub** | <img width="3798" height="3550" alt="Prototype 12" src="https://github.com/user-attachments/assets/f3b7b234-9d62-4ba1-acfb-22ce0b7feee6" />
<br>**ASTraM Command Center** |

## Features

### Public Mode — Citizens

- **Bengaluru obstruction map:** Leaflet map with sample VIP movement, infrastructure, accident, and waterlogging markers; bilingual map legend and marker descriptions.
- **Public Eye reporting:** Mock photo-capture state, a sample MG Road location, category selection for traffic violations, auto-rickshaw issues, and civic hazards, plus a simulated submission confirmation.
- **Karma and community:** In-session Karma points, a sample Top Samaritans leaderboard, and a volunteer-interest form with a demo confirmation.
- **Commuter utilities:** Vehicle-number forms that return sample fine and towing results, plus an SOS action that displays a simulated location-sharing confirmation.
- **Awareness Hub:** Five-question traffic-sign quiz, searchable sample fines, and daily driving tips. Correct quiz answers award demo Karma points.
- **English and Kannada:** Language selection is available in the public interface.

### Official Mode — ASTraM Command Center

- **Personnel demo login:** Badge-ID screen with a simulated biometric scan.
- **War Room map:** Sample Hoysala, Cheetah, ambulance, and drone markers, including simulated movement and a sample ambulance route.
- **Citizen report review:** Mock reports with approve and reject actions and confirmation messages.
- **Intelligence widgets:** Example congestion, junction-attendance, CCTV, and daily-operations figures.
- **Broadcast and control:** Demo Green Wave and mass-alert controls with simulated confirmations.

## Technology

Versions below are taken from the repository's `package.json`.

| Layer | Technology | Purpose |
| --- | --- | --- |
| UI | React `^18.3.1`, React DOM `^18.3.1` | Component-based application and interface rendering |
| Language | TypeScript `^5.8.3` | Typed application source |
| Development and build | Vite `^5.4.19`, `@vitejs/plugin-react-swc` | Local development server and production builds |
| Styling | Tailwind CSS `^3.4.17`, local shadcn-style components, Radix UI | Responsive styling and accessible interface primitives |
| Mapping | React Leaflet `^4.2.1`, Leaflet `^1.9.4` | Bengaluru maps, markers, and map overlays |
| Navigation | React Router DOM `^6.30.1` | Public, login, and dashboard paths |
| Motion | Framer Motion `^12.23.25` | Interface and demo-state animations |
| Icons | Lucide React `^0.462.0` | Interface icons |
| Notifications | Sonner `^1.7.4` and local toast components | Demo feedback messages |

## Project structure

Key files and folders in `src/`:

```text
src/
├── App.tsx                         # Providers and route definitions
├── main.tsx                        # React application entry point
├── components/
│   ├── astram/                     # War Room, reports, intelligence, broadcasts
│   ├── ui/                         # Shared UI primitives
│   ├── AwarenessHub.tsx            # Quiz, knowledge bank, and tips
│   ├── CityMap.tsx                 # Public Bengaluru map
│   ├── CommunityView.tsx           # Leaderboard and volunteer form
│   ├── PublicEyeReport.tsx          # Citizen reporting demo
│   └── ...                         # Header, navigation, tips, and quick actions
├── hooks/                          # Shared React hooks
├── lib/                            # Shared utilities
└── pages/
    ├── Index.tsx                   # Public dashboard
    ├── AstramLogin.tsx             # Personnel demo login
    ├── AstramDashboard.tsx         # Police command-center demo
    └── NotFound.tsx                # Unmatched-path screen
```

## Routes

| Path | Screen |
| --- | --- |
| `/` | Public dashboard with Home, Report, Learn, and Community tabs |
| `/astram-login` | Personnel demo login |
| `/astram-dashboard` | ASTraM command-center demo |

The public footer contains the discreet **Personnel Login** link.

## Getting started

### Prerequisites

- Node.js 20 or newer and npm
- Internet access for online map tiles and remote demonstration imagery

### Install and run

```bash
git clone <repository-url>
cd <repository-directory>
npm install
npm run dev
```

Vite prints the local development URL in the terminal. No `.env` file or API key is required by the current source.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run build:dev` | Create a development-mode build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Demo access

Open `/astram-login` directly, or use **Personnel Login** in the public footer. The mock login accepts the badge ID `BTP-ADMIN`; other badge IDs are rejected. There is no password or real identity check—the biometric animation is simulated and must not be treated as secure authentication.

## Prototype limitations

- The app has no connected backend, database, live police feed, or real-time citizen-report service.
- Map markers, sample fine and towing lookups, leaderboard entries, report cards, patrol assets, CCTV imagery, and command-center statistics are demonstration content.
- Report approval, alert broadcasts, Green Wave actions, volunteer registration, SOS feedback, and quiz rewards are simulated in the interface.
- Karma and form state are held in browser memory and are not saved between visits.
- The public map uses OpenStreetMap tiles; the ASTraM map uses CARTO tiles. Online access is needed to load these map tiles. Offline caching and a service worker are not configured.
- The public dashboard is a web app with a manifest; the repository does not currently configure offline PWA behavior.

Do not use this prototype for emergency response, official traffic decisions, real citizen-data collection, or access control.

## Future scope

- Connect to approved, reliable traffic and incident data sources.
- Add secure personnel authentication and role-based access.
- Persist reports, Karma, and volunteer requests with appropriate privacy and moderation safeguards.
- Integrate verified patrol and ambulance feeds, including real signal coordination where authorized.
- Add offline support and production-ready monitoring.

## Contributing

Contributions are welcome. For a change:

1. Fork the repository and create a focused branch.
2. Make the change and describe its user-facing impact.
3. Run `npm run lint` and `npm run build`.
4. Open a pull request with a concise summary and screenshots for visible changes.

## License

This README identifies the project as MIT-licensed, as requested. A separate root-level `LICENSE` file is not currently present in the repository; add the full MIT license text there before relying on the license designation for redistribution.
