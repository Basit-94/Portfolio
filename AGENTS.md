# AGENTS.md

Instructions and workflow rules for agents working in `C:\projects\Portfolio`.

## Repository & Domains

- **GitHub Remote:** `https://github.com/Basit-94/Portfolio.git`
- **Production Domain:** `https://basit.is-a.dev` (served via **Vercel**, `CNAME -> cname.vercel-dns.com`)
- **Legacy Config Note:** `wrangler.jsonc` and `README.md` currently reference Cloudflare Workers (`portfolio-dev.basitsiddiqui.workers.dev`). Do not assume Cloudflare deploys `basit.is-a.dev`.

## Branching & Preview Workflow

- **`main`:** Production branch mapped to `https://basit.is-a.dev`. **Do not push/merge work-in-progress redesign changes directly to `main`.**
- **`dev2`:** Active redesign branch. Do all v2 design, component, and asset work here.
- **Preview URL:** Push `dev2` to origin for a Vercel branch preview URL (or run `vercel` after `vercel login`). Only merge `dev2` → `main` once the user explicitly reviews and approves the preview.
- **Verification before commit/push:** Run `npm run build` (`tsc -b && vite build`) and `npm run lint` (`oxlint`).

## v2 Redesign Direction

- **Visual Reference:** `https://grvvvchhl.netlify.app/` (Gaurav Chahal's portfolio)
  - Warm stone/cream light palette (`#e8e4e0` / `#eeeae6`, ink `#1a1818`, muted `#857878`) + warm charcoal dark mode (`#1a1818`, ink `#e8e4e0`)
  - **Onest** variable typography (self-hosted or Google Fonts)
  - Stacked pill page loader using discipline colors
  - Minimal top navigation + live local-time chip (Kolkata, IST)
  - **Physics-based pull-cord** light/dark mode switch (with View Transitions crossfade)
  - Editorial hero with **3D spiral-bound flip calendar** cycling roles/specialties + optional cutout portrait on the right
  - **"Magic happens behind the doors"** arched fluted doors with brass nameplates & handles (one door per engineering discipline, opening into rich project case-study views)
  - **"My story" sticky odometer timeline** with rolling year digits (`0–9`), progress rail, and scroll-linked chapters
  - Clean multi-step **Hire Me / Contact** modal + direct contact modal + editorial footer + circular scroll-progress back-to-top button
- **Keep & Elevate from Current Portfolio:**
  - **Interactive Command Terminal (`Ctrl+K` / `Cmd+K`)** — `help`, `wapsi`, `projects`, `skills`, `cat resume`, `contact`, `sudo hire basit` (with confetti + audio!)
  - **Tactile Web Audio FX** synthesizer (`src/utils/audio.ts`) with mute toggle
  - **Deep Project Case Studies** (Wapsi Top 250 / 13,000+ India, RegDiff, Aura-Attendance, Advanced DSA/LeetCode, BreakHeal)
  - **Resume PDF** download (`/Abdul_Basit_Siddiqui_Resume.pdf`)
  - **Full Content:** Skills Matrix, Zetheta externship, CodeFlow finalist, St. Thomas' College B.Tech CSE '28, email copy + confetti
