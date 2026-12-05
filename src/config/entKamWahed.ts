/**
 * «إنت كام واحد؟» — prototype configuration.
 *
 * This file holds the editable content, timeline and visual parameters for the
 * two-scene Editorial Motion Graphics prototype. Design components read from
 * here so text, durations and layout can change without touching JSX.
 *
 * Prototype only: no voiceover, no music, no logo and no final end card.
 */

export const ENT_KAM_WAHED_CONTENT = {
  question: 'إنت كام واحد؟',
} as const;

export const ENT_KAM_WAHED_VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

const questionScene = {
  startFrame: 0,
  durationInFrames: 150,
} as const;

const burstScene = {
  startFrame: questionScene.startFrame + questionScene.durationInFrames,
  durationInFrames: 180,
} as const;

export const ENT_KAM_WAHED_SCENES = {
  question: questionScene,
  burst: burstScene,
  totalDurationInFrames:
    burstScene.startFrame + burstScene.durationInFrames,
} as const;

/** Single organic shape. No face, no features, no character. */
export const BLOB_VISUAL = {
  path: 'M186 100 C185.5 117.4 165.2 136.2 150.9 150.9 C136.6 165.6 117.7 187.3 100 188 C82.3 188.7 58.5 169.9 44.8 155.2 C31.1 140.5 17.5 117.9 18 100 C18.5 82.1 34 61 47.7 47.7 C61.4 34.4 82.3 20.2 100 20 C117.7 19.8 139.4 33 153.7 46.3 C168 59.6 186.5 82.6 186 100 Z',
  size: 460,
  centerX: 540,
  centerY: 840,
  float: {
    amplitudeX: 8,
    amplitudeY: 12,
    periodX: 190,
    periodY: 150,
    phaseX: 1.1,
    phaseY: 0.3,
  },
  breathe: {
    amount: 0.012,
    period: 170,
    phase: 0.4,
  },
  entrance: {
    durationInFrames: 28,
    fromScale: 0.92,
    fromOffsetY: 24,
  },
} as const;

export const QUESTION_TEXT = {
  size: 120,
  weight: 600,
  lineHeight: 1.25,
  top: 1220,
  maxWidth: 900,
  enterAt: 18,
  enterDuration: 28,
  enterOffsetY: 22,
  exitAt: 124,
  exitDuration: 26,
  exitOffsetY: -14,
} as const;

export type BurstCopy = {
  readonly x: number;
  readonly y: number;
  readonly scale: number;
  readonly rotation: number;
  readonly delay: number;
};

/**
 * Copies radiate from the original blob and settle on an irregular ring.
 * Offsets are relative to BLOB_VISUAL.centerX / centerY.
 */
export const BURST_VISUAL = {
  startAt: 8,
  travelDuration: 38,
  startScale: 0.18,
  overshoot: 0.05,
  pulse: {
    peakAt: 12,
    duration: 30,
    amount: 0.055,
  },
  copies: [
    { x: -300, y: -225, scale: 0.38, rotation: -12, delay: 0 },
    { x: 300, y: -250, scale: 0.34, rotation: 9, delay: 4 },
    { x: -340, y: 40, scale: 0.42, rotation: 6, delay: 8 },
    { x: 335, y: 60, scale: 0.36, rotation: -7, delay: 12 },
    { x: -250, y: 305, scale: 0.33, rotation: 14, delay: 16 },
    { x: 260, y: 320, scale: 0.4, rotation: -10, delay: 20 },
    { x: 60, y: -390, scale: 0.3, rotation: 4, delay: 24 },
  ] satisfies readonly BurstCopy[],
} as const;
