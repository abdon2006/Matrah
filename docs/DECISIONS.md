# MATRAH Reels — Decision Log

Chronological record of decisions that affect the project. The repository is
the source of truth; chat history is not.

**Status values:** Approved · Pending · Rejected · Superseded

> Dates marked "recorded" are the date the decision was written into this
> repository, not necessarily the date it was first made.

---

## DEC-001 — Vertical 45-second Remotion baseline

- **Date recorded:** 2026-12-04
- **Decision:** Keep `MatrahReel` at 1080×1920, 30 fps, 1350 frames (45.00 s),
  with eight scene windows and a single centralized timeline.
- **Reason:** The film was written and timed for a 45-second vertical Reel.
  The format is a production constraint, not a creative preference.
- **Status:** Approved
- **Constraints:** Scene boundaries live only in `src/config/scenes.ts`. The
  boot-time assertion must keep the total at exactly 1350 frames. Any change
  requires explicit approval and a new decision entry.

---

## DEC-002 — Cinematic character direction

- **Date recorded:** 2026-12-04 (historical)
- **Decision:** The first build used a recurring young Egyptian man, cinematic
  rooms, camera moves, lighting grades and still-image plates.
- **Reason:** It was the original storytelling approach for the film.
- **Status:** Superseded
- **Constraints:** The code and the Git tag `checkpoint-cinematic-baseline`
  preserve this work. It is no longer the target visual direction and must not
  be extended or reintroduced without a new approved decision.

---

## DEC-003 — Editorial motion graphics direction

- **Date recorded:** 2026-12-04
- **Decision:** The current production system uses **Editorial Motion
  Graphics / Structured Visual Storytelling**: typography, cards, panels,
  screen divisions, diagrams, connected elements, hierarchy and meaningful
  motion. No recurring character and no cinematic footage are required.
- **Reason:** The idea itself should carry the visual interest; character and
  cinematic production added complexity without serving the current format.
- **Status:** Approved
- **Constraints:** Do not copy the reference video's colours, typography,
  branding, subject or creator identity. The script determines the visual
  technique. Motion must explain, not decorate. The flexible toolset and
  timing clarifications are recorded in DEC-015.

---

## DEC-004 — Typography: Foda Naskh + FS Albert Arabic

- **Date recorded:** 2026-12-04
- **Decision:** Foda Naskh is the heading/display face. FS Albert Arabic is the
  body/supporting face. This supersedes all earlier font decisions.
- **Reason:** The brand requires a distinct Arabic editorial voice: a Naskh
  display face for statements and a clean Arabic sans for explanation.
- **Status:** Approved (implementation pending)
- **Constraints:** The font files are not yet in the repository. Do not
  silently substitute IBM Plex Sans Arabic or another face. The current Plex
  loader is a temporary technical baseline only. Verify shaping, RTL and
  legibility at 1080×1920 before approval. Redistribution rights must be
  confirmed before any font file is committed to the public repository.

---

## DEC-005 — Brand palette fixed (superseded)

- **Date recorded:** 2026-12-04 (historical)
- **Decision:** Keep Terracotta `#B85C38`, Antique Cream `#F9F6F0`, Warm
  Charcoal `#2C2A29` and Soft Earth `#D4A373`. The distribution/proportion of
  these colours across layouts was not approved.
- **Reason:** The colours were the established brand assets at the time.
- **Status:** Superseded by DEC-013 (colour codes) and DEC-015 (usage
  guidance; no fixed ratio)
- **Constraints:** Historical entry. The hex values are retired. Use the
  DEC-013 palette and the DEC-015 usage guidance. Do not impose a fixed ratio
  or a "dark mode" rule.

---

## DEC-006 — Locked script and voiceover

- **Date recorded:** 2026-12-04
- **Decision:** The approved Egyptian Arabic script and voiceover lines are
  locked. They are extracted to `docs/CONTENT_SCRIPT.md` without changes.
- **Reason:** The writing is the creative core of the film; technical
  refactoring must not alter it.
- **Status:** Approved
- **Constraints:** No rewriting, shortening, "improving" or re-recording by an
  AI. Any script change requires explicit owner approval and a new decision.

---

## DEC-007 — Audio: human voice, no music

- **Date recorded:** 2026-12-04
- **Decision:** Three beds only: the owner's real voiceover, subtle ambient
  room tone, and minimal diegetic/interface SFX. No background music. No
  synthetic voiceover.
- **Reason:** Intimacy and honesty; music and synthetic narration would change
  the brand's voice.
- **Status:** Approved
- **Constraints:** All beds stay disabled until files are delivered. Missing
  files must be skipped safely. Sound never overpowers the voice.

---

## DEC-008 — Reference video is local-only

- **Date recorded:** 2026-12-04
- **Decision:** The external MCP reference video is stored at
  `reference/sample-video.mp4`, used only for local visual analysis, and
  excluded from Git and from the public repository.
- **Reason:** It is third-party material. Its subject, branding and identity
  are not ours to publish or copy.
- **Status:** Approved
- **Constraints:** Do not upload, re-host or redistribute the file without
  explicit permission. Do not copy its visual identity into MATRAH.

---

## DEC-009 — Public repository with restricted assets excluded

- **Date recorded:** 2026-12-04
- **Decision:** Publish the source, documentation and original project code in
  a public GitHub repository, while excluding private recordings, the
  reference video, commercial font files, secrets and local tooling.
- **Reason:** Other developers and AI tools should be able to inspect,
  understand and continue the project without receiving restricted assets.
- **Status:** Approved
- **Constraints:** Only files cleared for public distribution may be staged.
  IBM Plex Sans Arabic is SIL OFL and may be redistributed with its licence.
  Foda Naskh and FS Albert Arabic must not be published until their licences
  explicitly allow it.

---

## DEC-010 — Font redistribution review

- **Date recorded:** 2026-12-04
- **Decision:** Treat Foda Naskh and FS Albert Arabic as restricted until a
  licence confirms redistribution. Keep them out of Git and document how a
  developer supplies them locally.
- **Reason:** Both are commercial/third-party typefaces; unclear licensing is
  not permission.
- **Status:** Pending
- **Constraints:** If the owner obtains a redistribution licence, record it
  here and update `.gitignore`, the manifest and the README before committing
  the files.

---

## DEC-011 — Final layouts, motion timings and end card

- **Date recorded:** 2026-12-04
- **Decision:** None yet. These are creative decisions reserved for the owner
  after reference analysis and visual review.
- **Reason:** The preparation phase must not invent the visual system.
- **Status:** Pending
- **Constraints:** Do not implement final layouts, animation timings or
  end-card design until approved in this log. Palette usage follows DEC-015;
  there is no fixed palette ratio to approve.

---

## DEC-012 — External Brand Bible reconciliation

- **Date recorded:** 2026-12-04
- **Decision:** The external Brand Bible (V3) is not stored in this repository.
  Its recorded status — including the reported decision D-035 that the video
  format was cancelled in favour of the carousel — conflicts with this Reel
  production brief and must be reconciled by the owner.
- **Reason:** The repository cannot verify external decisions, and an
  unwritten change must not silently override the documented brand record.
- **Status:** Pending
- **Constraints:** Before production continues, log the superseding decision
  in the Brand Bible and mirror its outcome here. Do not treat this Reel as
  the primary format until that decision is recorded.

---

## DEC-013 — Official palette codes updated

- **Date recorded:** 2026-12-04
- **Decision:** Adopt the latest approved palette:

  | Colour | New code | Replaces |
  | --- | --- | --- |
  | Terracotta | `#B6613E` | `#B85C38` |
  | Dark Gray | `#3B3937` | Warm Charcoal `#2C2A29` |
  | Antique Cream | `#F9F6F0` | unchanged |
  | Beige | `#E8DCCE` | Soft Earth `#D4A373` |

- **Reason:** The latest brand brief defines these codes as the current
  palette. The previous codes are retired and must not be used in new work.
- **Status:** Approved
- **Constraints:** The colour values in `src/config/theme.ts` are updated. The
  legacy token keys `warmCharcoal` and `softEarth` are retained only for
  component compatibility; they now resolve to Dark Gray and Beige. Do not
  redesign components or layouts as part of this change. Palette usage is
  recorded in DEC-015; there is no fixed ratio. Update any future asset or
  design that still uses the retired codes.

---

## DEC-014 — Visual Thinking Methodology adopted

- **Date recorded:** 2026-12-04
- **Decision:** Adopt `docs/VISUAL_THINKING_METHODOLOGY.md` as the permanent,
  mandatory thinking process for visual design, scene development,
  storyboarding and motion design. `AGENTS.md` now requires reading it before
  any such task.
- **Reason:** The project needs a stable, repository-based reference so future
  sessions analyse the voiceover, idea, emotion, hierarchy and motion in the
  same order instead of starting from shapes or templates.
- **Status:** Approved
- **Constraints:** This is a documentation and process decision. It does not
  change the composition, scene timings, script, palette, typography or any
  visual implementation. It does not approve layouts, motion timings or a
  fixed palette ratio. If the methodology conflicts with another documented
  rule, the conflict must be surfaced and resolved through a new decision
  rather than silently overridden.

---

## DEC-015 — Editorial toolset, timing and palette usage clarified

- **Date recorded:** 2026-12-04
- **Decision:** Record the currently approved working rules:
  - The editorial system uses a flexible toolset: typography, shapes, cards,
    panels, split compositions, diagrams, connected elements and custom,
    organic or abstract elements. Cards and diagrams are not defaults, and not
    every scene is typography-only.
  - Motion timing is flexible. An element may appear before, with or after the
    voiceover; there is no fixed duration for every element. Motion must still
    serve introduction, attention, explanation or breathing.
  - The palette has no fixed usage ratio. Antique Cream is the default
    background in most scenes; Terracotta is the primary accent; Dark Gray is
    used only when a specific scene needs it and is not a dark-mode
    alternative; Beige is a supporting tone.
  - The preserved cinematic composition, scenes and components stay in the
    repository. They are a baseline, not the current target style.
- **Reason:** The previous documentation implied a fixed card-led template, a
  fixed voiceover timing rule and a pending palette ratio. Those implications
  conflict with the approved direction and caused ambiguity before production.
- **Status:** Approved
- **Constraints:** This is a clarification and cleanup decision. It does not
  change the composition, scene timings, script, palette codes, typography or
  any visual implementation. It does not approve layouts, motion timings or an
  end card. Those remain pending under DEC-011.

---

## DEC-016 — «إنت كام واحد؟» is its own composition

- **Date recorded:** 2026-12-05
- **Decision:** The new 108.5-second film «إنت كام واحد؟» ships as a separate
  composition, `EntKamWahed` (1080×1920, 30 fps, 3255 frames, seven scenes plus
  an outro). It lives in `src/config/entKamWahed.ts`,
  `src/compositions/EntKamWahed.tsx` and `src/scenes/entKamWahed/`.
  `MatrahReel`, `src/config/scenes.ts` and `src/scenes/Scene01–08.tsx` stay
  untouched.
- **Reason:** The new brief asks for a 90–110 s film with its own copy and
  timeline, while DEC-001, DEC-015 and the Git tag
  `checkpoint-cinematic-baseline` require the 45-second baseline to stay
  runnable. Reusing the `MatrahReel` ID or its `SceneXX.tsx` filenames would
  have overwritten preserved work with no preview path back.
- **Status:** Approved (structure only)
- **Constraints:**
  - Scene copy, layout, timing and blob geometry live only in
    `src/config/entKamWahed.ts`; scene components never declare their own text
    or start frames.
  - The film uses one organic shape family generated deterministically from
    fixed seeds. No `Math.random()`, no CSS transitions, no per-letter Arabic
    animation.
  - No voiceover, music or logo. Audio remains disabled until real recordings
    are delivered.
  - Typography still resolves to the IBM Plex Sans Arabic baseline;
    `theme.fonts.heading` and `theme.fonts.body` are the two swap points once
    Foda Naskh and FS Albert Arabic arrive (DEC-004, DEC-010).
  - This decision approves the structure, not the look. Scene layouts, motion
    timings and the outro remain **Pending** owner review (DEC-011).

---

## DEC-017 — «المقارنة» is its own composition (palette exception)

- **Date recorded:** 2026-12-10
- **Decision:** The 44-second film «المقارنة» ships as a separate composition,
  `Comparison` (1080×1920, 30 fps, 1320 frames, four scenes). It lives in
  `src/config/comparison.ts`, `src/compositions/Comparison.tsx` and
  `src/scenes/comparison/`. `MatrahReel` and `EntKamWahed` are untouched.
- **Palette:** the owner requested the pre-DEC-013 codes for this film —
  Terracotta `#B85C38` and Soft Earth `#D4A373`. Dark Gray stays at the
  currently approved `#3B3937`. The three values are scoped to this
  composition in `PALETTE` (`src/config/comparison.ts`); `src/config/theme.ts`
  is unchanged, so the other two films keep the DEC-013 palette.
- **Reason:** The brief asks for a single abstract figure and a constant dark
  background across all four scenes, which is a deliberate departure from
  DEC-015's "Antique Cream is the default background". The owner also asked for
  a quieter, more restrained look than «إنت كام واحد؟», and fixed the length at
  roughly 44 seconds.
- **Status:** Superseded by DEC-018 (visual system, palette, permanent
  bubble/orbit/meter and locked length). The composition split, script and
  file layout from this decision still stand.
- **Constraints:**
  - Copy, layout, timing, figure geometry, icon set and meter values live only
    in `src/config/comparison.ts`. Scene components declare no text or start
    frames. A boot-time assertion fails if the film is not exactly 1320 frames.
  - The full approved script is stored verbatim in `CONTENT.voiceover` for the
    recording. It is **not** rendered on screen. On-screen lines are short,
    approved fragments in `CONTENT.captions` (AGENTS.md §8 still applies).
  - The whole film uses one hard cut per scene boundary. The cut into scene
    three is intentional and must not become a crossfade: the 72-frame (2.4 s)
    freeze is the film's main visual beat.
  - Dark Gray `#3B3937` is the background in all four scenes for this film
    only. DEC-015 remains in force for every other composition.
  - The figure is one abstract shape: tilted head ellipse plus an organic
    torso, Terracotta, gap 48 px of 568 px total height (8.5%). No face, no
    character, no cinematic footage.
  - All graphics are drawn as SVG in code: four icons, the thought bubble and
    the energy meter. No PNG icon set is used.
  - No audio is bundled. The voiceover and the ambient/SFX beds stay disabled
    until real recordings are delivered (DEC-007).
  - The closing mark is the «مَطرح» wordmark, as in the `EntKamWahed` outro.
    The abstract standalone mark is **not** used, because no logo file exists in
    the repository and no approved SVG mark exists.
  - Typography still resolves to the IBM Plex Sans Arabic baseline (DEC-004,
    DEC-010).
  - This decision does not approve the film visually. Scene layouts, motion
    timings and the ending remain **Pending** owner review.

---

## DEC-018 — «المقارنة» rebuilt on the reference visual system

- **Date recorded:** 2026-12-10
- **Decision:** The owner approved a full visual rebuild of `Comparison` on the
  reference video's visual system, adapted to the brand. This supersedes the
  visual parts of DEC-017 (character, scoped palette exception, permanent
  bubble/orbit/meter, locked 1320-frame length). The composition ID, script,
  scene order and `MatrahReel`/`EntKamWahed` separation stay unchanged.
- **Reason:** The filled abstract figure plus one repeated bubble/orbit/meter
  composition could not carry the narration's changing meanings. The reference
  proved that one stage, one thin-line character, semantic colour and a
  different diagram per idea reads better and calmer.
- **Status:** Approved (architecture and palette; final look Pending review
  of the rendered film)
- **Constraints:**
  - One shared stage across all four scenes: Dark Gray `#3B3937` surface,
    radial ambient glow, gentle vignette and a single ground line at y=1330.
  - The character is a thin-line stick figure (circular head outline, torso,
    arms, legs; no face), drawn as SVG with deterministic frame-based joints
    for walk, lean, crouch and head turns. The filled `FigureShape` character
    is removed from this composition; no second character style is kept here.
  - Official DEC-013 palette only: Cream `#F9F6F0` = self/primary,
    Terracotta `#B6613E` = tension/emphasis, Beige `#E8DCCE` = secondary
    echoes, Dark Gray = surface. The DEC-017 codes `#B85C38`/`#D4A373` and the
    green/yellow/red meter colours are no longer used anywhere in this film.
  - The thought bubble, orbiting icons and energy meter are retired as
    permanent elements (owner wording: their meaning is kept, their form is
    not). Pressure is shown with ropes from the shoulders, posture and
    dimming light. Glyphs appear only inside scenes, attached to echoes,
    rope ends or the ground.
  - Headlines are short verbatim script fragments in the upper third. The
    accent line is emphasised with a terracotta underline stroke drawn on,
    not with coloured text (contrast on Dark Gray).
  - Motion is draw-on, fade and morph with `easeSoft`; no springs, no orbit
    rotation, no random jitter. Stillness is held deliberately, including the
    scene-3 freeze, which now releases into a morph instead of a hard cut.
  - Scene durations (≈1320 frames total) are estimates until the real
    voiceover is recorded; the boot-time length assertion from DEC-017 is
    removed. Retime to the recording, keeping quiet pauses.
  - Scene 4 keeps one chosen direction: the dumbbell glyph lands on the
    ground beside the figure, which then walks forward over small ground
    stones, closing on the «مَطرح» wordmark.
  - No audio is bundled and no SFX assets were invented. Audio folders remain
    empty; the film renders silent until real recordings are delivered
    (DEC-007). Typography remains the IBM Plex Sans Arabic temporary baseline
    (DEC-004, DEC-010). No logo file exists in the repository, so the wordmark
    stands in for the abstract mark.

---

## DEC-019 — «المقارنة»: organic strands and physical head movement

- **Date recorded:** 2026-12-11
- **Decision:** Two surgical refinements to the approved DEC-018 build, with no
  change to composition, staging, palette, glow, typography, scene order or
  durations. (1) The shoulder-to-glyph lines are now organic strands rather
  than a taut quadratic curve: a sampled filament with a slow downward bow and
  a gentle travelling wave that never reaches the endpoints. (2) Head turns
  are driven by the real on-screen position of their target and are paired
  with a small upper-body shift (`torsoShiftX`) and lean relaxation, so a
  glance is a posture change, not an isolated head rotation.
- **Reason:** The previous lines read as technical cables between the figure
  and the icons, and the ±20 px head-only swings in scenes 1 and 3 made the
  character look like a floating head turning without its body.
- **Status:** Approved in principle by the brief; the rendered result is
  **Pending** owner review (`out/comparison-review3.mp4`).
- **Constraints:**
  - Strand geometry, wave amplitude and phase live in
    `src/components/comparison/TensionRope.tsx`. Tension removes the bow but
    keeps a small flow; the wave is zero at both endpoints, so the strand
    stays anchored without reading as a connection.
  - Scene 2 stops the strand phase at `FATIGUE.timing.holdStart` (frame 300),
    so the final second is fully still. Scene 3 starts from that exact phase
    and keeps it through the freeze (`freezeEnd`), preserving the held beat.
  - A glance's magnitude is derived from `(targetX - figureX) / LOOK.rangePx`;
    `torsoPx`, `headPx`, `tiltDeg` and `leanDeg` are shared tuning values in
    `src/config/comparison.ts`. The stick figure keeps its simple 6-line
    construction; no new limbs, facial features or character styles.
  - Scene 4's glance follows the dumbbell's actual position as it descends
    from the left echo to the ground on the right. The dumbbell, the stones,
    the wordmark and the overall focus layout are unchanged.
  - No new elements, no new colours, no new sound, no script change.

```text
## DEC-XXX — Title

- Date:
- Decision:
- Reason:
- Status: Approved / Pending / Rejected / Superseded
- Constraints:
```
