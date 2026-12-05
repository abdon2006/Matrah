/**
 * «إنت كام واحد؟»
 *
 * SINGLE SOURCE OF TRUTH for the film's text, layout and timing.
 * Scene components must never declare their own copy, start frames or
 * durations — they only read from here.
 *
 * 1080×1920 · 30fps · 3255 frames · 108.5s
 *
 * This is a separate composition from the preserved 45-second cinematic
 * baseline. Nothing in this file is used by MatrahReel.
 */

import { theme } from './theme';
import { organicPath } from '../utils/organicPath';

export const ENT_KAM_WAHED = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

/* ------------------------------------------------------------------------- *
 * Timeline
 * ------------------------------------------------------------------------- */

const storyboard = [
  { id: 'scene-01', title: 'The Hook', durationInFrames: 345 },
  { id: 'scene-02', title: 'The Pattern', durationInFrames: 450 },
  { id: 'scene-03', title: 'Style or Self', durationInFrames: 420 },
  { id: 'scene-04', title: 'Cognitive Dissonance', durationInFrames: 510 },
  { id: 'scene-05', title: 'The Invisible Audience', durationInFrames: 450 },
  { id: 'scene-06', title: 'The Three Steps', durationInFrames: 600 },
  { id: 'scene-07', title: 'The Ending', durationInFrames: 330 },
  { id: 'scene-outro', title: 'Outro', durationInFrames: 150 },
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
 * Organic shapes
 *
 * Generated once from fixed seeds. Every blob belongs to the same family and
 * none of them carries a face or a character.
 * ------------------------------------------------------------------------- */

export const SHAPES = {
  core: organicPath(1),
  copyA: organicPath(2),
  copyB: organicPath(3),
  copyC: organicPath(4),
  ring: organicPath(5, 5, 0.2),
  /** Soft egg used for the dissonance capsule. */
  capsule:
    'M100 10 C 152 10 188 62 188 118 C 188 176 150 190 100 190 C 50 190 12 176 12 118 C 12 62 48 10 100 10 Z',
  ghosts: [11, 12, 13, 14, 15, 16].map((seed) => organicPath(seed, 6, 0.2)),
} as const;

/* ------------------------------------------------------------------------- *
 * Copy
 * ------------------------------------------------------------------------- */

export type RevealWord = {
  readonly text: string;
  readonly accent?: boolean;
  /** Explicit line break, authored rather than left to the browser. */
  readonly line?: number;
};

export const CONTENT = {
  hook: {
    question: [
      { text: 'إنت' },
      { text: 'كام', accent: true },
      { text: 'واحد؟' },
    ] satisfies readonly RevealWord[],
    answer: [
      { text: 'أكتر', accent: true },
      { text: 'من' },
      { text: 'شخص' },
    ] satisfies readonly RevealWord[],
  },
  pattern: {
    labels: ['أهلك', 'صحابك', 'الكلية'] as const,
  },
  style: {
    caption:
      'عالم النفس مارك سنايدر درس اختلاف الناس في مراقبة وتعديل سلوكهم حسب الموقف.',
    question: [
      { text: 'هل' },
      { text: 'اللي' },
      { text: 'بتغيّره' },
      { text: 'هو' },
      { text: 'أسلوبك' },
      { text: 'ولا', line: 1 },
      { text: 'نفسك؟', line: 1 },
    ] satisfies readonly RevealWord[],
  },
  dissonance: {
    caption: 'التنافر المعرفي',
    publicSide: 'قدام الناس',
    privateSide: 'قدام نفسك',
  },
  steps: {
    title: 'الحل ببساطة 3 حاجات',
    rows: [
      'اعرف إيه قيمك ومبادئك، وما تخلاش عنها لمجرد إنك بتتكيف مع الناس.',
      'لاحظ إمتى بتتصرف على طبيعتك، وإمتى بتتصرف لمجرد إنك ترضي الناس بأسلوبك.',
      'واتأكد إن إظهار نفسك مش هيسبب أي مشكلة لحد. اتقبّل نفسك زي ما أنت، واللي زيّك بجد هيتقبّلك.',
    ] as const,
  },
  ending: {
    lines: [
      [
        { text: 'مش' },
        { text: 'مطلوب' },
        { text: 'تبقى' },
        { text: 'نفس' },
        { text: 'الشخص' },
        { text: 'في', line: 1 },
        { text: 'كل', line: 1 },
        { text: 'مكان', line: 1 },
      ],
      [
        { text: 'مش' },
        { text: 'كل' },
        { text: 'اختلاف' },
        { text: 'معناه' },
        { text: 'إنك', line: 1 },
        { text: 'بتمثّل', line: 1 },
      ],
      [
        { text: 'المهم' },
        { text: 'متنساش', accent: true },
        { text: 'نفسك', accent: true },
        { text: 'وسط' },
        { text: 'كل', line: 1 },
        { text: 'النسخ', line: 1 },
        { text: 'اللي', line: 1 },
        { text: 'بتظهر', line: 1 },
        { text: 'بيها', line: 1 },
      ],
    ] satisfies readonly (readonly RevealWord[])[],
  },
  outro: {
    name: 'مَطرح',
    tagline: 'حكايتنا واحدة.',
  },
} as const;

/* ------------------------------------------------------------------------- *
 * Scene 01 — The Hook
 * ------------------------------------------------------------------------- */

export const HOOK = {
  blob: { x: 540, y: 620, size: 470 },
  question: { top: 880, size: 104, maxWidth: 940, weight: 600 },
  answer: { top: 1352, size: 88, maxWidth: 900, weight: 600 },
  copies: [
    {
      shape: SHAPES.copyA,
      x: 750,
      y: 900,
      unit: 0.55,
      color: theme.colors.terracotta,
      opacity: 1,
      outlined: false,
    },
    {
      shape: SHAPES.copyB,
      x: 330,
      y: 980,
      unit: 0.45,
      color: theme.colors.terracotta,
      opacity: 0.75,
      outlined: false,
    },
    {
      shape: SHAPES.copyC,
      x: 540,
      y: 1155,
      unit: 0.38,
      color: theme.colors.beige,
      opacity: 1,
      outlined: true,
    },
  ],
  timing: {
    enterDuration: 21,
    questionStart: 15,
    questionStagger: 9,
    questionWord: 18,
    tiltStart: 66,
    tiltEnd: 108,
    questionExit: 108,
    questionExitDuration: 24,
    inflateStart: 132,
    inflateEnd: 168,
    answerStart: 168,
    answerStagger: 9,
    answerWord: 18,
    buds: [168, 198, 228],
    budDuration: 18,
    settleAt: 258,
  },
} as const;

/* ------------------------------------------------------------------------- *
 * Scene 02 — The Pattern
 * ------------------------------------------------------------------------- */

export const PATTERN = {
  targets: [
    { x: 750, y: 500 },
    { x: 330, y: 620 },
    { x: 540, y: 1300 },
  ],
  grow: 1.15,
  labelSize: 48,
  labelGap: 44,
  timing: {
    moveDuration: 30,
    growDuration: 30,
    namesDuration: 30,
    pulses: [60, 105, 150],
    pulseDuration: 12,
    pulseAmount: 0.05,
    heavyStart: 195,
    colorStart: 225,
    colorEnd: 245,
    holdStart: 285,
  },
} as const;

/* ------------------------------------------------------------------------- *
 * Scene 03 — Style or Self?
 * ------------------------------------------------------------------------- */

export const STYLE = {
  blob: { x: 540, y: 780, size: 280 },
  ring: { size: 460, strokeWidth: 3, swayDegrees: 15, period: 120 },
  caption: { bottom: 150, size: 36, maxWidth: 900, lineHeight: 1.65 },
  question: { top: 1180, size: 80, maxWidth: 940 },
  timing: {
    exitDuration: 20,
    appearStart: 20,
    appearDuration: 30,
    ringInStart: 30,
    ringInEnd: 55,
    ringOutStart: 85,
    ringOutEnd: 105,
    blobInStart: 105,
    blobInEnd: 130,
    blobOutStart: 160,
    blobOutEnd: 180,
    captionStart: 180,
    captionDuration: 20,
    captionOut: 250,
    captionOutDuration: 20,
    closingStart: 300,
    closingEnd: 360,
    questionStart: 300,
    questionDuration: 30,
    transitionStart: 390,
    transitionDuration: 30,
  },
} as const;

/* ------------------------------------------------------------------------- *
 * Scene 04 — Cognitive Dissonance
 * ------------------------------------------------------------------------- */

export const DISSONANCE = {
  capsule: { x: 540, y: 840, size: 430, squashX: 0.76 },
  crack: { width: 1, color: theme.colors.terracottaMuted },
  caption: { top: 1128, size: 52, weight: 500 },
  split: { travel: 82 },
  names: { y: 1245, size: 44, publicX: 766, privateX: 314 },
  timing: {
    enterDuration: 30,
    shakeStart: 105,
    shakeDuration: 20,
    shakeAmplitude: 8,
    captionStart: 150,
    captionDuration: 20,
    crackStart: 210,
    crackDuration: 60,
    splitStart: 270,
    splitDuration: 90,
    publicNameStart: 360,
    nameDuration: 20,
    privateNameStart: 420,
    settleStart: 480,
  },
} as const;

/* ------------------------------------------------------------------------- *
 * Scene 05 — The Invisible Audience
 * ------------------------------------------------------------------------- */

export const AUDIENCE = {
  main: { x: 540, y: 900, size: 210 },
  ghosts: [
    { x: 262, y: 552, size: 300, rotation: -9 },
    { x: 826, y: 640, size: 268, rotation: 11 },
    { x: 306, y: 1272, size: 282, rotation: 6 },
    { x: 812, y: 1330, size: 236, rotation: -7 },
    { x: 540, y: 398, size: 206, rotation: 13 },
    { x: 620, y: 1572, size: 176, rotation: -11 },
  ],
  /** Largest ghost: the "perfect" version that briefly fills in. */
  filledIndex: 0,
  timing: {
    mergeDuration: 20,
    outlinesStart: 4,
    outlineStagger: 8,
    outlineDuration: 18,
    mainPulseStart: 60,
    mainPulseDuration: 45,
    fillStart: 105,
    fillDuration: 30,
    growDuration: 30,
    shrinkStart: 165,
    shrinkDuration: 90,
    unfillStart: 255,
    unfillDuration: 25,
    holdStart: 360,
    bgStart: 420,
    bgDuration: 30,
  },
} as const;

/* ------------------------------------------------------------------------- *
 * Scene 06 — The Three Steps
 * ------------------------------------------------------------------------- */

export const STEPS = {
  title: { top: 892, size: 72 },
  rows: [
    { blob: { x: 850, y: 520, size: 190 }, textTop: 398 },
    { blob: { x: 850, y: 940, size: 190 }, textTop: 818 },
    { blob: { x: 850, y: 1360, size: 190 }, textTop: 1238 },
  ],
  text: { size: 48, width: 650, x: 80, lineHeight: 1.7 },
  merge: { x: 540, y: 960, size: 240 },
  timing: {
    titleDuration: 30,
    titleOut: 30,
    titleOutDuration: 30,
    blobAt: [60, 210, 360],
    blobDuration: 30,
    textAt: [90, 240, 390],
    textDuration: 30,
    textExit: 500,
    textExitDuration: 30,
    gatherStart: 510,
    gatherDuration: 60,
    mergeStart: 570,
    mergeDuration: 30,
  },
} as const;

/* ------------------------------------------------------------------------- *
 * Scene 07 — The Ending
 * ------------------------------------------------------------------------- */

export const ENDING = {
  tops: [560, 880, 1200],
  size: 72,
  maxWidth: 900,
  timing: {
    blobExit: 0,
    blobExitDuration: 20,
    lineStart: [10, 100, 190],
    stagger: 8,
    wordDuration: 18,
    dimAt: [90, 180],
    dimDuration: 30,
    exitAt: 300,
    exitDuration: 30,
  },
} as const;

/* ------------------------------------------------------------------------- *
 * Outro
 * ------------------------------------------------------------------------- */

export const OUTRO = {
  line: { width: 48, height: 2, top: 820 },
  name: { top: 846, size: 160 },
  tagline: { top: 1082, size: 72 },
  timing: {
    lineStart: 15,
    lineDuration: 15,
    nameStart: 30,
    nameDuration: 24,
    taglineStart: 54,
    taglineDuration: 18,
    holdStart: 72,
  },
} as const;
