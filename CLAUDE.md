# Portfolio — Anshuman Mahalley

## Project Overview

Personal portfolio site for Anshuman Mahalley, a Product Manager based in Los Angeles.
The site prioritizes **design over content** — it's a creative experiment and a showcase for recruiters/peers.

- **Stack**: React 18 + Vite + Tailwind CSS (JSX, no TypeScript)
- **Deployment**: Vercel via Git push auto-deploy
- **Dev server**: `npm run dev` → localhost

## Design Direction

### Aesthetic: Retro FIFA + Minimal + Experimental

The site draws from **1990s FIFA video game title screens** — pixelated, dithered, bold typography over stadium imagery. See `/inspo` folder for reference screenshots.

Key visual elements:
- **Dithered/pixelated backgrounds** inspired by 16-bit era FIFA games
- **Bold, blocky typography** — large name treatment in the style of FIFA International Soccer (1993)
- **Monospace/pixel fonts** for secondary text
- **Keyboard-driven navigation** — Enter, ESC, arrow keys, letter shortcuts
- **Minimal animations** — subtle, purposeful, no flashy transitions
- **Sound design** — key press sounds on interactions, optional background music

### Inspiration Sources

- `/inspo/FIFAInternationalSoccer_title.png` — 1993 FIFA title screen
- [ryOS](https://github.com/ryokun6/ryos) — Retro OS aesthetic, pixel art
- [Alana Goyal](https://www.alanagoyal.com/) — Minimal, content-first
- [Virgil Abloh Archive](https://www.virgilabloh.com/) — Bold editorial, archival feel

## Current Architecture

### Navigation Flow
1. **Landing page** (`LandingPage.jsx`) — Full-screen FIFA title screen, press Enter to continue
2. **Card Carousel** (`CardCarousel.jsx`) — Stacked card deck with D-pad arrow navigation
   - **About card** (`AboutCard.jsx`) — Bio, links, text scramble animation on name
   - **Experience card** (`ExperienceCard.jsx`) — Placeholder, content TBD

### Key Components
| Component | Purpose |
|-----------|---------|
| `App.jsx` | Root router (landing ↔ carousel), audio state |
| `CardCarousel.jsx` | Card stack, animation state machine, theme state |
| `Toolbar.jsx` | Color picker, dark/light toggle, sound toggle |
| `DPadNav.jsx` | Pixel keycap arrow buttons with 3D press effect + sound |
| `useTextScramble.js` | Soulwire-style character scramble animation hook |

### Theming System
- **5 accent colors**: green, red, blue, purple, orange (state in CardCarousel)
- **Dark/light mode** (dark default)
- CSS custom properties: `--accent`, `--selection-text`
- All components receive `accentColor` + `isDark` as props

### Keyboard Controls
| Key | Action |
|-----|--------|
| Enter | Landing → Carousel |
| ESC | Carousel → Landing |
| ← / → | Navigate between cards (also D-pad click) |
| L / E / G | Open LinkedIn / Email / Goodreads (About card only) |

### Unused Files (kept for reference)
`ScoreboardAbout.jsx`, `AboutPage.jsx`, `ExperiencePage.jsx`, `FifaCard.jsx` — previous implementations, not wired into current flow.

## Workflow Rules

### Design-First Process
1. **Propose designs before implementing** — Describe the approach, get confirmation
2. **Ask for confirmation before pushing** — Never push to remote without explicit approval
3. **Preview locally first** — User will run `npm run dev` to review changes before deploy
4. **Iterate based on feedback** — User will review and request changes

### Code Conventions
- React functional components with hooks
- Tailwind CSS for styling (inline styles for dynamic theme values)
- Components in `src/components/`, assets in `src/assets/`, hooks in `src/hooks/`
- Open to adding libraries as needed

### Git Workflow
- Commit with clear messages
- User will confirm before any `git push`
- Vercel auto-deploys on push to main

## About the User

- **Name**: Anshuman Mahalley
- **Role**: Product Manager at TIXR (Series A)
- **Education**: MS Applied Statistics at UCLA (GPA 3.96)
- **Location**: Los Angeles, CA
- **No coding experience** in web development — explain technical decisions clearly
- **Interests**: Chelsea FC, Espresso, Piano, Fantasy Fiction

## Contact Links (for the site)
- Email: mahalleyanshuman@gmail.com
- LinkedIn: linkedin.com/in/anshumahalley
- Goodreads: goodreads.com/review/list/168197447
