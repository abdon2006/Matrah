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
  technique. Motion must explain, not decorate.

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

## DEC-005 — Brand palette fixed, ratios pending

- **Date recorded:** 2026-12-04
- **Decision:** Keep Terracotta `#B85C38`, Antique Cream `#F9F6F0`, Warm
  Charcoal `#2C2A29` and Soft Earth `#D4A373`. The distribution/proportion of
  these colours across layouts is not approved.
- **Reason:** The colours are established brand assets; the new system has not
  been visually reviewed yet.
- **Status:** Approved for the palette; **Pending** for ratios
- **Constraints:** Do not invent a fixed ratio, a "dark mode" rule or an
  unapproved palette system. Record the approved ratio here before
  implementation.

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

## DEC-011 — Final layouts, ratios, motion timings and end card

- **Date recorded:** 2026-12-04
- **Decision:** None yet. These are creative decisions reserved for the owner
  after reference analysis and visual review.
- **Reason:** The preparation phase must not invent the visual system.
- **Status:** Pending
- **Constraints:** Do not implement final layouts, animation timings, palette
  ratios or end-card design until approved in this log.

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

## Decision template

```text
## DEC-XXX — Title

- Date:
- Decision:
- Reason:
- Status: Approved / Pending / Rejected / Superseded
- Constraints:
```
