import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { ArabicText } from '../../components/ArabicText';
import { PlacedBlob } from '../../components/PlacedBlob';
import { CONTENT, SHAPES, STEPS } from '../../config/entKamWahed';
import { theme } from '../../config/theme';
import { clamp, easeSoft } from '../../utils/animation';

/**
 * Scene 06 — The Three Steps (600f · 20s)
 *
 * Three small shapes, three short instructions, one at a time. At the end they
 * gather in the middle and become a single shape again.
 */
export const Scene06: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = STEPS.timing;

  const titleIn = interpolate(frame, [0, timing.titleDuration], [0, 1], {
    ...clamp,
    easing: easeSoft,
  });
  const titleOut = interpolate(
    frame,
    [timing.titleOut, timing.titleOut + timing.titleOutDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const titleOpacity = titleIn * (1 - titleOut);

  const textExit = interpolate(
    frame,
    [timing.textExit, timing.textExit + timing.textExitDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const gather = interpolate(
    frame,
    [timing.gatherStart, timing.gatherStart + timing.gatherDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const mergeIn = interpolate(
    frame,
    [timing.mergeStart, timing.mergeStart + timing.mergeDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.antiqueCream }}>
      <div
        style={{
          position: 'absolute',
          top: STEPS.title.top,
          left: 0,
          right: 0,
          opacity: titleOpacity,
        }}
      >
        <ArabicText
          text={CONTENT.steps.title}
          size={STEPS.title.size}
          weight={600}
          family={theme.fonts.heading}
          color={theme.colors.darkGray}
          lineHeight={1.25}
        />
      </div>

      {STEPS.rows.map((row, index) => {
        const blobEnter = interpolate(
          frame,
          [timing.blobAt[index], timing.blobAt[index] + timing.blobDuration],
          [0, 1],
          { ...clamp, easing: easeSoft },
        );
        const textIn = interpolate(
          frame,
          [timing.textAt[index], timing.textAt[index] + timing.textDuration],
          [0, 1],
          { ...clamp, easing: easeSoft },
        );

        const blobX = row.blob.x + (STEPS.merge.x - row.blob.x) * gather;
        const blobY = row.blob.y + (STEPS.merge.y - row.blob.y) * gather;
        const blobScale = (0.6 + 0.4 * blobEnter) * (1 - 0.22 * gather);

        return (
          <div key={`step-${index}`}>
            <PlacedBlob
              path={SHAPES.copyA}
              size={row.blob.size}
              x={blobX}
              y={blobY}
              scale={blobScale}
              opacity={blobEnter * (1 - mergeIn)}
              color={theme.colors.terracotta}
            />

            <div
              style={{
                position: 'absolute',
                top: row.textTop,
                left: STEPS.text.x,
                width: STEPS.text.width,
                opacity: textIn * (1 - textExit),
                transform: `translateY(${(1 - textIn) * 16}px)`,
              }}
            >
              <ArabicText
                text={CONTENT.steps.rows[index]}
                size={STEPS.text.size}
                weight={400}
                family={theme.fonts.body}
                color={theme.colors.darkGray}
                align="right"
                lineHeight={STEPS.text.lineHeight}
              />
            </div>
          </div>
        );
      })}

      <PlacedBlob
        path={SHAPES.core}
        size={STEPS.merge.size}
        x={STEPS.merge.x}
        y={STEPS.merge.y}
        scale={0.85 + 0.15 * mergeIn}
        opacity={mergeIn}
        color={theme.colors.terracotta}
      />
    </AbsoluteFill>
  );
};
