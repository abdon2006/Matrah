import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { ArabicText } from '../../components/ArabicText';
import { CONTENT, OUTRO } from '../../config/entKamWahed';
import { theme } from '../../config/theme';
import { clamp, easeSoft } from '../../utils/animation';

/**
 * Outro (150f · 5s)
 *
 * A hairline, the wordmark and the tagline. Nothing else.
 */
export const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = OUTRO.timing;

  const lineOpacity = interpolate(
    frame,
    [timing.lineStart, timing.lineStart + timing.lineDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const nameOpacity = interpolate(
    frame,
    [timing.nameStart, timing.nameStart + timing.nameDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const taglineOpacity = interpolate(
    frame,
    [timing.taglineStart, timing.taglineStart + timing.taglineDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.antiqueCream }}>
      <div
        style={{
          position: 'absolute',
          top: OUTRO.line.top,
          left: '50%',
          width: OUTRO.line.width,
          height: OUTRO.line.height,
          backgroundColor: theme.colors.terracotta,
          opacity: lineOpacity,
          transform: 'translateX(-50%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: OUTRO.name.top,
          left: 0,
          right: 0,
          opacity: nameOpacity,
        }}
      >
        <ArabicText
          text={CONTENT.outro.name}
          size={OUTRO.name.size}
          weight={600}
          family={theme.fonts.heading}
          color={theme.colors.darkGray}
          lineHeight={1.15}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: OUTRO.tagline.top,
          left: 0,
          right: 0,
          opacity: taglineOpacity,
        }}
      >
        <ArabicText
          text={CONTENT.outro.tagline}
          size={OUTRO.tagline.size}
          weight={500}
          family={theme.fonts.heading}
          color={theme.colors.terracotta}
          lineHeight={1.3}
        />
      </div>
    </AbsoluteFill>
  );
};
