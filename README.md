# SergioOS — Archival Interactive Desktop Portfolio

![SergioOS Archival Desktop Preview](./public/og-image.png)

> Interactive archival desktop workstation portfolio for **Sergio Sánchez Fernández** — Telecommunications Engineering (Telematics) & Network Operations Engineer building deterministic AI systems.
>
> **Live:** [sersafer.vercel.app](https://sersafer.vercel.app)

---

## Overview

**SergioOS** reimagines a personal engineering portfolio as a calm, tactile desktop operating system inspired by **Macintosh System 7**, **Susan Kare iconography**, **`ryo.lu`**, and **Swiss editorial print**.

Rather than a scrolling landing page, every section is a native desktop application, technical monograph, or Desk Accessory backed by a single bilingual (`EN / ES`) source of truth and exported as a 100% static Next.js bundle (`output: 'export'`).

---

## Applications & Desk Accessories

| Module | Type | Description |
| :--- | :--- | :--- |
| **`ReadMe.md` / `Léeme.md`** | Core App | Editorial profile dossier with portrait (`FIG.01`), bio, quick links, and key facts. |
| **`Projects` / `Proyectos`** | Core App | Master-detail Finder with `01 Overview`, `02 Architecture` (interactive orthogonal SVG schematics `FIG.02–05`), and `03 Spec` (copyable JSON contracts). |
| **`Terminal — zsh (arm64)`** | Core App | Interactive warm-phosphor shell (`↑/↓` history, `Tab` autocomplete) that inspects projects (`cat systems/01..04`, `neofetch`, `man sergio`) and controls desktop windows (`open`, `tile`, `theme`, `sfx`, `lang`). |
| **`Experience` / `Experiencia`** | Core App | Chronological engineering ledger, skill domains, languages (Native Spanish, Cambridge C1 English), and toolchain. |
| **`Mail` / `Correo`** | Core App | Dispatch composer with editable role-based templates, 1-click `Copy Full Draft`, and prefilled `mailto:`. |
| **`CV.pdf`** | Core App | Live bilingual A4 ATS sheet with native `@media print` styling and direct static PDF downloads (`EN` / `ES`). |
| **`NetWalk.da`** | Retro Minigame | Procedural 100% solvable Spanning Tree routing puzzle (`5×5` & `7×7`) with real-time BFS signal propagation, loop detection, tile locking, WebAudio tones, and `localStorage` best records. |
| **`NetOps.mon`** | Desk Accessory | 3-layer reference topology monitor with deterministic local probe and direct jumps to each layer. |
| **`Thesis.spec`** | Desk Accessory | B.S. Thesis monograph comparing *Vibe Coding vs. Spec-Driven Development* with a client-side deterministic Gate Verifier (`G1–G4`). |
| **`Quick Reader Mode`** | Reading View | Linear Swiss editorial dossier (`#reader`) designed for 20-second scanning and mobile visitors. |

---

## Highlights & Engineering Details

- **Desktop Window Manager:** Draggable and resizable windows (`Size Box`), minimize-to-taskbar, dynamic bottom taskbar (hidden when the desktop is empty, showing only open/minimized windows), lightweight CSS window transitions (`prefers-reduced-motion` aware), `Cmd/Ctrl + K` Quick Launch palette, and `localStorage` state persistence.
- **Full Bilingual Support (`EN | ES`):** Instant switching via Menubar, Control Panel, Terminal (`lang en|es`), or shareable URLs (`?lang=es`).
- **Deep Linking:** Direct hash routes including `#reader`, `#cv`, `#netwalk`, `#netops`, `#thesis`, and `#systems/01..04/[overview|arch|spec]`.
- **Zero-Asset Tactile Audio:** Synthesized mechanical UI clicks and `NetWalk.da` tones built directly on the WebAudio API with global mute control.
- **Archival Design System:** Strictly governed by [DESIGN.md](./DESIGN.md) — Warm Putty (`#DDDAD0`), Archival Paper (`#FAF8F3`), India Ink (`#1C1B18`), single Terracotta accent (`#C24E27`), `Instrument Serif`, `IBM Plex Sans`, `IBM Plex Mono`, and hand-crafted SVG icons in [OSIcons.jsx](./src/components/os/OSIcons.jsx).
- **Reproducible Binary Assets:** Headless CDP scripts generate the downloadable bilingual A4 CV PDFs and the `1200×630` OpenGraph card straight from the exported build (`out/`).

---

## Stack

- **Framework:** Next.js `16.2` (App Router, `output: 'export'`) & React `19`
- **Styling:** Tailwind CSS `v4` (`@tailwindcss/postcss`) + pure CSS motion & `@media print` A4 stylesheet
- **Icons:** Bespoke inline SVG workstation icons + `lucide-react` micro-glyphs
- **Hosting:** Static export deployed on Vercel

---

## Project Structure

```text
sergio-os/
├── DESIGN.md                        # Visual contract & anti-slop guardrails
├── PROJECT_SOUL.md                  # Architecture audit & product specification
├── public/                          # Portrait, OG image (1200x630), static CV PDFs (EN/ES)
├── scripts/
│   ├── generate-cv-pdfs.mjs         # Prints real @media print A4 PDFs from out/
│   └── generate-og.mjs              # Generates archival 1200x630 og-image.png
└── src/
    ├── app/                         # Next.js App Router entry, layout/SEO, globals.css
    ├── data/portfolio.js            # Single bilingual EN/ES source of truth
    └── components/os/
        ├── SergioOS.jsx             # OS shell, window manager, taskbar, mobile OS
        ├── OSApps.jsx               # ReadMe, Projects Finder, Terminal, Ledger, Mail
        ├── NetWalkGame.jsx          # NetWalk.da retro Spanning Tree minigame
        ├── ArchitectureDiagram.jsx  # Interactive SVG schematics (FIG.02-05) & JSON viewer
        ├── DeskAccessories.jsx      # NetOps.mon, Thesis.spec, About, Control Panel
        ├── CVDossier.jsx            # Printable A4 CV & Quick Reader Mode
        └── OSIcons.jsx              # 11 hand-crafted Susan Kare x Swiss SVG icons
```

---

## Local Development & Build

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Lint & Static Export

```bash
npm run lint
npm run build
```

Static output is exported to `out/`.

### Regenerate Static CV PDFs & OG Image

```bash
npm run build
node scripts/generate-cv-pdfs.mjs
node scripts/generate-og.mjs
```

### Deploy to Vercel

```bash
npx vercel deploy --prod
```
