import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  useCurrentFrame,
} from 'remotion';
import { ArabicText } from '../../components/ArabicText';
import { PlacedBlob } from '../../components/PlacedBlob';
import { CONTENT, HOOK, PATTERN } from '../../config/entKamWahed';
import { theme } from '../../config/theme';
import { clamp, easeSoft, sineDrift } from '../../utils/animation';

/**
 * Scene 02 — The Pattern (450f · 15s)
 *
 * The three copies take their names and spread out. Each one pulses on its own
 * beat, then all three slow down, lose their colour and settle into Dark Gray:
 * the same effort, now heavier.
 */
export const Scene02: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = PATTERN.timing;
  const { size } = HOOK.blob;

  const move = interpolate(frame, [0, timing.moveDuration], [0, 1], {
    ...clamp,
    easing: easeSoft,
  });
  const grow = interpolate(
    frame,
    [timing.moveDuration, timing.moveDuration + timing.growDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const nameOpacity = interpolate(
    frame,
    [timing.moveDuration, timing.moveDuration + timing.namesDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const heavy = interpolate(
    frame,
    [timing.heavyStart, timing.holdStart],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.antiqueCream }}>
      {HOOK.copies.map((copy, index) => {
        const target = PATTERN.targets[index];
        const x = copy.x + (target.x - copy.x) * move;
        const y = copy.y + (target.y - copy.y) * move;

        const pulseLocal = frame - timing.pulses[index];
        const pulse =
          pulseLocal >= 0 && pulseLocal <= timing.pulseDuration
            ? 1 +
              timing.pulseAmount *
                Math.sin((pulseLocal / timing.pulseDuration) * Math.PI)
            : 1;

        const breatheAmplitude = 0.012 + 0.018 * heavy;
        const breathePeriod = 170 + (90 - 170) * heavy;
        const breathe =
          1 + sineDrift(frame, breatheAmplitude, breathePeriod, index * 1.3);

        const scale = copy.unit * (1 + 0.15 * grow) * pulse * breathe;

        const color = interpolateColors(
          frame,
          [0, timing.moveDuration, timing.colorStart, timing.colorEnd],
          [
            copy.color,
            theme.colors.terracotta,
            theme.colors.terracotta,
            theme.colors.darkGray,
          ],
        );

        const labelTop = y + (size * scale) / 2 + PATTERN.labelGap;

        return (
          <div key={`pattern-${index}`}>
            <PlacedBlob
              path={copy.shape}
              size={size}
              x={x}
              y={y}
              scale={scale}
              color={color}
            />

            {/* The Beige copy keeps its 2px Terracotta outline from Scene 01
                until its fill has turned Terracotta. */}
            {copy.outlined ? (
              <PlacedBlob
                path={copy.shape}
                size={size}
                x={x}
                y={y}
                scale={scale}
                opacity={1 - grow}
                filled={false}
                stroke={theme.colors.terracotta}
                strokeWidth={2}
              />
            ) : null}

            <div
              style={{
                position: 'absolute',
                top: labelTop,
                left: x - 220,
                width: 440,
                opacity: nameOpacity,
              }}
            >
              <ArabicText
                text={CONTENT.pattern.labels[index]}
                size={PATTERN.labelSize}
                weight={600}
                family={theme.fonts.heading}
                color={theme.colors.darkGray}
                lineHeight={1.2}
              />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
