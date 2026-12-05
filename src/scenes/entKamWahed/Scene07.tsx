import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { PlacedBlob } from '../../components/PlacedBlob';
import { WordReveal } from '../../components/WordReveal';
import { CONTENT, ENDING, SHAPES, STEPS } from '../../config/entKamWahed';
import { theme } from '../../config/theme';
import { clamp, easeSoft } from '../../utils/animation';

/**
 * Scene 07 — The Ending (330f · 11s)
 *
 * The last three sentences arrive one after another. Each earlier sentence
 * stays behind at low opacity, so the thought accumulates instead of resetting.
 */
export const Scene07: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = ENDING.timing;

  const blobExit = interpolate(
    frame,
    [timing.blobExit, timing.blobExit + timing.blobExitDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const lineOpacity = (index: number): number => {
    if (index === 2) {
      return interpolate(
        frame,
        [timing.exitAt, timing.exitAt + timing.exitDuration],
        [1, 0],
        { ...clamp, easing: easeSoft },
      );
    }

    const start = timing.dimAt[index];

    return interpolate(
      frame,
      [start, start + timing.dimDuration],
      [1, 0.2],
      { ...clamp, easing: easeSoft },
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.antiqueCream }}>
      <PlacedBlob
        path={SHAPES.core}
        size={STEPS.merge.size}
        x={STEPS.merge.x}
        y={STEPS.merge.y}
        scale={1 + 0.05 * blobExit}
        opacity={1 - blobExit}
        color={theme.colors.terracotta}
      />

      {CONTENT.ending.lines.map((words, index) => (
        <div
          key={`line-${index}`}
          style={{
            position: 'absolute',
            top: ENDING.tops[index],
            left: 0,
            right: 0,
            opacity: lineOpacity(index),
          }}
        >
          <WordReveal
            words={words}
            frame={frame}
            startFrame={timing.lineStart[index]}
            stagger={timing.stagger}
            duration={timing.wordDuration}
            size={ENDING.size}
            weight={600}
            color={theme.colors.darkGray}
            accentColor={theme.colors.terracotta}
            style={{ maxWidth: ENDING.maxWidth, marginInline: 'auto' }}
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};
