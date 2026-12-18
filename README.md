# PitchCraft

**PITCH CRAFT** — *Tantra Utsav • 1-Hour Technical Idea-Pitching Competition*

A responsive Next.js (App Router) + TypeScript + Tailwind CSS challenge hub styled around a **Time / Chronos ("Time Machine")** theme.

## Features
- **Chronos Light & Dark Themes:** Instant theme switcher in the navbar toggling between Deep Temporal Obsidian (`#07090E`) and Daylight Chronometer Ivory (`#F5F1E6`), persisted in `localStorage`.
- **1-Hour Chronometer & Temporal Sprint Track:** Live demo countdown clock (`01 : 00 : 00`) and 4-stage timeline (`60 MIN` Research & Deck Creation → `15 MIN` Submission → `05 MIN` Pitch → `02 MIN` Judges' Q&A).
- **10 Official Problem Statements (`PC-AI-01` – `PC-WD-03`):** Domain filters across 4 technical domains (`AI / ML`, `DATA SCIENCE`, `CYBERSECURITY`, `WEB & APP DEV`), live search, and dark Chronometer Problem Brief modal with `Copy Brief`.
- **Participant PPT Structure (8 + 1 Spare Slide):** Dedicated navigation & interactive 8-slide blueprint (+1 optional spare slide, max 9 total) with blind-judging rules, `Copy 8-Slide Outline`, event rules checklist, and 100-mark judging rubric bars.
- **Sprint Rules Modal:** Switchable modal covering team size (2–3 members), 10 problem statements across 4 domains, 8+1 slide blind-judging structure, AI prohibition policy, and 100-mark rubric.
- **Timekeeper's Log (`/admin`):** Auth-gated organizer portal persisted in `localStorage` to toggle `Active`/`Hidden` status, edit or add statements, preview briefs, and reset to the official 10 problem statements.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser, or visit [http://localhost:3000/admin](http://localhost:3000/admin) for the Timekeeper's Control Room.
