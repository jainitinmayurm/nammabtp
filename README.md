# Namma BTP IDTL Project

Project Name: Namma BTP (Bengaluru Traffic Vigilance Platform)

Goal: Create a comprehensive, city-wide Progressive Web App (PWA) for Bangalore Traffic Police. It serves two distinct user bases: Citizens (Public Mode) and Police Personnel (Station & HQ Modes).

Tech Stack: React, Tailwind CSS, Shadcn UI, Supabase (Auth, Database, Realtime), Mapbox GL.

Design Aesthetic:

Theme: "Cyber-Physical" (Dark Mode by default).

Palette: Navy Blue (#0f172a) backgrounds, Neon Cyan (#06b6d4) for data, Warning Orange (#f97316) for construction, Purple for VIP Movement, and Signal Red (#ef4444) for emergencies.

Bilingual: Top navigation bar must have a toggle for English / Kannada.

--- PART 1: PUBLIC MODE (CITIZENS) ---

1. Hero Feature: The Live Obstruction Map

Map Interface: Full-screen interactive map of Bangalore.

Dynamic Layers (Toggles):

🟣 VIP Movement: Purple lines showing routes to avoid (Data sourced from Police).

🚧 Infrastructure: Orange cones for "White-topping" or Metro work (shows "Expected Completion Date").

🔴 Accidents/Congestion: Red zones based on real-time user reports.

💧 Waterlogging: Blue icons for flooded underpasses.

Auto-Jurisdiction: Displays current location context: "You are in Hulimavu Traffic Limits."

2. "Public Eye" Reporting & Gamification

Context-Aware Reporting: User snaps a photo -> Location auto-tagged -> Select Category.

Categories:

Violations: No Helmet, Signal Jump, Wrong Side.

Auto-Rickshaw: Refusing Ride, Faulty Meter, Demanding Excess Fare.

Civic: Broken Signal, Pothole.

Gamification: "Karma Points" system. Users earn points for verified reports. Show a "Top Samaritans" leaderboard.

3. Emergency & Utilities (The "Toolbox")

SOS Button: A persistent Red button. On click: Shares live location with nearest Station + 108 Ambulance + Emergency Contacts.

Towing Locator: Input Vehicle Number -> Show which Police Yard the car was towed to (with Map link).

Fine Checker: Check pending challans via vehicle number.

4. Awareness & Education Hub

Daily Tips: Card carousel showing "Smart Driving Tips" (e.g., "Heavy rain expected in Hebbal: Use fog lights").

Knowledge Bank: Searchable list of Traffic Signs & Fines.

Quiz Mode: A mini-game "Know Your Signs" to educate users.

--- PART 2: OFFICIAL MODE (POLICE) ---

1. Station Admin (e.g., Hulimavu Station)

Map Control: Ability to "Draw" a VIP route or "Drop" a Construction pin on the map, which instantly updates the Public View.

Incident Feed: Kanban board (Incoming -> Verified -> Resolved) to manage citizen reports.

Patrol Management: Live GPS tracking of "Cheetah" (Bikes) and "Hoysala" (Jeeps) within their jurisdiction.

2. HQ Command (Super Admin)

City-Wide War Room: Heatmap of the entire city showing report density.

Station Analytics: Compare performance (e.g., "Hulimavu resolved 50 tickets today").

Broadcasting: Push "City-Wide Alerts" (e.g., "Orange Alert: Avoid Outer Ring Road").

--- DATABASE SCHEMA (SUPABASE) ---

users: (id, phone, karma_points, language_pref)

stations: (id, name, lat, long, jurisdiction_polygon, phone_contact)

obstructions: (id, type [VIP/CONSTRUCTION/ACCIDENT], lat, long, description, status, end_time)

reports: (id, user_id, station_id, category, image_url, status, lat, long)

towed_vehicles: (id, reg_number, station_id, yard_location)

education_content: (id, title, content_text, type [TIP/RULE])

Instruction: Start by generating the Public Mode Dashboard. It should feature the Live Map prominently at the top, followed by a "Quick Actions" grid (Report, Towing, SOS) and the "Traffic Awareness" cards at the bottom. Ensure the design is responsive for mobile.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://nammabtp.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/38801a08-75bd-4a8f-a66e-fe56d71f13d2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
