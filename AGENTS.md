# MATRAH Reels — Agent & Production Rules

This file is the working contract for any developer or AI agent editing this
repository. Read it before changing anything.

## Read order for a new session

1. `AGENTS.md` (this file)
2. `docs/PROJECT_CONTEXT.md`
3. `docs/DECISIONS.md`
4. `docs/BRAND_GUIDELINES.md`
5. `docs/CONTENT_SCRIPT.md`
6. `docs/VISUAL_THINKING_METHODOLOGY.md`
7. `docs/REFERENCE_ANALYSIS.md`
8. `docs/MOTION_SYSTEM.md`
9. `docs/ASSET_MANIFEST.md`

The repository documentation is the source of truth. Do not rely on chat
history or an AI tool's private memory as the only record of a decision.

---

## 1. Project identity

**مَطرح (MATRAH)** is an Arabic youth content brand about psychology,
self-awareness, human behaviour, emotions, everyday experiences, burnout,
setbacks, self-understanding and personal growth.

- Tagline: **حكايتنا واحدة**
- Bio: **مساحة نفهم فيها نفسنا.**
- Language: **Egyptian Arabic**
- Audience: Arabic-speaking youth
- Current film: **«ليه مبنتحركش؟»** — *The Weight of Starting*
- Format: vertical 9:16, 1080×1920, 30 fps, 1350 frames, 45 seconds

### Voice

- A friend, never a lecturer or therapist.
- Intimate, warm, thoughtful and human.
- Balanced depth; no preaching, hype or artificial positivity.
- Start from a real feeling, offer another perspective, end with realistic,
  quiet hope.
- The approved voiceover script is locked. Never rewrite, shorten or
  "improve" it without explicit approval.

---

## 2. Official visual direction

The current direction is **Editorial Motion Graphics / Structured Visual
Storytelling**.

Ideas are communicated through a flexible editorial toolset:

- typography and text hierarchy;
- shapes, panels and cards;
- screen divisions and split layouts;
- diagrams and connected elements;
- custom, organic or abstract elements when they serve the scene;
- progressive disclosure of information;
- meaningful, restrained motion;
- transitions between compositions.

These are available tools, not a fixed template. Not every idea needs a card,
not every scene is typography-only, and an element does not have to literalise
a word. Choose the simplest form that carries the idea.

The previous cinematic direction — recurring character, cinematic
environments, camera moves and realistic lighting — is **retired for the
current production system**. Do not reintroduce a character or cinematic
footage unless the owner explicitly reverses this decision in
`docs/DECISIONS.md`.

The film's idea, not decorative footage, must carry the visual interest.

### Visual character

- Minimal, editorial, thoughtful, human, calm, modern, organised.
- One clear idea per composition.
- Generous spacing and a readable hierarchy at phone size.
- Motion must explain, not decorate.
- Do not copy the reference video's colours, typography, branding, subject or
  creator identity.

---

## 3. Official typography

Latest approved decision, superseding all earlier font decisions:

| Role | Typeface |
| --- | --- |
| Headings, main statements, highlighted words, section titles | **Foda Naskh** |
| Body, explanation, supporting text, labels, descriptions | **FS Albert Arabic** |

**Implementation status: pending.** The font files have not been supplied to
the repository. Do not silently substitute IBM Plex Sans Arabic or another
face. The existing IBM Plex Sans Arabic loader is a temporary baseline only
and must be replaced once Foda Naskh and FS Albert Arabic are delivered and
their redistribution terms are confirmed.

Rules:

- Load fonts locally from `public/assets/fonts/`; never use a remote CDN.
- Verify Arabic shaping, RTL direction and legibility at 1080×1920.
- Never letter-space or uppercase Arabic.
- Animate words, lines or blocks — never individual Arabic letters.
- Use the shared `ArabicText` component for RTL text.
- Do not commit restricted font files to the public repository.

See `public/assets/fonts/README.md` and `docs/ASSET_MANIFEST.md`.

---

## 4. Colour palette

Established brand colours (latest approved palette):

| Token | Hex |
| --- | --- |
| Terracotta | `#B6613E` |
| Antique Cream | `#F9F6F0` |
| Dark Gray | `#3B3937` |
| Beige | `#E8DCCE` |

The previous codes (`#B85C38`, `#2C2A29`, `#D4A373`) are retired; see
DEC-013 in `docs/DECISIONS.md`.

Usage guidance (DEC-015):

- **Antique Cream** is the default background in most scenes.
- **Terracotta** is the primary accent and highlight; it does not need to
  dominate every scene.
- **Dark Gray** may be used in specific scenes when it serves the content. It
  is not a dark-mode alternative.
- **Beige** is a supporting tone.

Do not impose a fixed usage ratio. Choose the balance per scene and verify it
visually.

---

## 5. Audio direction

Three beds only:

1. The creator's real human voiceover (Egyptian Arabic, intimate, unhurried).
2. Subtle ambient room tone.
3. Minimal diegetic / interface sound effects.

- **No background music.**
- **Never synthesise or invent voiceover.**
- Sound supports the narrative; it never overpowers the voice.
- All audio slots are disabled until files are delivered. Missing files must
  be skipped safely, never referenced as broken paths.

---

## 6. Technical rules

- Remotion **4.0.548**, React **19.3.1**, TypeScript **5.9.3**.
- Composition ID: `MatrahReel`.
- 1080×1920, 30 fps, exactly **1350 frames** (45.00 s).
- All scene boundaries and durations live in `src/config/scenes.ts`. Never
  retype a start frame or duration in a scene, camera, audio or motion
  component.
- Animation is frame-based and deterministic: `useCurrentFrame()` +
  `interpolate()` / `Easing`. No `Math.random()`, CSS transitions, CSS
  keyframes or browser clocks.
- Keep every scene in its own component under `src/scenes/`.
- Keep reusable primitives under `src/components/`.
- Keep design tokens in `src/config/theme.ts`. Never hard-code brand colours
  inside scenes.
- Use local assets from `public/assets/`. Never use fake paths or broken
  external URLs.
- Gate optional media through `hasStaticAsset()` so missing files never break
  a preview or render.
- Preserve RTL typography and phone-size legibility.
- Keep the project renderable throughout development.
- `npm run check` must pass before hand-off.

### Composition and timing

The existing 45-second composition is the baseline. Preserve its duration,
frame rate and resolution unless a change is explicitly approved and recorded
in `docs/DECISIONS.md`. The scene windows below belong to that baseline; they
are not a timing template for new editorial films.

Current scene windows:

| # | Scene | Frames | Time |
| --- | --- | --- | --- |
| 01 | The Stillness | 150 | 0:00–0:05 |
| 02 | The Thoughts | 180 | 0:05–0:11 |
| 03 | Overwhelmed | 180 | 0:11–0:17 |
| 04 | The Realization | 180 | 0:17–0:23 |
| 05 | The Weight | 180 | 0:23–0:29 |
| 06 | One Small Step | 180 | 0:29–0:35 |
| 07 | Moving Again | 180 | 0:35–0:41 |
| 08 | The Ending | 120 | 0:41–0:45 |

---

## 7. Coding conventions

- TypeScript strict mode; no `any` unless unavoidable and justified.
- Functional components with explicit prop types.
- Small, focused files; one responsibility per component.
- Prefer composition over configuration flags.
- Reuse `SceneWrapper`, `ArabicText`, `FadeToColor`, `SoundLayer` and the
  shared animation utilities where appropriate. Note that the existing
  `SceneWrapper` is the preserved cinematic wrapper and defaults to Dark Gray;
  editorial scenes should set their own background (Antique Cream by default)
  or use a new wrapper.
- Keep Arabic strings in content/config modules, not scattered through JSX.
- Comments explain intent, not syntax.
- Run `npm run check` and verify in Remotion Studio after every meaningful
  change.

---

## 8. Prohibited

- Do not change the brand identity, voice or approved script.
- Do not invent a new content direction, character or visual system.
- Do not turn the editorial system into a fixed template or force every idea
  into a card, diagram or the same layout.
- Do not impose a fixed palette ratio or treat Dark Gray as a dark-mode
  alternative.
- Do not copy the reference video's appearance or content.
- Do not add background music or synthetic voiceover.
- Do not display full subtitles unless explicitly requested.
- Do not add on-screen voiceover text; on-screen copy is deliberate and
  approved.
- Do not publish restricted fonts, private recordings, the reference video or
  any third-party asset without permission.
- Do not commit secrets, tokens, `.env` files or personal credentials.
- Do not render the final MP4 before creative review and final assets.
- Do not claim something works without testing it.
- Do not delete valuable previous work without preserving it in Git.

---

## 9. How to work

Follow the production stages:

1. Repository audit (read-only).
2. Reference analysis.
3. Visual system proposal.
4. Motion system proposal.
5. Storyboard and scene planning.
6. Remotion implementation.
7. Preview and iteration.
8. Audio integration.
9. Final rendering.

At each major stage:

1. Explain what was discovered or proposed.
2. Present the decisions.
3. Wait for owner approval before the next major stage.
4. Implement only what was approved.
5. Verify the result before reporting completion.

### Design and motion work — mandatory methodology

Before any task involving visual design, scene development, storyboarding or
motion design:

1. Read `docs/VISUAL_THINKING_METHODOLOGY.md`.
2. Apply its 0–9 workflow before proposing a layout or writing code.
3. Present the reasoning and the rejected alternatives, not only the output.
4. Work on one scene at a time and wait for approval before implementation.
5. If the methodology conflicts with another instruction, surface the conflict
   and ask. Never silently override a documented decision.

The methodology is the default thinking process for every future session. It
is not optional reading.

Do not make major creative decisions independently.

---

## 10. Decision and memory protocol

When a meaningful decision is made or a technical issue is solved:

1. Record it in `docs/DECISIONS.md` with date, reason, status and constraints.
2. Update `AGENTS.md` if it changes permanent project rules.
3. Update the relevant document (`BRAND_GUIDELINES`, `MOTION_SYSTEM`,
   `ASSET_MANIFEST`, `README`).
4. Avoid duplicating conflicting instructions across documents; link instead.

Status values: **Approved**, **Pending**, **Rejected**, **Superseded**.

Never mark an unapproved proposal as approved.

---

## 11. Public repository rules

This repository is public. Before committing:

- Confirm no secrets, tokens, `.env` files or private recordings are staged.
- Confirm no restricted fonts or third-party media are staged.
- Confirm `reference/` is ignored.
- Confirm the reference video is not in Git history.
- Review `git status` and the staged diff.
- Keep `node_modules/`, `out/`, build caches and local tooling out of Git.

The reference video is for local analysis only and must stay at
`reference/sample-video.mp4` (ignored).
