import type { FC } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ENT_KAM_WAHED_SCENES } from '../config/entKamWahed';
import { theme } from '../config/theme';
import { BurstScene } from '../scenes/entKamWahed/BurstScene';
import { QuestionScene } from '../scenes/entKamWahed/QuestionScene';

/**
 * «إنت كام واحد؟» — two-scene Editorial Motion Graphics prototype.
 *
 * 1080×1920 · 30fps · 330 frames (11s)
 * Scene 01: question + single organic shape.
 * Scene 02: the same shape bursts into several identical copies.
 *
 * The preserved cinematic composition is intentionally untouched.
 */
export const EntKamWahed: FC = () => {
  const frame = useCurrentFrame();
  const question = ENT_KAM_WAHED_SCENES.question;
  const burst = ENT_KAM_WAHED_SCENES.burst;
  const isQuestion = frame < burst.startFrame;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.antiqueCream,
        overflow: 'hidden',
      }}
    >
      {isQuestion ? (
        <QuestionScene frame={frame - question.startFrame} />
      ) : (
        <BurstScene
          frame={frame - burst.startFrame}
          globalFrame={frame}
        />
      )}
    </AbsoluteFill>
  );
};
