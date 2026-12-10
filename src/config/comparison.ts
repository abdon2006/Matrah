/**
 * «المقارنة»
 *
 * SINGLE SOURCE OF TRUTH for the film's text, layout and timing.
 * Scene components must never declare their own copy, start frames or
 * durations — they only read from here.
 *
 * 1080×1920 · 30fps · ≈1320 frames (44s, estimate until the voiceover is
 * recorded — DEC-018 makes the length adjustable rather than locked).
 *
 * Visual system (DEC-018, reference-driven): one stage (dark ground line,
 * radial ambient glow, vignette), one thin-line stick figure, brand palette
 * semantics — cream = self/primary, terracotta = tension/emphasis, beige =
 * secondary/echoes. The previous permanent thought bubble, orbiting icons and
 * traffic-light energy meter are retired; their meaning is carried by ropes,
 * posture and dimming light instead.
 */

import { theme } from './theme';

export const COMPARISON = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

/* ------------------------------------------------------------------------- *
 * Timeline (estimates — retime once the real voiceover exists)
 * ------------------------------------------------------------------------- */

const storyboard = [
  { id: 'scene-01', title: 'The Hook', durationInFrames: 450 },
  { id: 'scene-02', title: 'The Fatigue', durationInFrames: 330 },
  { id: 'scene-03', title: 'The Analysis', durationInFrames: 240 },
  { id: 'scene-04', title: 'The Choice', durationInFrames: 300 },
] as const;

export type FilmSceneId = (typeof storyboard)[number]['id'];

export type FilmScene = {
  readonly id: FilmSceneId;
  readonly title: string;
  readonly startFrame: number;
  readonly endFrame: number;
  readonly durationInFrames: number;
};

let cursor = 0;

export const SCENES: readonly FilmScene[] = storyboard.map((scene) => {
  const startFrame = cursor;
  cursor += scene.durationInFrames;

  return {
    ...scene,
    startFrame,
    endFrame: cursor,
  };
});

export const TOTAL_DURATION_FRAMES = cursor;

/* ------------------------------------------------------------------------- *
 * Palette — official DEC-013 tokens, scoped semantics for this film
 * ------------------------------------------------------------------------- */

export const PALETTE = {
  surface: theme.colors.darkGray,
  figure: theme.colors.antiqueCream,
  tension: theme.colors.terracotta,
  secondary: theme.colors.beige,
  cream: theme.colors.antiqueCream,
  ground: 'rgba(249, 246, 240, 0.38)',
  hairline: 'rgba(249, 246, 240, 0.30)',
  /** Pauses where the background lifts subtly (scene 3 only). */
  lift: theme.colors.antiqueCream,
  liftOpacity: 0.05,
} as const;

/* ------------------------------------------------------------------------- *
 * Stage geometry — one ground line and one ambient glow across all scenes,
 * so transitions read as morphs inside the same world.
 * ------------------------------------------------------------------------- */

export const STAGE = {
  groundY: 1330,
  groundHalfWidth: 440,
  glowCenter: { x: 540, y: 1010 },
  headlineTop: 292,
} as const;

/* ------------------------------------------------------------------------- *
 * Stick figure proportions (at the reference height of 500px)
 *
 * Total = headØ 92 + neck gap 16 + torso 178 + leg 214 = 500.
 * STRIDE_CYCLE_PX is the horizontal travel of one half walk-cycle (π radians).
 * ------------------------------------------------------------------------- */

export const STICK = {
  height: 500,
  headRadius: 46,
  neckGap: 16,
  torsoLength: 178,
  legLength: 214,
  strideAmplitude: 40,
  strideCyclePx: 92,
  stancePx: 22,
} as const;

/* ------------------------------------------------------------------------- *
 * Looking — shared head/torso response
 *
 * A glance is never a floating head: the upper body shifts a little with it
 * and the lean relaxes slightly, so the posture agrees with the direction the
 * head turns. Amounts are deliberately small; the stick figure stays simple.
 * ------------------------------------------------------------------------- */

export const LOOK = {
  /** Horizontal distance from the figure that counts as a full turn. */
  rangePx: 360,
  /** Lateral shift of the shoulders over planted feet. */
  torsoPx: 6,
  /** Additional head-only shift for the same turn. */
  headPx: 11,
  /** Neck tilt in degrees at a full turn. */
  tiltDeg: 3,
  /** Lean relaxation at a full turn, so weight follows the look. */
  leanDeg: 1.2,
} as const;

/* ------------------------------------------------------------------------- *
 * Copy
 *
 * `voiceover` is the script stored verbatim for the recording; it is never
 * rendered in full. `caption` holds short approved fragments. The `accent`
 * line is emphasised by a terracotta underline stroke, not by coloured text,
 * because terracotta on dark gray is weak on a phone screen.
 * ------------------------------------------------------------------------- */

export type CaptionLine = {
  readonly text: string;
  readonly accent?: boolean;
};

export type CaptionBlock = {
  readonly lines: readonly CaptionLine[];
};

export const CONTENT = {
  voiceover: {
    hook: 'كل ما بتفتح السوشيال ميديا، بتخرج عايز تبقى حد تاني خالص. فتحت تليفونك، لقيت حد شكله حلو جدًا، قلت خلاص أنا لازم أرجع الجيم. قلّبت شوية، لقيت حد عامل تطبيق ونجح، قلت يا أنا لازم أتعلم برمجة. بعدها واحد اتعلم لغة واشتغل بيها، قلت يا الإنجليزي لازم أرجع أتعلم إنجليزي وأشتغل بيه. وبعدها لقيت واحد سافر برا مصر، قلت يا امتى الواحد يسافر، لازم أتعلم كويس وأشتغل وأحوّش فلوس وأسافر أنا كمان.',
    fatigue:
      'وبقيت كل يوم مطلوب منك تعمل كل الحاجات دي. الضغط زاد عليك، وبقيت تعبان طول الوقت. وطاقتك قلّت، وقلّ الإنتاجية معاها، ومعرفتش تنجز أي حاجة من الـ5.',
    analysis:
      'إنت بتقارن نفسك بأحسن حاجة في كل واحد، مش بكل حاجة فيه. يعني إيه؟ اللي شاطر في الجيم غالبًا مش بيفهم برمجة، واللي بيكتب برمجة مش لازم يكون بيتمرن.',
    resolution:
      'مش لازم تكون كل حاجة دلوقتي، اختار واحدة بس وسيب الباقي لحد ما يجي وقتها. وبلاش تقيس نفسك بناس بتعمل حاجة مختلفة خالص. ركز في حاجة واحدة وابدأ فيها وخليك تنجح فيها، وخلي اللي يشوفك ياخدك مثل بيه في الحاجة دي.',
  },
  captions: {
    hook: {
      lines: [{ text: 'كل ما بتفتح السوشيال ميديا' }, { text: 'بتخرج عايز تبقى حد تاني خالص', accent: true }],
    },
    fatigue: {
      lines: [{ text: 'الضغط زاد عليك' }, { text: 'وبقيت تعبان طول الوقت', accent: true }],
    },
    analysis: {
      a: { lines: [{ text: 'إنت بتقارن نفسك' }, { text: 'بأحسن حاجة في كل واحد', accent: true }] },
      b: { lines: [{ text: 'اللي شاطر في الجيم غالبًا' }, { text: 'مش بيفهم برمجة' }] },
    },
    resolution: {
      a: { lines: [{ text: 'مش لازم تكون كل حاجة دلوقتي' }, { text: 'اختار واحدة بس', accent: true }] },
      b: { lines: [{ text: 'ركز في حاجة واحدة' }, { text: 'وابدأ فيها' }] },
    },
  },
  mark: 'مَطرح',
} as const satisfies {
  voiceover: Record<'hook' | 'fatigue' | 'analysis' | 'resolution', string>;
  captions: {
    hook: CaptionBlock;
    fatigue: CaptionBlock;
    analysis: { a: CaptionBlock; b: CaptionBlock };
    resolution: { a: CaptionBlock; b: CaptionBlock };
  };
  mark: string;
};

export const HEADLINE = {
  size: 54,
  lineHeight: 1.45,
  gap: 10,
  maxWidth: 920,
  underlineWidth: 300,
} as const;

export const MARK = {
  top: 1730,
  size: 54,
} as const;

export type IconKind = 'dumbbell' | 'code' | 'language' | 'plane';

/* ------------------------------------------------------------------------- *
 * Scene 01 — The Hook
 *
 * The figure walks in along the ground line and stops. Four smaller echoes
 * (other people) appear one by one, each carrying its aspiration as a small
 * line glyph above its head.
 * ------------------------------------------------------------------------- */

export const HOOK = {
  figure: {
    startX: 790,
    endX: 548,
    walkStart: 8,
    walkEnd: 92,
    stepStart: 372,
    stepEnd: 404,
    stepToX: 514,
    lean: 3,
    standLean: 1,
  },
  echoes: [
    { kind: 'dumbbell', x: 222, at: 118 },
    { kind: 'code', x: 378, at: 188 },
    { kind: 'language', x: 702, at: 258 },
    { kind: 'plane', x: 858, at: 328 },
  ] as readonly { readonly kind: IconKind; readonly x: number; readonly at: number }[],
  echoHeight: 330,
  iconSize: 92,
  iconLift: 64,
  glance: { delay: 14, hold: 30 },
  timing: {
    captionIn: 34,
    captionDuration: 24,
    captionOut: 398,
    captionOutDuration: 30,
    underlineStart: 78,
    underlineDuration: 36,
    echoDrawDuration: 40,
    iconDrawDuration: 34,
    dimStart: 368,
    dimEnd: 430,
  },
} as const;

/* ------------------------------------------------------------------------- *
 * Scene 02 — The Fatigue
 *
 * Four ropes draw themselves from the figure's shoulders toward the corners,
 * each ending in one aspiration glyph. As they tighten the figure crouches,
 * leans and dims; the echoes are gone — only the obligations remain.
 * ------------------------------------------------------------------------- */

export const FATIGUE = {
  pose: { crouch: 1, lean: 9 },
  ropes: [
    { kind: 'dumbbell', x: 84, y: 520, at: 36 },
    { kind: 'code', x: 232, y: 482, at: 76 },
    { kind: 'language', x: 848, y: 482, at: 116 },
    { kind: 'plane', x: 996, y: 520, at: 156 },
  ] as readonly { readonly kind: IconKind; readonly x: number; readonly y: number; readonly at: number }[],
  ropeIconSize: 80,
  timing: {
    poseStart: 28,
    poseEnd: 258,
    dimStart: 28,
    dimEnd: 150,
    echoesOutStart: 24,
    echoesOutDuration: 60,
    ropeDrawDuration: 46,
    tensionDuration: 96,
    /** The strands stop flowing here, so the last second is fully still. */
    holdStart: 300,
    captionIn: 30,
    captionDuration: 24,
    captionOut: 286,
    captionOutDuration: 30,
    underlineStart: 72,
    underlineDuration: 36,
  },
} as const;

/* ------------------------------------------------------------------------- *
 * Scene 03 — The Analysis
 *
 * A held stillness first (the freeze), then the ropes slacken and dissolve.
 * Two echoes remain — gym and code — with their glyphs settled above their
 * heads, while the figure turns between them.
 * ------------------------------------------------------------------------- */

export const ANALYSIS = {
  pair: [
    { kind: 'dumbbell', echoX: 296 },
    { kind: 'code', echoX: 784 },
  ] as readonly { readonly kind: IconKind; readonly echoX: number }[],
  pairHeight: 360,
  pairIconSize: 104,
  pairIconLift: 70,
  pose: { crouch: 0.55, lean: 4 },
  timing: {
    freezeEnd: 54,
    liftDuration: 40,
    ropeReleaseStart: 54,
    ropeFadeDuration: 42,
    ropeStagger: 12,
    otherIconsOutStart: 64,
    otherIconsOutDuration: 40,
    pairAppearStart: 72,
    pairAppearDuration: 52,
    pairIconStart: 92,
    pairIconDuration: 58,
    poseStart: 54,
    poseEnd: 150,
    headLeftStart: 150,
    headLeftEnd: 184,
    headRightStart: 184,
    headRightEnd: 220,
    captionA: { in: 16, duration: 22, out: 102, outDuration: 16, underlineStart: 46, underlineDuration: 28 },
    captionB: { in: 126, duration: 22, underlineStart: 160, underlineDuration: 28 },
  },
} as const;

/* ------------------------------------------------------------------------- *
 * Scene 04 — The Choice
 *
 * The code echo dissolves. The dumbbell glyph descends and lands on the
 * ground beside the figure — the one chosen direction. The figure recovers
 * most of its posture and takes slow steps forward; three small ground
 * stones draw themselves along the path.
 * ------------------------------------------------------------------------- */

export const RESOLUTION = {
  pose: { crouch: 0.15, lean: 1.2 },
  dumbbellLanding: { x: 668, y: 1272 },
  dumbbellSize: 104,
  walk: { fromX: 514, toX: 438, start: 152, end: 232 },
  stones: [
    { x: 462, at: 182 },
    { x: 392, at: 204 },
    { x: 322, at: 226 },
  ] as readonly { readonly x: number; readonly at: number }[],
  stone: { width: 54, height: 14, drawDuration: 18 },
  timing: {
    hold: 28,
    codeOutStart: 34,
    codeOutDuration: 50,
    iconDescendStart: 74,
    iconDescendDuration: 60,
    gymOutStart: 96,
    gymOutDuration: 50,
    poseStart: 84,
    poseDuration: 96,
    walkAmountIn: 160,
    walkAmountOut: 224,
    captionA: { in: 12, duration: 18, out: 104, outDuration: 18, underlineStart: 36, underlineDuration: 26 },
    captionB: { in: 132, duration: 20, out: 226, outDuration: 24, underlineStart: 164, underlineDuration: 28 },
    markIn: 238,
    markDuration: 28,
  },
} as const;
