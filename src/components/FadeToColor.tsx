import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { clamp, easeOut } from '../utils/animation';

type Props = {
  readonly color: string;
  /** Local frame at which the fade begins. */
  readonly startFrame: number;
  readonly durationInFrames: number;
};

/**
 * Reusable final-fade transition. The film uses hard cuts everywhere else;
 * this is only the approved dissolve into Antique Cream.
 */
export const FadeToColor: React.FC<Props> = ({
  color,
  startFrame,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  if (frame < startFrame) {
    return null;
  }

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    {
      ...clamp,
      easing: easeOut,
    },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity,
        pointerEvents: 'none',
      }}
    />
  );
};
