import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  useCurrentFrame,
} from 'remotion';
import type { SceneDefinition } from '../config/scenes';
import { linearProgress } from '../utils/animation';

type Props = {
  readonly scene: SceneDefinition;
};

/**
 * Subtle colour grade applied over the cinematic plate.
 * Scene 04 slowly moves from a cold shadow to a neutral warmth; Scenes 06–08
 * continue with a restrained warm wash. This is grading, not a visual effect.
 */
export const LightingGrade: React.FC<Props> = ({ scene }) => {
  const frame = useCurrentFrame();
  const progress = linearProgress(frame, scene.durationInFrames);
  const { grade } = scene;

  const color = grade.toColor
    ? interpolateColors(progress, [0, 1], [grade.color, grade.toColor])
    : grade.color;

  const opacity = interpolate(
    progress,
    [0, 1],
    [grade.opacity, grade.toOpacity ?? grade.opacity],
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity,
        mixBlendMode: grade.blendMode,
        pointerEvents: 'none',
      }}
    />
  );
};
