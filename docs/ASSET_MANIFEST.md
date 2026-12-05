# MATRAH — Asset Manifest

Film: **«ليه مبنتحركش؟»** — *The Weight of Starting*
Composition: `MatrahReel` · 1080×1920 · 30 fps · 1350 frames · 45 s
Last updated: 2026-12-04

**Status legend**

- `PRESENT` — in the repository and cleared for its current use.
- `MISSING` — required, not supplied.
- `LOCAL ONLY` — present on the owner's machine, excluded from Git.
- `RETIRED` — part of the previous cinematic baseline; not required for the
  new direction.
- `RESTRICTED` — must not be published without a licence or permission.

No missing asset is referenced directly. Optional media is gated through
`hasStaticAsset()` and skipped safely.

---

## 1. Typography — critical

| Status | Asset | Expected location | Use | Redistribution |
| --- | --- | --- | --- | --- |
| **MISSING** | Foda Naskh | `public/assets/fonts/` | Headings, main statements, highlighted words | **RESTRICTED** — commercial; do not publish until licensed |
| **MISSING** | FS Albert Arabic | `public/assets/fonts/` | Body, explanation, labels, descriptions | **RESTRICTED** — commercial; do not publish until licensed |
| **PRESENT** | IBM Plex Sans Arabic (6 weights) | `public/assets/fonts/` | Temporary technical baseline only | SIL OFL 1.1 — redistributable with `OFL.txt` |

### Font delivery

The exact filenames and formats of Foda Naskh and FS Albert Arabic have not
been confirmed. When the files are delivered:

1. Verify the real filenames, formats and weights.
2. Confirm the licence explicitly allows web embedding and, if desired,
   redistribution.
3. Place the files in `public/assets/fonts/`.
4. Update `src/config/fonts.ts` and `src/config/theme.ts`.
5. Verify Arabic shaping, RTL and legibility at 1080×1920.
6. Update this manifest and `docs/DECISIONS.md`.
7. Keep the files out of Git unless redistribution is permitted.

`public/assets/fonts/FodaNaskh*` and `public/assets/fonts/FSAlbert*` are
already excluded by `.gitignore`.

**Do not substitute another typeface silently.** IBM Plex remains in place
only because the approved files are absent; it is not the final brand face.

See `public/assets/fonts/README.md`.

---

## 2. Reference video

| Status | Path | Notes |
| --- | --- | --- |
| **LOCAL ONLY** | `reference/sample-video.mp4` | Third-party MCP explainer, 79.17 s, 720×1280, 30 fps. Used only for visual analysis. Excluded from Git. |

Do not publish, re-host or redistribute without explicit permission. The
analysis is in `docs/REFERENCE_ANALYSIS.md`.

---

## 3. Voiceover

Real human voiceover only. Egyptian Arabic. No synthetic narration. No music.

The full approved script is in `docs/CONTENT_SCRIPT.md` and
`src/config/scenes.ts`. Do not rewrite it.

### Option A — one master file (recommended)

```text
public/assets/audio/voiceover/voiceover-ar.mp3
```

Exactly 45.000 s (1350 frames) from the first sample, with silence aligned to
the scene windows. Set `voiceoverConfig.mode = 'master'` and `enabled = true`
in `src/config/audio.ts`.

### Option B — one file per scene

| # | Status | Exact filename | Window | Length |
| --- | --- | --- | --- | --- |
| 01 | **MISSING** | `vo-01.mp3` | 0.000–5.000 s | 150 f |
| 02 | **MISSING** | `vo-02.mp3` | 5.000–11.000 s | 180 f |
| 03 | **MISSING** | `vo-03.mp3` | 11.000–17.000 s | 180 f |
| 04 | **MISSING** | `vo-04.mp3` | 17.000–23.000 s | 180 f |
| 05 | **MISSING** | `vo-05.mp3` | 23.000–29.000 s | 180 f |
| 06 | **MISSING** | `vo-06.mp3` | 29.000–35.000 s | 180 f |
| 07 | **MISSING** | `vo-07.mp3` | 35.000–41.000 s | 180 f |
| 08 | **MISSING** | `vo-08.mp3` | 41.000–45.000 s | 120 f |

Set `voiceoverConfig.mode = 'segments'` and `enabled = true`. Each clip starts
at its scene start and must not run into the next scene.

**Delivery:** 48 kHz / 24-bit WAV preferred; 320 kbps MP3 acceptable. Clean,
natural room sound; intimate, close, unhurried. No music, no artificial
reverb, no processing that changes the voice.

**Privacy:** voiceover recordings are the owner's private material.
`public/assets/audio/voiceover/*` is excluded by `.gitignore` except for
`.gitkeep`. Do not commit recordings without explicit permission.

---

## 4. Ambient sound

| Status | Exact filename | Placement | Notes |
| --- | --- | --- | --- |
| **MISSING** | `public/assets/audio/ambient/room-tone-loop.mp3` | Whole film | Seamless 10–20 s loop, very quiet room tone. No music, no traffic, no voices. |

Volume is `0.1` in `src/config/audio.ts`. Enable with
`ambientConfig.enabled = true`.

---

## 5. Sound effects

Subtle diegetic / interface sounds only. These are the **baseline cinematic**
cue names; the new motion-graphics system will need a new cue list once the
storyboard is approved.

| Status | Exact filename | Scene | Absolute start | Volume |
| --- | --- | --- | --- | --- |
| **MISSING** | `fabric-move.wav` | 02 | frame 195 | 0.20 |
| **MISSING** | `paper-shift.wav` | 03 | frame 385 | 0.18 |
| **MISSING** | `chair-creak.wav` | 04 | frame 560 | 0.18 |
| **MISSING** | `laptop-close.wav` | 05 | frame 750 | 0.30 |
| **MISSING** | `breath.wav` | 05 | frame 795 | 0.22 |
| **MISSING** | `notebook-open.wav` | 06 | frame 905 | 0.28 |
| **MISSING** | `pen-writing-loop.wav` | 06 | frame 940 | 0.16 |
| **MISSING** | `laptop-open.wav` | 07 | frame 1090 | 0.30 |
| **MISSING** | `keyboard-soft-loop.wav` | 07 | frame 1140 | 0.14 |

Set `sfxConfig.enabled = true` after adding files. Missing cues are skipped
individually.

---

## 6. Cinematic stills — baseline only

These eight stills belonged to the previous cinematic direction. They are
**RETIRED** for the new motion-graphics system and are not required. They
remain listed so the preserved baseline is documented.

| # | Status | Filename | Scene |
| --- | --- | --- | --- |
| 01 | **RETIRED** | `scene-01-the-stillness.jpg` | The Stillness |
| 02 | **RETIRED** | `scene-02-the-thoughts.jpg` | The Thoughts |
| 03 | **RETIRED** | `scene-03-overwhelmed.jpg` | Overwhelmed |
| 04 | **RETIRED** | `scene-04-the-realization.jpg` | The Realization |
| 05 | **RETIRED** | `scene-05-the-weight.jpg` | The Weight |
| 06 | **RETIRED** | `scene-06-one-small-step.jpg` | One Small Step |
| 07 | **RETIRED** | `scene-07-moving-again.jpg` | Moving Again |
| 08 | **RETIRED** | `scene-08-the-ending.jpg` | The Ending |

No stock or synthetic photography is used in their place.

---

## 7. Licensing summary

| Asset | Licence / status | Public repository |
| --- | --- | --- |
| IBM Plex Sans Arabic | SIL OFL 1.1; `OFL.txt` present | Allowed with licence |
| Foda Naskh | Commercial; terms unconfirmed | **Excluded** |
| FS Albert Arabic | Commercial; terms unconfirmed | **Excluded** |
| Reference video | Third-party; no redistribution permission | **Excluded** |
| Voiceover recordings | Owner's private material | **Excluded by default** |
| Ambient / SFX | To be supplied; ownership to confirm | **Pending** |
| Remotion | Remotion licence (free for individuals/small teams; commercial licence for larger organisations) | Source may be public; check rendering use |
| React / React DOM | MIT | Allowed |
| TypeScript | Apache-2.0 | Allowed |
| ESLint / Prettier | MIT | Allowed |

If ownership or licence is unclear, treat the asset as restricted and flag it
for review. Do not publish on assumption.

---

## 8. Git exclusions

Already excluded by `.gitignore`:

- `reference/` (the sample video)
- `public/assets/audio/voiceover/*` (private recordings)
- `public/assets/fonts/FodaNaskh*`
- `public/assets/fonts/FSAlbert*`
- `node_modules/`, `out/`, `build/`, `dist/`, `.env*`, local tooling

Do not ignore `public/` wholesale. Only restricted files are excluded.

---

## 9. Replacement checklist

- [ ] Deliver and licence Foda Naskh and FS Albert Arabic.
- [ ] Verify filenames, formats, shaping and RTL at 1080×1920.
- [ ] Update the font loader and theme tokens.
- [ ] Record the font decision in `docs/DECISIONS.md`.
- [ ] Deliver the voiceover (master or eight clips) and enable the bed.
- [ ] Deliver room tone and enable the ambient bed.
- [ ] Approve the new SFX list for the motion-graphics cut.
- [ ] Confirm palette usage guidance; there is no fixed ratio (DEC-015).
- [ ] Approve the storyboard, layouts, motion timings and end card.
- [ ] Review the composition with the creator before any final render.
