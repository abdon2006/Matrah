import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { END_CARD_TIMING } from '../config/scenes';
import { theme } from '../config/theme';
import { clamp, easeOut } from '../utils/animation';
import { ArabicText } from './ArabicText';

/**
 * The final brand card, revealed over the Antique Cream fade supplied by
 * <FadeToColor>. Text is Arabic-first and RTL; nothing else is shown.
 */
export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {
    contentStartFrame,
    contentDurationInFrames,
    settleDurationInFrames,
  } = END_CARD_TIMING;

  if (frame < contentStartFrame) {
    return null;
  }

  const contentOpacity = interpolate(
    frame,
    [contentStartFrame, contentStartFrame + contentDurationInFrames],
    [0, 1],
    {
      ...clamp,
      easing: easeOut,
    },
  );

  const contentLift = interpolate(
    frame,
    [contentStartFrame, contentStartFrame + settleDurationInFrames],
    [14, 0],
    {
      ...clamp,
      easing: easeOut,
    },
  );

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 90px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: contentOpacity,
          translate: `0px ${contentLift}px`,
        }}
      >
        <div
          style={{
            width: 58,
            height: 2,
            backgroundColor: theme.colors.terracotta,
            opacity: 0.9,
          }}
        />

        <ArabicText
          text="مَطرح"
          size={132}
          weight={600}
          color={theme.colors.warmCharcoal}
          lineHeight={1.25}
          style={{ marginTop: 30 }}
        />

        <ArabicText
          text="حكايتنا واحدة."
          size={46}
          weight={500}
          color={theme.colors.terracotta}
          lineHeight={1.45}
          style={{ marginTop: 26 }}
        />

        <ArabicText
          text="مساحة نفهم فيها نفسنا."
          size={33}
          weight={300}
          color={theme.colors.mutedInk}
          lineHeight={1.5}
          style={{ marginTop: 14 }}
        />
      </div>
    </AbsoluteFill>
  );
};
