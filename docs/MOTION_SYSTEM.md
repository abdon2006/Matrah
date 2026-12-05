# MATRAH — Motion System

**Status: Draft — not approved, not implemented.**

This document describes the motion system we intend to build. It is a
proposal for Stage 4. Nothing here should be treated as a final timing,
layout or visual decision. It is subordinate to
`docs/VISUAL_THINKING_METHODOLOGY.md`: the methodology decides what a scene
needs; this file only proposes reusable motion tools. Update this file when the
owner approves the system and again when it is implemented.

---

## 1. Goals

Motion must:

1. **Explain** — reveal relationships, sequence and hierarchy.
2. **Guide** — tell the eye where to look next.
3. **Pace** — give the viewer time to read before the next idea arrives.
4. **Unify** — make the film feel like one system without repeating one
   template.
5. **Stay quiet** — never compete with the voiceover.

Motion must not:

- decorate an already-complete composition;
- animate every element by default;
- use bounce, elastic, spin, glitch or flashy transitions;
- move text faster than it can be read;
- copy the reference video's exact motion.

---

## 2. Proposed timing scale (30 fps)

| Token | Frames | Use |
| --- | --- | --- |
| `micro` | 6–10 | small state change, highlight, connector tip |
| `standard` | 12–18 | card enter, label reveal, chip appear |
| `structural` | 24–36 | panel expansion, layout transformation |
| `breath` | 36–60 | a deliberate pause before a key statement |
| scene | 150–180 | full narrative beat |

These are starting points for review, not approved values. There is no fixed
duration for every element. Shared tokens may be defined once and imported,
but each scene chooses its own timing from the voiceover, the idea and the
emotional direction.

### Reading holds

A text block should remain still for at least:

- ~0.9 s for a short headline;
- ~1.4 s for a two-line statement;
- ~2 s for a body line that the voiceover is also carrying.

If the voiceover and the visual carry the same idea, the visual may settle
earlier; if they carry different information, hold longer.

---

## 3. Easing

Proposed tokens:

- **Enter:** `easeOut` — fast start, gentle settle.
- **Move/transform:** `easeInOut` — controlled, no overshoot.
- **Exit:** `easeIn` — quick, unobtrusive.
- **Highlight:** a short `easeOut` opacity/scale change, not a pulse.

No springs by default. A spring may be used only for a physical metaphor
(a card landing, a stack settling) and only after visual review.

All easing must be deterministic and frame-based.

---

## 4. Motion primitives to build

These are options, not a mandatory kit. Use only the primitives the scene
needs; do not turn them into a fixed template.

### 4.1 Text

- **Line reveal:** each line rises a few pixels and fades in.
- **Word emphasis:** a word changes weight/colour or receives a highlight
  block; the block grows behind the word, never over the letters.
- **Progressive statement:** lines appear in reading order.
- **Hand-off:** the previous line dims slightly rather than disappearing
  abruptly.

Arabic rules:

- RTL order.
- No letter-level animation.
- No letter-spacing or uppercase.
- Line breaks are authored, not automatic.
- Highlight blocks must respect Arabic descenders and diacritics.

### 4.2 Cards

Cards are optional containers, not the default for every idea.

- **Enter:** fade + small vertical lift + scale from 0.98 to 1.
- **Exit:** fade + slight lift, or collapse into a successor card.
- **Expand:** the card grows to become the next composition (shared element).
- **Connect:** a line draws from one card to another.
- **Transform:** a card changes content in place while keeping its frame, so
  the viewer understands it is the same object.
- **Stack:** cards accumulate with a consistent offset and z-order.

### 4.3 Chips and labels

- Small, fast, staggered.
- Used for categories, steps and metadata.
- Never used as the primary reading surface.

### 4.4 Diagrams

- **Node:** scale/fade in from the centre of its final position.
- **Connector:** draw from source to target, then settle.
- **Label:** fade in after the shape it names.
- **Ring:** draw clockwise or counter-clockwise consistently.
- **Comparison:** build the left/right pair in parallel, then dim the losing
  side.
- **Hub:** centre first, then branches in a fixed order (e.g. clockwise).

### 4.5 Lists and sequences

- Rows appear one at a time.
- The active row is emphasised; completed rows stay visible but recede.
- A numbered sequence may use a side rule and a small index, never a busy
  icon set.

### 4.6 Takeaway bar

An optional bottom summary card, used only when the idea needs a conclusion.
It appears after the visual argument is complete and should feel like a
conclusion, not another item in the list.

---

## 5. Transitions between compositions

Preferred order:

1. **Shared-element transformation** — a card or node grows/moves into the
   next layout.
2. **Crossfade with a small positional shift** — when the layouts are
   unrelated.
3. **Mask/expand** — a dark panel opens to become the next act.
4. **Hard cut** — only when the narrative beat is a deliberate break.

Avoid:

- wipes, slides of the whole frame, spins, zooms with blur;
- animating the background and the foreground at the same time;
- transitions longer than the idea they carry.

### Light/dark act changes

If the film uses light and dark acts, the change should be motivated by a
narrative shift (explanation → demonstration → summary → close). The
transition itself should be a single readable move, not a colour effect.

---

## 6. Scene hand-off rules

- One scene owns one idea.
- The last frames of a scene should not introduce new information; leave room
  for the hand-off.
- The first frames of the next scene should establish the new field. The first
  word may arrive before, with or after that establishment, depending on the
  scene.
- The voiceover is a primary reference, not a fixed clock. An element may
  arrive before, with or after the spoken phrase depending on meaning and
  rhythm. Do not land important information after the viewer needed it.
- Do not let a card or line cross the scene boundary unless it is an approved
  shared-element transition.

---

## 7. Audio synchronisation

- Voiceover cue points come from the approved script and the audio map.
- Interface sounds (card appear, connector draw, list row) are optional and
  very quiet.
- No sound on every motion; only on beats that need emphasis.
- No music.

Final cue points are blocked until the voiceover recording is delivered.

---

## 8. Technical implementation rules

- Use `useCurrentFrame()` and `interpolate()` / `Easing`.
- Use Remotion `Sequence` for scene placement; timing comes from
  `src/config/scenes.ts`.
- Build reusable primitives in `src/components/motion/` (proposed) rather than
  duplicating animation code in scenes.
- Keep motion tokens in one config module (proposed:
  `src/config/motion.ts`).
- No CSS transitions, CSS keyframes, `Date.now()`, `Math.random()` or
  requestAnimationFrame loops.
- Prefer transforms and opacity; avoid layout-thrashing properties.
- Test at 1080×1920 in Studio and on a phone-sized preview.

---

## 9. Open decisions

- Final timing tokens and easing curves.
- Whether springs are allowed for card landings.
- Light/dark act rhythm. Palette usage follows DEC-015; there is no fixed
  ratio.
- Which scenes use diagrams vs. pure typography.
- Transition vocabulary (shared element vs. crossfade vs. mask).
- End-card motion and final composition.
- Whether motion is driven purely by scene-local frames or by a shared
  timeline context.

All of these require owner approval and a `docs/DECISIONS.md` entry before
implementation.
