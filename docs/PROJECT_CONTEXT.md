# MATRAH Reels — Project Context

## What this is

A Remotion project for **MATRAH (مَطرح)**, an Arabic youth content brand about
psychology, self-awareness and everyday human experience.

The preserved baseline film is **«ليه مبنتحركش؟»** (*The Weight of Starting*): a
45-second vertical piece about the paralysis that looks like laziness but is
usually overload.

- Composition: `MatrahReel`
- 1080×1920 · 30 fps · 1350 frames · 45.00 s
- Language: Egyptian Arabic
- Format: Instagram Reels / TikTok

The current build is **«إنت كام واحد؟»** — see
[DEC-016](DECISIONS.md). It ships as its own composition and never touches the
baseline.

- Composition: `EntKamWahed`
- 1080×1920 · 30 fps · 3255 frames · 108.50 s
- Seven scenes plus an outro; config in `src/config/entKamWahed.ts`

«المقارنة» is the newest build — see [DEC-018](DECISIONS.md). Four scenes, one
thin-line stick figure, shared dark stage with ground line and ambient glow.

- Composition: `Comparison`
- 1080×1920 · 30 fps · 1320 frames · 44.00 s
- Config in `src/config/comparison.ts`; look still awaiting owner review

## Current state

The repository contains a working Remotion foundation and a completed
**cinematic** baseline (eight scenes, stills placeholders, camera moves,
lighting grades, end card, audio architecture).

The visual direction has since changed to **Editorial Motion Graphics /
Structured Visual Storytelling**. The cinematic baseline is preserved in Git
(tag `checkpoint-cinematic-baseline`) and in the current scene components, but
it is no longer the target style. A full editorial build of «إنت كام واحد؟»
now exists as `EntKamWahed`; its layouts and motion timings are still awaiting
owner approval.

The preserved cinematic components are not templates for the new direction.
In particular, `SceneWrapper` defaults to Dark Gray; editorial scenes should
set their own background (Antique Cream by default) or use a new wrapper. The
preserved placeholder slate still carries its original cinematic copy; it is
intentionally unchanged so the baseline renders as it did.

Current blockers:

- Foda Naskh and FS Albert Arabic font files are not in the repository.
- The 8 cinematic stills were never supplied and are no longer required for
  the new direction. The voiceover, room tone and SFX are still missing and
  remain required.
- The reference video is available locally at `reference/sample-video.mp4`
  and is intentionally excluded from Git.
- Final layouts, motion timings and end card are not approved. Palette usage
  follows DEC-015; there is no fixed palette ratio.

## Architecture

```text
src/
├── Root.tsx                  composition registration
├── compositions/
│   └── MatrahReel.tsx        sequences the eight scenes + audio
├── config/
│   ├── scenes.ts             timeline, content, scene metadata (single source)
│   ├── theme.ts              colour, typography and safe-area tokens
│   ├── audio.ts              voiceover / ambient / SFX cue map
│   ├── assets.ts             safe static-asset detection
│   └── fonts.ts              local font loading
├── components/               reusable primitives
├── scenes/                   one component per scene
└── utils/                    deterministic animation helpers
```

Key invariants:

- Scene timing is declared only in `src/config/scenes.ts`; a boot-time
  assertion fails if the total is not exactly 1350 frames.
- Every animation is frame-based and deterministic.
- Missing media is skipped through `hasStaticAsset()`.
- Arabic text goes through `ArabicText` (RTL, no letter-spacing).

`src/config/scenes.ts` is the timeline and cinematic metadata for the current
film. It is not the editorial scene model for future films; a new film may
need its own scene configuration.

## Production workflow

1. Repository audit (read-only).
2. Reference analysis.
3. Visual system proposal and approval.
4. Motion system proposal and approval.
5. Storyboard and scene planning.
6. Implementation.
7. Preview and iteration.
8. Audio integration.
9. Final render.

Stages 3–5 must be approved before implementation. The current task stops
before the motion-graphics build.

## Source of truth

| Topic | File |
| --- | --- |
| Working rules | `AGENTS.md` |
| Decisions | `docs/DECISIONS.md` |
| Brand | `docs/BRAND_GUIDELINES.md` |
| Script | `docs/CONTENT_SCRIPT.md` |
| Design thinking | `docs/VISUAL_THINKING_METHODOLOGY.md` |
| Reference study | `docs/REFERENCE_ANALYSIS.md` |
| Motion plan | `docs/MOTION_SYSTEM.md` |
| Assets and licensing | `docs/ASSET_MANIFEST.md` |
| Setup and commands | `README.md` |

## Environment

- Node.js `^20.19.0 || ^22.13.0 || >=24`
- npm
- Remotion 4.0.548, React 19.3.1, TypeScript 5.9.3
- Studio: `npm run studio` → `http://localhost:3000` by default
- Validation: `npm run check`
- Composition list: `npx remotion compositions`
