# Portfolio — Anshuman Mahalley

## Project Overview

Personal portfolio site for Anshuman Mahalley, a Product Manager based in Los Angeles.
The site prioritizes **design over content** — it's a creative experiment and a showcase for recruiters/peers.

- **Stack**: React 18 + Vite + Tailwind CSS
- **Deployment**: Vercel via Git push auto-deploy (branch pushes create preview deployments)
- **Dev server**: `npm run dev` → localhost

## Design Direction

### Aesthetic: Retro FIFA + Minimal + Experimental

The site draws from **1990s FIFA video game title screens** — pixelated, dithered, bold typography over stadium imagery. See `/inspo` folder for reference screenshots.

Key visual elements:
- **Dithered/pixelated backgrounds** inspired by 16-bit era FIFA games
- **Bold, blocky typography** — large name treatment in the style of FIFA International Soccer (1993)
- **Limited color palette** — dark backgrounds, stadium greens, bold reds/whites for text
- **Monospace/pixel fonts** for secondary text
- **"Press Enter" interaction** — keyboard-driven navigation between pages
- **Minimal animations** — subtle, purposeful, no flashy transitions

### Inspiration Sources

- `/inspo/FIFAInternationalSoccer_title.png` — 1993 FIFA title screen (dithered stadium, bold type)
- `/inspo/Gemini_Generated_Image_*.png` — Mockup of landing page with "ANSHU EST 2000" treatment
- [ryOS](https://github.com/ryokun6/ryos) — Retro OS aesthetic, window management, pixel art
- [Alana Goyal](https://www.alanagoyal.com/) — Minimal, content-first, clean typography
- [Virgil Abloh Archive](https://www.virgilabloh.com/) — Bold editorial, Helvetica, archival feel

### Site Structure (MVP)

1. **Landing page** — Full-screen retro FIFA title screen
   - Dithered stadium background
   - Bold "ANSHU" / "EST 2000" name treatment
   - "Press ENTER." prompt at bottom
   - Copyright line: "© 2000 ANSHU"
2. **About/Main page** — Reached by pressing Enter
   - Minimal about-me content
   - Links: LinkedIn, email, Goodreads
   - Retro styling consistent with landing page
3. **FIFA card** — Not in MVP, can be added later

## Workflow Rules

### Design-First Process
1. **Propose designs before implementing** — Describe the approach, reference inspo, get confirmation
2. **Ask for confirmation before pushing** — Never push to remote without explicit approval
3. **Preview locally first** — User will run `npm run dev` to review changes before any deploy
4. **Iterate based on feedback** — User will review and request changes

### Code Conventions
- React functional components with hooks
- Tailwind CSS for styling
- Keep components in `src/components/`
- Assets in `src/assets/`
- No TypeScript (project uses JSX)
- Open to adding libraries (Framer Motion, GSAP, pixel font packages, etc.) as needed

### Git Workflow
- Work on feature branches, not main
- Commit with clear messages
- User will confirm before any `git push`
- Vercel auto-deploys on push to main; branch pushes create preview URLs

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
