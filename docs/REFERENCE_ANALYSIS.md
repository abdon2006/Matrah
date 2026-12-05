# Reference Video — Visual Analysis

**File:** `reference/sample-video.mp4` (local only, excluded from Git)
**Duration:** 79.17 s · 720×1280 · 30 fps · H.264 + AAC
**Subject:** an Arabic explainer about MCP (Model Context Protocol)
**Purpose of this document:** extract reusable presentation principles for
MATRAH. This is **not** a design approval and **not** a template to copy.

> The reference's colours, typography, branding, subject and creator identity
> belong to its creator. MATRAH must not reproduce them.

---

## 1. Method

- Inspected the video metadata with `ffprobe`.
- Sampled frames every 4 seconds and at key moments; inspected full-resolution
  frames at 2 s, 18 s, 26 s, 46 s, 66 s and 74 s.
- Ran scene-change detection. Only one high-confidence hard cut was detected
  (≈75.8 s), which confirms that most layout changes happen through
  **progressive builds and transformations inside a continuous canvas**, not
  through cuts.
- Audio was not analysed; this document covers visual presentation only.

---

## 2. Observed structure

The film moves through four visual acts:

| Time | Act | Field | Dominant layout |
| --- | --- | --- | --- |
| 0:00–0:04 | Hook | Cream | Single chat-interface card |
| 0:04–0:38 | Explain | Cream | Headline + diagram, then device mockups |
| 0:39–1:05 | Demonstrate | Charcoal | Dark chat interface with progressive task list |
| 1:06–1:10 | Summarise | Cream | One statement inside a device-like card |
| 1:11–1:19 | Creator CTA | Charcoal | Profile card |

The alternation between a light explanatory field and a dark demonstrative
field is one of the clearest structural devices in the reference. It gives the
viewer a sense of chapter change without a hard cut.

### Beat-by-beat observations

**0:00–0:04 — Hook.**
A cream field with a faint dot grid. One centred chat card with a title bar,
nested message bubbles and a small "typing" indicator. The card has a thin
dark border, rounded corners and a soft offset shadow. A single highlighted
message carries the hook. Nothing else is on screen.

**0:04–0:16 — Problem + circular diagram.**
A right-aligned headline at the top, a small Latin kicker beneath it, and a
central black circle labelled "الموديل" surrounded by a thin ring. Four
rounded service cards (Gmail, GitHub, Drive, Slack) sit at the corners,
connected by faint lines. The diagram assembles progressively: cards fade in,
connectors draw, labels appear.

**0:16–0:22 — Concept labels.**
The same circle gains the labels HOST, CLIENT, SERVER and TRANSPORT around the
ring. The composition does not change; meaning is added in place. A bottom
takeaway card appears last.

**0:22–0:38 — Architecture + device mockups.**
Two circular diagrams are compared side by side, then replaced by a tall
phone-like dark panel containing stacked cards (MODEL, MCP CLIENT). A second
card (MCP SERVER) and a column of tool cards appear to the right, joined by
curved arrows. A bottom bar restates the relationship in one line.

**0:39–1:05 — Dark demo.**
The field switches to charcoal with a dot grid. A large chat card fills the
frame, with a thin gold border and a terracotta offset layer behind it. It
contains a header, a highlighted request pill, a three-chip pipeline
(MCP Client → MCP Server → Gmail Tool) and a numbered task list. List rows
appear one by one (01, then 02, then 03), with a left accent rule and
separators.

**1:06–1:10 — Summary.**
Back to cream. A central black card holds a large two-part statement
("من كلام. لتنفيذ.") with the second word highlighted in a sand-coloured
block. Four tiny outlined labels (HOST, CLIENT, SERVER, TOOL) sit at the
corners, connected by faint lines — the earlier diagram reduced to a memory
cue. A bottom card restates the takeaway.

**1:11–1:19 — Creator CTA.**
Charcoal field. A profile card with a photo, name, role, handle, a short line
and a follow button. The layout is calm and centred; no new concept is
introduced.

---

## 3. Reusable principles

These are presentation principles, not visual assets. They can be
reinterpreted for MATRAH.

### 3.1 One idea per composition

Every frame has a single readable proposition. The headline states it, the
visual demonstrates it, and an optional bottom card restates it. There are no
competing focal points.

### 3.2 A stable spatial grammar

The reference repeats the same zones:

- headline at the top (right-aligned in RTL);
- small Latin/technical kicker under it;
- the visual argument in the middle;
- an optional takeaway card at the bottom.

This consistency lets the viewer stop re-learning the layout and pay
attention to the idea.

### 3.3 Cards as containers for meaning

Cards group, contrast and sequence. The reference uses:

- outer cards that hold a whole composition;
- nested cards that show hierarchy;
- small chips that show a process;
- filled cards that mark a conclusion;
- a single dark card on a light field to create a focal point.

Borders are thin, radii are consistent, and shadows are soft and offset
rather than blurred glows.

### 3.4 Progressive disclosure

Information is added in the order it is needed:

- diagram nodes appear before connectors;
- labels appear after the shape is understood;
- list rows accumulate one at a time;
- the summary appears only after the demonstration.

Nothing is shown before the narration needs it.

### 3.5 Contrast marks hierarchy

The reference uses one dark object on a light field (or one light object on a
dark field) to mark the most important element. It does not rely on many
colours or effects. Fill tone, border weight and scale do most of the work.

### 3.6 Diagrams are built from simple geometry

- a central node with a ring;
- four corner nodes;
- straight or gently curved connectors;
- labels on the ring;
- side-by-side comparison;
- a hub with branches;
- a horizontal pipeline of three chips.

The geometry is simple enough to read at phone size. Complexity comes from
sequencing, not from detail.

### 3.7 Device mockups as a familiar frame

A tall dark panel with nested cards reads as "an app" without needing a
realistic phone render. It gives technical content a concrete, familiar
container.

### 3.8 Summary reuses the same vocabulary at a smaller scale

The final summary is not a new design. It collapses the earlier diagram into
four small corner labels around one statement. The viewer recognises the
system and feels the idea land.

### 3.9 Transitions are transformations

Most changes are builds, moves, fades, expansions and crossfades within the
same canvas. There is no library of wipes or flashy transitions. The dark
demo card expands to fill the frame; the summary card grows out of the centre;
the next act crossfades in.

### 3.10 Typography does the heavy lifting

- Large, confident Arabic display lines.
- Small uppercase Latin labels for structure and technical categories.
- Short body lines with generous line height.
- Highlighted words placed in filled blocks or pills.
- Clear separation between display, body and metadata.

### 3.11 Negative space is part of the composition

The reference leaves large empty areas around the focal object. This is what
makes a 720×1280 frame readable on a phone. It also gives motion room to
breathe.

### 3.12 A calm ending

The CTA is a simple profile card. It does not introduce a new visual idea or a
loud animation. The film ends at the same energy level it maintained.

---

## 4. What is specific to the reference and must not be copied

- Its cream/brown/black palette and exact colour proportions.
- Its typefaces and the mix of Arabic display + Latin technical labels.
- Its dot-grid background, gold borders and terracotta offset shadows.
- Its MCP subject, diagrams, labels and terminology.
- Its creator's name, photo, handle, CTA and personal branding.
- Its exact card sizes, radii, icon set and layout measurements.
- Its voiceover, script and pacing.

MATRAH may adopt the **underlying principles** (hierarchy, progressive
disclosure, card containers, simple diagrams, light/dark acts), but must
build its own visual language with the MATRAH palette, the approved
typography, and the MATRAH script.

---

## 5. Possible applications to MATRAH (proposal only)

These are directions to explore for the preserved «ليه مبنتحركش؟» baseline,
not approved decisions and not a template for future films.

| MATRAH beat | Possible visual treatment |
| --- | --- |
| Hook (Scene 01) | One statement in a card or full-frame type; a single highlighted word; minimal field. |
| Racing thoughts (Scene 02) | Several small thought cards appearing faster, then crowding the frame. |
| Overwhelm (Scene 03) | Stacked cards / accumulating layers; the composition becomes heavier without becoming chaotic. |
| Reframe (Scene 04) | A split composition: "كسول" vs "شايل أكتر من طاقتك"; one side recedes. |
| Mechanism (Scene 05) | A central "brain/attention" node with too many connectors, then one connector highlighted. |
| One step (Scene 06) | Many cards collapse into one; or a list reduces to a single row. |
| Moving again (Scene 07) | A simple path/sequence with one active step; the rest muted. |
| Ending (Scene 08) | A quiet full-frame statement, then the approved end card. |

The actual scene design belongs to Stage 5 and requires owner approval.

---

## 6. Implications for the MATRAH system

1. **Build a small set of primitives, not a template per scene:** card,
   panel, chip, connector, node, statement block, list row, takeaway bar, plus
   custom elements when the idea needs them.
2. **Define a small set of optional layout zones** (headline / stage /
   takeaway) that can be reused with variation — not a mandatory template.
3. **Define a progressive-disclosure timing model** (enter, settle, hand-off)
   so scenes feel like one system without identical timing.
4. **Plan light and dark acts** as a structural rhythm. Palette usage follows
   DEC-015: there is no fixed ratio, and Dark Gray is not a dark-mode
   alternative.
5. **Design for phone legibility first:** large type, few elements, strong
   contrast, generous margins.
6. **Keep motion explainable:** every move should reveal, connect, reduce or
   transform something the narration is saying.

---

## 7. Status

- Reference found and analysed: **yes**.
- Analysis is observational, not an approval of any layout, colour usage or
  motion timing.
- Next step: owner review, then a MATRAH visual-system proposal (Stage 3).
