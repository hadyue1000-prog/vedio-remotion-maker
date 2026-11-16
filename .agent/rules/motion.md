# Sabeel (سبيل) Motion Graphics & Remotion Studio Rules

Mandatory production architecture, brand system, motion physics, and verification standards for all future Remotion videos in this workspace (`d:\vedio maker\remotion`).

---

## 1. Zero Unapproved Package Installs
- **NEVER** run `npm install` or `npx skills add` in future video tasks without explicitly asking the user first.
- Solve all visual effects (Islamic geometric arches, lattice grids, light beams, kinetic particles, transitions, charts) using already-installed packages (`remotion`, `@remotion/transitions`, `lucide-react`), native SVG, HTML5 Canvas, and CSS inline styling driven by Remotion frame interpolation.
- Do **NOT** install `@remotion/three`, `@remotion/google-fonts`, or `@remotion/noise`. Load `Amiri`, `Cairo`, and `IBM Plex Sans Arabic` via the Google Font stylesheet link defined in `src/shared/brandTheme.ts`.

---

## 2. Strict Per-Video Isolation (CRITICAL)
Whenever asked to create a new video, **ALWAYS** assign it a clean kebab-case slug (e.g., `sabeel-tafsir-01`) and build inside its own isolated folders without modifying existing sibling projects or `src/shared/` behavior:
1. **Code Folder:** `src/projects/<slug>/` containing:
   - `storyboard.md` (written BEFORE coding any scene)
   - `config.ts` (video slug, dimensions, `fps`, scene frame timings, palette overrides if explicitly requested)
   - `scenes/` (`Scene1.tsx`, `Scene2.tsx`, ...)
   - `Main.tsx` (orchestrating scenes via `<TransitionSeries>` / `<Sequence>`, audio, and `BrandOutro`)
2. **Inputs Folder:** `public/inputs/<slug>/` for video-specific audio recitations, voiceovers, and custom images. Reference safely via `staticFile('inputs/<slug>/<filename>')` using Remotion `<Img>` or `<Audio>`.
3. **Registration:** Register `<Composition id="<slug>" ... />` in `src/Root.tsx` alongside existing projects so every video appears independently in Remotion Studio.
4. **Render Output:** Render directly to `out/<slug>.mp4` via `npx remotion render src/index.ts <slug> out/<slug>.mp4`.
5. **Archive & Cleanup:** Once rendered and verified, move the raw source audio from `../00_inbox/` to `../01_archive/<slug>.mp3` and delete any temporary QA stills/scratch outputs outside `out/`.

---

## 3. Official Brand Identity — «سبيل» (Sabeel)
Always import palette, fonts, handle, and logo config from `src/shared/brandTheme.ts` unless explicitly overridden by the user:
- **Channel Handle:** `@سبيل-10` (`BRAND_THEME.handle`, default for `BrandOutro` and channel badges)
- **Direction & Locale:** `dir="rtl"`, `lang="ar"` across every root stage and scene wrapper.
- **Colors:**
  - `primary`: `#BA855E` (Warm Bronze-Terracotta — geometric arches, borders, key highlights)
  - `backgroundDark`: `#14110F` (Deep Warm Espresso — default atmospheric backdrop)
  - `surfaceDark`: `#1F1A16` (Elevated Warm Charcoal Card surface)
  - `backgroundLight`: `#F6F1EA` (Warm Parchment — serene light contrast scenes)
  - `accentGold`: `#E6C9A8` (Soft Champagne Gold — subtle radial glows & light sweeps)
  - `textPrimaryDark`: `#F6F1EA`, `textMutedDark`: `#B8A99A`, `textPrimaryLight`: `#14110F`
- **Typography & Arabic Diacritics Clearance:**
  - `headingFont`: `'Amiri', serif` (Quranic verses, Hadith, dignified classical headlines)
  - `displayFont`: `'Cairo', sans-serif` (modern structural titles, numbers, badges)
  - `bodyFont`: `'IBM Plex Sans Arabic', sans-serif` (explanations, captions, body copy)
  - **Tashkeel Safety Rule:** Always apply `lineHeight: 1.65` to `1.85` and generous vertical padding (`paddingTop`/`paddingBottom` >= `12px–24px`) inside `MaskedReveal` containers so Arabic Tashkeel (تشكيل) and descenders are **NEVER** clipped.
- **Branding Presence:** Include a subtle corner watermark (`sabeel-logo.png`) on content scenes when appropriate and close with `BrandOutro` (`staticFile('shared/sabeel-logo.png')` with inline SVG geometric arch fallback). Maintain calm, dignified spiritual clarity—never harsh neon colors or noisy clutter.
- **Zero Emoji Icons — Real Vector Icons Only:** **NEVER** use Unicode emoji characters (e.g. `⏳`, `⚡`, `🎯`, `✨`, `🖤`, `⚠️`, `⚖️`, `📜`, `🛡️`) in badges, pills, titles, or scenes. Always use real vector icons from `lucide-react` or custom inline `<svg>` paths styled with `BRAND_THEME` colors and stroke widths.

---

## 4. Living 3D Canvas & Zero Static Holds
- **Zero Frozen Frames:** NEVER leave any scene completely static after its entrance settles. Maintain subtle continuous motion through the final frame (`CameraRig` continuous zoom `1.0 -> 1.05`, breathing `#BA855E` / `#E6C9A8` radial glow, floating subtle light dust, or animated SVG `strokeDashoffset` on geometric lines).
- **Snappy Pacing:** Keep idle hold time after a scene's main reveal to **`0.5s–0.8s` max** (`30–48` frames at `60fps`). Target tight, high-retention pacing (`20s–30s` total for short explainers/reels unless long recitation dictates otherwise).
- **3D Depth & Elevation:** Wrap every scene in `CameraRig` (`perspective: 1200px`, subtle continuous `rotateX`/`rotateY` drift, subtle Islamic geometric SVG lattice + radial glow). Elevate foreground cards via `GlassCard` multi-layered shadows (`boxShadow`) and `#BA855E` gradient borders—never flat 2D boxes.
- **Safe Text Reveals:** NEVER animate CSS `width` to reveal Arabic text (this breaks ligatures and clips letters mid-word). Use `MaskedReveal` (`translateX/Y` inside `overflow: hidden` with generous padding) or smooth opacity/scale transforms.

---

## 5. Geometry, Physics & Sound Design
- **Diagram Symmetry:** In comparisons, hierarchies, or flowcharts, anchor SVG connector paths symmetrically to identical edge midpoints across sibling `GlassCard` elements.
- **Zero CSS Animations:** **NEVER** use CSS `transition` or `@keyframes`. Drive 100% of animation from `useCurrentFrame()` and Remotion `spring()` (`{ damping: 15, stiffness: 110, mass: 0.85 }`), always passing `{ extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }` to `interpolate()`.
- **Frame-Synced Studio SFX:** Never rely on background audio alone. Layer offline synthesized studio SFX (`staticFile('sfx/...')`) directly on motion beats at balanced voiceover-friendly gain (`0.2` to `0.4`):
  - `sfx/whoosh.wav` — transitions, light sweeps, wipes
  - `sfx/pop.wav` — cards, badges, sequential list reveals
  - `sfx/impact.wav` — main headlines, Quranic verse reveals, brand lockup

---

## 6. Two-Stage Workflow & Visual Verification
1. Write `src/projects/<slug>/storyboard.md` (frame budget, scene beat breakdown, Arabic copy, SFX placements) BEFORE coding components.
2. Check TypeScript cleanly (`npm run typecheck`) and inspect rendered frames visually in Remotion Studio (`http://localhost:3000`) or rendered PNG stills via browser screenshots to verify RTL alignment, zero overlaps, and unclipped Arabic diacritics.
