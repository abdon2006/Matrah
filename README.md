# MATRAH — ليه مبنتحركش؟

A production-ready Remotion scaffold for the approved MATRAH vertical film
**«ليه مبنتحركش؟» (The Weight of Starting)**.

| Spec | Value |
| --- | --- |
| Composition | `MatrahReel` |
| Format | 9:16 vertical |
| Resolution | 1080 × 1920 |
| Frame rate | 30 fps |
| Duration | 1350 frames / 45 seconds |
| Language | Egyptian Arabic |
| Direction | Cinematic realism |

The edit is locked to the approved eight-scene storyboard. Final cinematic
stills, voiceover and sound recordings are still supplied by the creator.

---

## Run the preview

```bash
npm install
npm run dev
```

Studio opens at the printed local URL. The composition is listed as
**MatrahReel**. A direct link is usually:

```text
http://localhost:3000/MatrahReel
```

Useful commands:

```bash
npm run check         # TypeScript + ESLint
npm run compositions  # list registered compositions
npm run still         # render one QC still (only when asked)
npm run render        # render the final MP4 (do not run before approval)
```

> The project is intentionally not rendered yet. The creative team must review
> the preview and supply final images, voiceover and sound first.

---

## What is real vs. pending

**Real now**

- Complete eight-scene edit with exact approved timings.
- Deterministic camera moves, colour-grade direction and final fade.
- Local IBM Plex Sans Arabic (six weights) in `public/assets/fonts`.
- Final end card typography and RTL layout.
- Separate voiceover, ambient and SFX audio architecture.
- Clearly labelled production slates wherever a cinematic still is missing.

**Pending from the creator**

- 8 approved cinematic stills (one per scene).
- Human voiceover, either as 8 scene clips or one 45-second master.
- Ambient room tone and subtle diegetic SFX.

No stock photography, synthetic photography or AI voiceover is used.

---

## Replacing the visual placeholders

1. Add the approved still to `public/assets/images/` using the exact filename:

   ```text
   scene-01-the-stillness.jpg
   scene-02-the-thoughts.jpg
   scene-03-overwhelmed.jpg
   scene-04-the-realization.jpg
   scene-05-the-weight.jpg
   scene-06-one-small-step.jpg
   scene-07-moving-again.jpg
   scene-08-the-ending.jpg
   ```

2. Use 1080×1920 minimum (2160×3840 preferred), 9:16, sRGB, JPEG quality 90+.
3. Reload Studio. `CinematicPlate` detects the file automatically and replaces
   the slate. No code edit is required.

If a file is missing, the slate remains. The composition never points at a
broken path or swaps in unrelated stock imagery.

Full specifications, voiceover lines and sound filenames are in
[`docs/ASSET_MANIFEST.md`](docs/ASSET_MANIFEST.md).

---

## Adding the audio

Open `src/config/audio.ts`.

- Set `voiceoverConfig.enabled = true`.
- Choose `voiceoverConfig.mode`:
  - `'segments'` → use `vo-01.mp3` … `vo-08.mp3` (one file per scene).
  - `'master'` → use one `voiceover-ar.mp3` for the whole film.
- Set `ambientConfig.enabled = true` after adding `room-tone-loop.mp3`.
- Set `sfxConfig.enabled = true` after adding the SFX files.

Missing files are skipped safely, so partial deliveries still preview and
render. No background music is permitted.

---

## Architecture

```text
src/
  Root.tsx                      Composition registration (MatrahReel)
  index.ts                      Remotion entry point
  compositions/
    MatrahReel.tsx              Scene sequencing + audio layer
  scenes/
    Scene01.tsx … Scene08.tsx   One component per approved scene
  components/
    SceneWrapper.tsx            Shared scene frame
    CameraMovement.tsx          Deterministic camera push/drift/settle
    CinematicPlate.tsx          Real still or labelled placeholder
    AssetPlaceholder.tsx        Production slate (clearly not final photography)
    LightingGrade.tsx           Cold → warm cinematic grade
    ArabicText.tsx              RTL Arabic typography primitive
    FadeToColor.tsx             Reusable final dissolve into Antique Cream
    EndCard.tsx                 Final brand card (Arabic type, RTL)
    SoundLayer.tsx              Voiceover / ambient / SFX beds
  config/
    scenes.ts                   ALL scene boundaries, durations, moves, grades
    theme.ts                    Brand colours, fonts, safe area
    audio.ts                    Audio cues, volumes and absolute timings
    fonts.ts                    Local font loading
    assets.ts                   Safe asset availability detection
  utils/
    animation.ts                Eased, frame-based animation helpers
```

Scene timings are declared once in `src/config/scenes.ts`. At boot the file
asserts that the eight scenes are contiguous, correctly numbered and total
exactly **1350 frames**. A bad timing edit fails loudly.

---

## Brand guardrails

- Egyptian Arabic, intimate and calm; never preachy or hype.
- No background music, no synthetic voiceover.
- No subtitles, captions or on-screen voiceover text.
- Hard cuts between scenes; no flashy transitions.
- Cold light for anxiety and conflict; warm light for hope and resolution.
- Same character, hair, clothing, room, desk and props in every shot.
- The only final on-screen copy is the approved end card.

Read [`AGENTS.md`](AGENTS.md) before editing.

---

## Notes

- Remotion 4.0.548, React 19.3.1, TypeScript 5.9.3.
- Remotion licence: this project is for the MATRAH team; check
  [Remotion licensing](https://www.remotion.dev/docs/license) if the team grows
  beyond the free-use threshold.
- Font licence: SIL Open Font License, included at
  `public/assets/fonts/OFL.txt`.
