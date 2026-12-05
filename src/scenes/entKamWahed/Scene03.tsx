import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  useCurrentFrame,
} from 'remotion';
import { ArabicText } from '../../components/ArabicText';
import { PlacedBlob } from '../../components/PlacedBlob';
import { WordReveal } from '../../components/WordReveal';
import {
  CONTENT,
  HOOK,
  PATTERN,
  SHAPES,
  STYLE,
} from '../../config/entKamWahed';
import { theme } from '../../config/theme';
import { clamp, easeSoft } from '../../utils/animation';

/**
 * Scene 03 — Style or Self? (420f · 14s)
 *
 * A terracotta core inside a Dark Gray outline: the self and the style it
 * wears. Focus moves between them while the question builds, then the ring
 * slows down and closes in until the two are impossible to separate.
 */
export const Scene03: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = STYLE.timing;

  const appear = interpolate(
    frame,
    [timing.appearStart, timing.appearStart + timing.appearDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const ringIn = interpolate(
    frame,
    [timing.ringInStart, timing.ringInEnd],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const ringOut = interpolate(
    frame,
    [timing.ringOutStart, timing.ringOutEnd],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const ringFocus = ringIn * (1 - ringOut);

  const blobIn = interpolate(
    frame,
    [timing.blobInStart, timing.blobInEnd],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const blobOut = interpolate(
    frame,
    [timing.blobOutStart, timing.blobOutEnd],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const blobFocus = blobIn * (1 - blobOut);

  const closing = interpolate(
    frame,
    [timing.closingStart, timing.closingEnd],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const captionIn = interpolate(
    frame,
    [timing.captionStart, timing.captionStart + timing.captionDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const captionOut = interpolate(
    frame,
    [timing.captionOut, timing.captionOut + timing.captionOutDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const captionOpacity = captionIn * (1 - captionOut);

  const questionOpacity = interpolate(
    frame,
    [timing.questionStart, timing.questionStart + timing.questionDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  ) * interpolate(
    frame,
    [timing.transitionStart - 15, timing.transitionStart + 15],
    [1, 0],
    { ...clamp, easing: easeSoft },
  );

  const background = interpolateColors(
    frame,
    [timing.transitionStart, timing.transitionStart + timing.transitionDuration],
    [theme.colors.antiqueCream, theme.colors.terracotta],
  );

  const sway =
    Math.sin((frame / STYLE.ring.period) * Math.PI * 2) *
    STYLE.ring.swayDegrees *
    (1 - closing * 0.85);

  const ringScale = (1 + 0.1 * ringFocus - 0.45 * closing) * (0.9 + 0.1 * appear);
  const ringOpacity = appear * (1 - 0.6 * blobFocus);

  const blobScale = (1 + 0.15 * blobFocus) * (0.9 + 0.1 * appear);
  const blobOpacity = appear * (1 - 0.5 * blobFocus);

  const growScale = interpolate(
    frame,
    [timing.transitionStart, timing.transitionStart + timing.transitionDuration],
    [1, 14],
    { ...clamp, easing: easeSoft },
  );

  const greyOut = interpolate(frame, [0, timing.exitDuration], [0, 1], {
    ...clamp,
    easing: easeSoft,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: background }}>
      {/* The three named copies from Scene 02 leave the frame. */}
      {HOOK.copies.map((copy, index) => (
        <PlacedBlob
          key={`exit-${index}`}
          path={copy.shape}
          size={HOOK.blob.size}
          x={PATTERN.targets[index].x}
          y={PATTERN.targets[index].y}
          scale={copy.unit * PATTERN.grow * (1 + 0.05 * greyOut)}
          opacity={1 - greyOut}
          color={theme.colors.darkGray}
        />
      ))}

      <PlacedBlob
        path={SHAPES.core}
        size={STYLE.blob.size}
        x={STYLE.blob.x}
        y={STYLE.blob.y}
        scale={blobScale}
        opacity={blobOpacity}
        color={theme.colors.terracotta}
      />

      {/* Drawn after the core so that, when they overlap at the end, the
          outline still cuts across the filled shape. */}
      <PlacedBlob
        path={SHAPES.ring}
        size={STYLE.ring.size}
        x={STYLE.blob.x}
        y={STYLE.blob.y}
        scale={ringScale}
        rotation={sway}
        opacity={ringOpacity}
        filled={false}
        stroke={theme.colors.darkGray}
        strokeWidth={STYLE.ring.strokeWidth + 2 * ringFocus}
      />

      {frame >= timing.transitionStart ? (
        <PlacedBlob
          path={SHAPES.core}
          size={STYLE.blob.size}
          x={STYLE.blob.x}
          y={STYLE.blob.y}
          scale={growScale}
          color={theme.colors.terracotta}
        />
      ) : null}

      <div
        style={{
          position: 'absolute',
          left: 90,
          right: 90,
          bottom: STYLE.caption.bottom,
          opacity: captionOpacity,
        }}
      >
        <ArabicText
          text={CONTENT.style.caption}
          size={STYLE.caption.size}
          weight={400}
          family={theme.fonts.body}
          color={theme.colors.darkGray}
          lineHeight={STYLE.caption.lineHeight}
          style={{ maxWidth: STYLE.caption.maxWidth, marginInline: 'auto' }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: STYLE.question.top,
          left: 0,
          right: 0,
          opacity: questionOpacity,
        }}
      >
        <WordReveal
          words={CONTENT.style.question}
          frame={frame}
          startFrame={timing.questionStart}
          stagger={0}
          duration={timing.questionDuration}
          size={STYLE.question.size}
          weight={600}
          color={theme.colors.darkGray}
          accentColor={theme.colors.terracotta}
          style={{
            maxWidth: STYLE.question.maxWidth,
            marginInline: 'auto',
            opacity: questionOpacity,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
