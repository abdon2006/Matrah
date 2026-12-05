import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  useCurrentFrame,
} from 'remotion';
import { OrganicBlob } from '../../components/OrganicBlob';
import { PlacedBlob } from '../../components/PlacedBlob';
import { AUDIENCE, DISSONANCE, SHAPES } from '../../config/entKamWahed';
import { theme } from '../../config/theme';
import { clamp, easeSoft, sineDrift } from '../../utils/animation';

/**
 * Scene 05 — The Invisible Audience (450f · 15s)
 *
 * "You" is one filled shape. Around it, empty outlines suggest the versions
 * other people see. One of them fills in and grows; the original shrinks
 * beside it. Then the filled shape empties again and only you remain.
 */
export const Scene05: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = AUDIENCE.timing;
  const { x, y, size } = AUDIENCE.main;

  const merge = interpolate(frame, [0, timing.mergeDuration], [0, 1], {
    ...clamp,
    easing: easeSoft,
  });
  const mergeOpacity =
    1 - interpolate(frame, [12, 26], [0, 1], { ...clamp, easing: easeSoft });
  const mergeSize = DISSONANCE.capsule.size + (size - DISSONANCE.capsule.size) * merge;
  const mergeY =
    DISSONANCE.capsule.y + (y - DISSONANCE.capsule.y) * merge;
  const mergeOffset = DISSONANCE.split.travel * (1 - merge);

  const mainOpacity = interpolate(frame, [18, 32], [0, 1], {
    ...clamp,
    easing: easeSoft,
  });

  const mainPulse =
    frame >= timing.mainPulseStart &&
    frame <= timing.mainPulseStart + timing.mainPulseDuration
      ? 1 +
        0.04 *
          Math.sin(
            ((frame - timing.mainPulseStart) / timing.mainPulseDuration) *
              Math.PI,
          )
      : 1;

  const shrink = interpolate(
    frame,
    [timing.shrinkStart, timing.shrinkStart + timing.shrinkDuration],
    [1, 0.85],
    { ...clamp, easing: easeSoft },
  );

  const fill = interpolate(
    frame,
    [timing.fillStart, timing.fillStart + timing.fillDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const grow = interpolate(
    frame,
    [timing.fillStart, timing.fillStart + timing.growDuration],
    [1, 1.2],
    { ...clamp, easing: easeSoft },
  );
  const unfill = interpolate(
    frame,
    [timing.unfillStart, timing.unfillStart + timing.unfillDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const filledOpacity = fill * (1 - unfill);
  const filledScale = grow + (1 - grow) * unfill;

  const background = interpolateColors(
    frame,
    [timing.bgStart, timing.bgStart + timing.bgDuration],
    [theme.colors.terracotta, theme.colors.antiqueCream],
  );

  const contentOpacity =
    1 - interpolate(frame, [410, 445], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: background }}>
      <AbsoluteFill style={{ opacity: contentOpacity }}>
        {/* The two dissonance halves come back together into one shape. */}
        {mergeOpacity > 0 ? (
          <>
            <div
              style={{
                position: 'absolute',
                left: x,
                top: mergeY,
                width: mergeSize,
                height: mergeSize,
                opacity: mergeOpacity,
                transform: `translate(-50%, -50%) translateX(${-mergeOffset}px)`,
                clipPath: 'inset(0 50% 0 0)',
              }}
            >
              <div style={{ transform: `scaleX(${DISSONANCE.capsule.squashX})` }}>
                <OrganicBlob
                  path={SHAPES.capsule}
                  size={mergeSize}
                  color={theme.colors.antiqueCream}
                />
              </div>
            </div>
            <div
              style={{
                position: 'absolute',
                left: x,
                top: mergeY,
                width: mergeSize,
                height: mergeSize,
                opacity: mergeOpacity,
                transform: `translate(-50%, -50%) translateX(${mergeOffset}px)`,
                clipPath: 'inset(0 0 0 50%)',
              }}
            >
              <div style={{ transform: `scaleX(${DISSONANCE.capsule.squashX})` }}>
                <OrganicBlob
                  path={SHAPES.capsule}
                  size={mergeSize}
                  color={theme.colors.antiqueCream}
                />
              </div>
            </div>
          </>
        ) : null}

        {/* Empty outlines: the versions other people are shown. */}
        {AUDIENCE.ghosts.map((ghost, index) => {
          const start = timing.outlinesStart + index * timing.outlineStagger;
          const appear = interpolate(
            frame,
            [start, start + timing.outlineDuration],
            [0, 1],
            { ...clamp, easing: easeSoft },
          );
          const isFilled = index === AUDIENCE.filledIndex;
          const drift = sineDrift(frame, 6, 220 + index * 20, index * 1.4);

          return (
            <div key={`ghost-${index}`}>
              <PlacedBlob
                path={SHAPES.ghosts[index]}
                size={ghost.size}
                x={ghost.x}
                y={ghost.y + drift}
                scale={0.9 + 0.1 * appear}
                rotation={ghost.rotation}
                opacity={appear}
                filled={false}
                stroke={theme.colors.antiqueCream}
                strokeWidth={2}
              />

              {isFilled ? (
                <PlacedBlob
                  path={SHAPES.ghosts[index]}
                  size={ghost.size}
                  x={ghost.x}
                  y={ghost.y + drift}
                  scale={(0.9 + 0.1 * appear) * filledScale}
                  rotation={ghost.rotation}
                  opacity={appear * filledOpacity}
                  color={theme.colors.antiqueCream}
                />
              ) : null}
            </div>
          );
        })}

        <PlacedBlob
          path={SHAPES.core}
          size={size}
          x={x}
          y={y}
          scale={shrink * mainPulse}
          opacity={mainOpacity}
          color={theme.colors.antiqueCream}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
