# DESIGN.md — SergioOS Archival Desktop Design System

> Spec-driven art direction for Sergio Sanchez's standalone interactive OS portfolio (`sergio-os`).
> Inspired by classic Macintosh System 7 / Platinum, Susan Kare iconography, `ryo.lu`, and Swiss editorial print.

---

## 1. Visual World & Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| Desktop Putty | `#DDDAD0` | Default warm stippled desktop surface |
| Archival Paper | `#FAF8F3` | Primary window interiors, menubar, dock |
| Window Chrome | `#EFECE3` | Status bars, inactive chrome, Finder sidebars |
| India Ink | `#1C1B18` | `1px` crisp window borders, primary typography, hard offset shadows |
| Terracotta Signal | `#C24E27` | Single semantic accent (status dot, active badges, editorial italic highlights) |
| Sticky Note | `#F5E9AA` | Warm butter-yellow desktop post-it note |
| Terminal Charcoal | `#171614` | Warm phosphor shell interior with `#ECE8DC` & `#D97745` text |

## 2. Typography

- **UI Chrome:** `IBM Plex Sans` (`--font-os-sans`)
- **System / Paths / Terminal:** `IBM Plex Mono` (`--font-os-mono`)
- **Editorial Document Headings:** `Instrument Serif` (`--font-os-serif`, regular + italic)

## 3. Window & Icon Rules

- **Active window:** Crisp `1px solid #1C1B18` border, `5px 5px 0px rgba(28,27,24,0.20)` hard offset shadow, classic horizontal pinstripe titlebar, square close (`×`) and zoom (`□`) controls.
- **Inactive window:** Quiet flat `#E7E3D9` titlebar without pinstripes so focus hierarchy is unmistakable.
- **Icons:** Bespoke crisp vector icons in `src/components/os/OSIcons.jsx` — never generic Lucide icons inside pastel rounded boxes.
- **No AI Slop:** No dark glassmorphism, no glowing radial backgrounds, no Tailwind rainbow badges, no generic `rounded-2xl` web cards inside OS windows.
