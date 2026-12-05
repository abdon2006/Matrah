# MATRAH Reels

Remotion project for **مَطرح (MATRAH)** — an Arabic youth content brand about
psychology, self-awareness and everyday human experience.

- **Tagline:** حكايتنا واحدة
- **Bio:** مساحة نفهم فيها نفسنا.
- **Current film:** «ليه مبنتحركش؟» — *The Weight of Starting*
- **Format:** 1080×1920 · 30 fps · 1350 frames · 45 seconds · Egyptian Arabic
- **Repository:** https://github.com/abdon2006/Matrah

> **Status:** preparation. The working cinematic baseline is preserved, the
> project is documented, and the new **Editorial Motion Graphics** direction
> is approved. A two-scene prototype now exists for visual review; the full
> motion-graphics system is not approved or implemented. The approved Foda
> Naskh / FS Albert Arabic font files are still missing.

---

## What this project is

A reusable Remotion production system for MATRAH's short vertical films. The
current direction communicates through typography, shapes, cards, panels,
diagrams, screen divisions, custom or abstract elements and meaningful motion
— not cinematic footage or a recurring character. These are tools, not a fixed
template.

Brand palette: Terracotta `#B6613E`, Dark Gray `#3B3937`, Antique Cream
`#F9F6F0`, Beige `#E8DCCE`. Antique Cream is the default background; there is
no fixed usage ratio (DEC-015).

The film's script is locked. The production stages, visual rules and decision
log live in the repository so a new developer or AI session can continue
without guessing.

## Technologies

- [Remotion](https://www.remotion.dev/) 4.0.548
- React 19.3.1
- TypeScript 5.9.3
- ESLint 10 + Prettier 3
- Local fonts via `@remotion/fonts`
- Media via `@remotion/media`

## Requirements

- Node.js `^20.19.0 || ^22.13.0 || >=24`
- npm
- A Chromium build for Remotion (normally downloaded automatically)

## Installation

```bash
git clone https://github.com/abdon2006/Matrah.git
cd Matrah
npm install
```

## Development

```bash
npm run studio
```

Open the Studio URL printed in the terminal (default
`http://localhost:3000`). To use a specific port:

```bash
npm run studio -- --port=3030
```

The composition is available at:

```text
http://localhost:3030/MatrahReel
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run studio` | Start Remotion Studio |
| `npm run check` | TypeScript + ESLint validation |
| `npm run lint` | ESLint + TypeScript |
| `npm run compositions` | List registered compositions |
| `npm run build` | Bundle the project |
| `npm run still` | Render a single still to `out/` |
| `npm run render` | Render the full MP4 to `out/matrah-reel.mp4` |

**Do not render the final MP4** until the visual system, storyboard, assets and
audio are approved.

## Composition

| Item | Value |
| --- | --- |
| ID | `MatrahReel` |
| Resolution | 1080×1920 |
| Frame rate | 30 fps |
| Duration | 1350 frames (45.00 s) |
| Scene count | 8 |

Scene timing is declared only in `src/config/scenes.ts`. A boot-time assertion
fails if the total is not exactly 1350 frames.

### Prototype — «إنت كام واحد؟»

`EntKamWahed` is a separate, **unapproved** two-scene prototype for reviewing
the Editorial Motion Graphics direction: a question scene and a burst scene.
It does not replace `MatrahReel` and shares none of its timeline or scenes.

| Item | Value |
| --- | --- |
| ID | `EntKamWahed` |
| Resolution | 1080×1920 |
| Frame rate | 30 fps |
| Duration | 330 frames (11.00 s) |
| Config | `src/config/entKamWahed.ts` |

Scene 01 is 150 frames; Scene 02 is 180 frames. Text, durations, blob geometry
and burst layout live in the config file, not in the scene components.

## Repository structure

```text
.
├── AGENTS.md                 working rules for developers and AI agents
├── docs/
│   ├── PROJECT_CONTEXT.md    purpose, state, architecture, workflow
│   ├── BRAND_GUIDELINES.md   identity, voice, visual language
│   ├── DECISIONS.md          decision log with statuses
│   ├── CONTENT_SCRIPT.md     approved script and scene breakdown
│   ├── VISUAL_THINKING_METHODOLOGY.md  design thinking process
│   ├── REFERENCE_ANALYSIS.md study of the local reference video
│   ├── MOTION_SYSTEM.md      planned motion system (not approved)
│   ├── ASSET_MANIFEST.md     assets, locations, licensing
│   └── asset-manifest.json   machine-readable manifest
├── public/assets/
│   ├── fonts/                local fonts (+ OFL licence)
│   ├── images/               image assets (currently empty)
│   └── audio/                voiceover, ambient, SFX
├── reference/                local reference video (ignored by Git)
├── src/
│   ├── Root.tsx              composition registration
│   ├── compositions/         MatrahReel + EntKamWahed prototype
│   ├── config/               timeline, theme, fonts, audio, assets
│   ├── components/           reusable primitives
│   ├── scenes/               one component per scene
│   └── utils/                deterministic animation helpers
├── remotion.config.ts
└── package.json
```

## Fonts and assets

Approved typography:

- **Foda Naskh** — headings and statements.
- **FS Albert Arabic** — body and supporting text.

Both files are currently **missing** and are commercial typefaces. Do not
substitute another face silently and do not publish restricted files. See
`public/assets/fonts/README.md` and `docs/ASSET_MANIFEST.md`.

IBM Plex Sans Arabic is present as a temporary technical baseline under the
SIL Open Font License 1.1 (`public/assets/fonts/OFL.txt`).

Voiceover, ambient sound and SFX are not supplied. All audio is disabled and
missing files are skipped safely. The voiceover must be a real human
recording; never synthesise it.

The reference video belongs at `reference/sample-video.mp4`. It is third-party
material, used for local analysis only, and is excluded from Git.

## Documentation

Read in this order:

1. `AGENTS.md`
2. `docs/PROJECT_CONTEXT.md`
3. `docs/DECISIONS.md`
4. `docs/BRAND_GUIDELINES.md`
5. `docs/CONTENT_SCRIPT.md`
6. `docs/VISUAL_THINKING_METHODOLOGY.md`
7. `docs/REFERENCE_ANALYSIS.md`
8. `docs/MOTION_SYSTEM.md`
9. `docs/ASSET_MANIFEST.md`

## Licensing

- **Project code:** no open-source licence has been chosen. `package.json`
  marks the package `UNLICENSED`; all rights are reserved unless the owner
  adds a licence.
- **IBM Plex Sans Arabic:** SIL OFL 1.1 — see `public/assets/fonts/OFL.txt`.
- **Foda Naskh / FS Albert Arabic:** commercial; not included. Do not
  redistribute without permission.
- **Reference video:** third-party; not included.
- **Voiceover:** private; not included.
- **Dependencies:** React (MIT), TypeScript (Apache-2.0), ESLint/Prettier
  (MIT). Remotion uses its own licence; check the current terms for your
  organisation before rendering commercially.

## Contributing

Follow `AGENTS.md`. Work in stages, get approval before creative changes, run
`npm run check`, and record decisions in `docs/DECISIONS.md`. Do not commit
secrets, private recordings or restricted assets.
