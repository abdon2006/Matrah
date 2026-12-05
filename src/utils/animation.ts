/**
 * Deterministic, frame-based animation helpers.
 * No Math.random, no time-based CSS transitions, no browser clocks.
 */

import { Easing, interpolate } from 'remotion';
import type { CameraMove } from '../config/scenes';

export const easeInOut = Easing.bezier(0.45, 0, 0.25, 1);
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * Editorial default for «إنت كام واحد؟»: calm, no snap.
 * The cinematic baseline keeps easeInOut / easeOut above.
 */
export const easeSoft = Easing.bezier(0.25, 0.1, 0.25, 1);

export const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

/**
 * Linear progress across a scene. The denominator is intentionally
 * duration - 1 so the final rendered frame reaches exactly 1.
 */
export const linearProgress = (
  frame: number,
  durationInFrames: number,
): number => {
  return interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], clamp);
};

export const sineDrift = (
  frame: number,
  amplitude: number,
  periodInFrames: number,
  phase = 0,
): number => {
  if (amplitude === 0) {
    return 0;
  }

  return (
    Math.sin((frame / Math.max(1, periodInFrames)) * Math.PI * 2 + phase) *
    amplitude
  );
};

export type CameraState = {
  readonly scale: number;
  readonly x: number;
  readonly y: number;
  readonly origin: string;
};

/**
 * Resolves a storyboard camera move at a given local frame.
 * Settling is supported for shots that must come to a complete stop.
 */
export const cameraAtFrame = (
  frame: number,
  durationInFrames: number,
  move: CameraMove,
): CameraState => {
  const rawProgress = linearProgress(frame, durationInFrames);
  const settleAt = Math.min(1, Math.max(0.01, move.settleAt ?? 1));
  const settledProgress = interpolate(rawProgress, [0, settleAt], [0, 1], {
    ...clamp,
    easing: easeInOut,
  });

  const scale = interpolate(settledProgress, [0, 1], [move.fromScale, move.toScale], clamp);

  const baseX = interpolate(
    settledProgress,
    [0, 1],
    [move.fromX ?? 0, move.toX ?? 0],
    clamp,
  );
  const baseY = interpolate(
    settledProgress,
    [0, 1],
    [move.fromY ?? 0, move.toY ?? 0],
    clamp,
  );

  // The drift fades out as the move settles, so endings can become truly still.
  const driftAmount = (move.drift ?? 0) * (1 - settledProgress);
  const x = baseX + sineDrift(frame, driftAmount, 214, 0.7);
  const y = baseY + sineDrift(frame, driftAmount * 0.6, 173, 2.1);

  return {
    scale,
    x,
    y,
    origin: move.origin ?? '50% 50%',
  };
};
