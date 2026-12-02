<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

---

# SergioOS — Project Soul & Multi-Agent Continuity Guide

Before proposing designs, researching artifacts, or modifying code in this repository, read these two foundational documents:

1. **`DESIGN.md`** — Non-negotiable visual art direction (Warm Putty `#DDDAD0`, Archival Paper `#FAF8F3`, India Ink `#1C1B18`, single Terracotta accent `#C24E27`, `Instrument Serif` + `IBM Plex Sans` + `IBM Plex Mono`, Macintosh System 7 / Susan Kare / Swiss editorial print rules, and strict **No AI Slop** guardrails).
2. **`PROJECT_SOUL.md`** — Full project audit, identity/narrative, technical architecture, known bugs/gaps, and the multi-agent workflow (Research Agents → Implementation Agents).

## Quick Operational Rules
- **Static Export:** `next.config.mjs` uses `output: 'export'` with `images: { unoptimized: true }`. Keep all features compatible with static client-side export unless explicitly instructed otherwise.
- **Design Integrity:** Never introduce dark glassmorphism, neon glows, generic `rounded-2xl` web cards inside OS windows, or Lucide icons inside pastel boxes. Every new artifact must feel native to SergioOS's archival desktop workstation.
- **Verification:** Run `npm run lint` and `npm run build` before finishing implementation work, and keep `PROJECT_SOUL.md` updated when new apps, artifacts, or architectural changes land.

