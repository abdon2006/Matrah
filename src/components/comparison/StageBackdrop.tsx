import type { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import { PALETTE, STAGE } from '../../config/comparison';

type Props = {
  readonly children?: ReactNode;
  /** 0 → base surface, 1 → the subtle lift used in the analysis scene. */
  readonly lift?: number;
};

/**
 * The one stage every scene shares: Dark Gray surface, a soft radial ambient
 * glow behind the playing area, a gentle vignette and a single ground line.
 * Keeping it identical across scenes is what makes the transitions feel like
 * morphs in the same world rather than cuts to new sets.
 */
export const StageBackdrop: React.FC<Props> = ({ children, lift = 0 }) => {
  const glowSize = 1500;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.surface }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: STAGE.glowCenter.x - glowSize / 2,
          top: STAGE.glowCenter.y - glowSize / 2,
          width: glowSize,
          height: glowSize,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(249, 246, 240, 0.10) 0%, rgba(249, 246, 240, 0.04) 42%, rgba(249, 246, 240, 0) 68%)',
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: PALETTE.lift,
          opacity: PALETTE.liftOpacity * lift,
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: STAGE.glowCenter.x - STAGE.groundHalfWidth,
          top: STAGE.groundY,
          width: STAGE.groundHalfWidth * 2,
          height: 2.5,
          borderRadius: 2,
          backgroundColor: PALETTE.ground,
        }}
      />

      {children}

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at 50% 52%, rgba(0, 0, 0, 0) 55%, rgba(0, 0, 0, 0.26) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
