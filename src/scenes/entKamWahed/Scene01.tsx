import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { PlacedBlob } from '../../components/PlacedBlob';
import { WordReveal } from '../../components/WordReveal';
import { CONTENT, HOOK, SHAPES } from '../../config/entKamWahed';
import { theme } from '../../config/theme';
import { clamp, easeSoft, sineDrift } from '../../utils/animation';

/**
 * Scene 01 — The Hook (345f · 11.5s)
 *
 * One shape enters, asks the question, then quietly buds three copies of
 * itself while the answer arrives. Nothing explodes: the copies grow out of the
 * original from behind and settle, so the idea is "more than one", not "many".
 */
export const Scene01: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = HOOK.timing;
  const { x, y, size } = HOOK.blob;

  const enter = interpolate(
    frame,
    [0, timing.enterDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const enterOpacity = interpolate(frame, [0, 12], [0, 1], clamp);

  const tiltProgress = interpolate(
    frame,
    [timing.tiltStart, timing.tiltEnd],
    [0, 1],
    clamp,
  );
  const tilt = Math.sin(tiltProgress * Math.PI * 2) * 3;

  const inflate = interpolate(
    frame,
    [timing.inflateStart, timing.inflateEnd],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const breathe =
    1 + sineDrift(frame, 0.012, 170, 0.4);

  // A small counter-push of the parent shape while a copy detaches.
  const budPush = HOOK.copies.reduce((total, copy, index) => {
    const start = timing.buds[index];
    const local = frame - start;

    if (local < 0 || local > timing.budDuration) {
      return total;
    }

    const half = timing.budDuration / 2;
    const push =
      local <= half
        ? easeSoft(local / half)
        : 1 - easeSoft((local - half) / half);

    return total + Math.sign(copy.x - x) * 7 * push;
  }, 0);

  const questionExit = interpolate(
    frame,
    [timing.questionExit, timing.questionExit + timing.questionExitDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const blobScale =
    (0.85 + 0.15 * enter) * breathe * (1 + 0.08 * inflate);

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.antiqueCream }}>
      {HOOK.copies.map((copy, index) => {
        const start = timing.buds[index];
        const local = frame - start;
        const appear = interpolate(local, [0, 6], [0, 1], clamp);
        const travel = interpolate(local, [9, timing.budDuration], [0, 1], {
          ...clamp,
          easing: easeSoft,
        });
        const growth = interpolate(local, [0, 9, timing.budDuration], [0.2, 0.55, 1], clamp);
        const overshoot = 1 + 0.03 * Math.sin(Math.PI * travel);
        const scale = copy.unit * growth * overshoot;

        return (
          <PlacedBlob
            key={`copy-${index}`}
            path={copy.shape}
            size={size}
            x={x + (copy.x - x) * travel}
            y={y + (copy.y - y) * travel}
            scale={scale}
            opacity={appear * copy.opacity}
            color={copy.color}
            filled={!copy.outlined}
            stroke={copy.outlined ? theme.colors.terracotta : undefined}
            strokeWidth={2}
          />
        );
      })}

      <PlacedBlob
        path={SHAPES.core}
        size={size}
        x={x}
        y={y}
        scale={blobScale}
        rotation={tilt}
        offsetX={budPush - 10 * inflate}
        opacity={enterOpacity}
        color={theme.colors.terracotta}
      />

      <div
        style={{
          position: 'absolute',
          top: HOOK.question.top,
          left: 0,
          right: 0,
          opacity: 1 - questionExit,
          transform: `translateY(${-14 * questionExit}px)`,
        }}
      >
        <WordReveal
          words={CONTENT.hook.question}
          frame={frame}
          startFrame={timing.questionStart}
          stagger={timing.questionStagger}
          duration={timing.questionWord}
          size={HOOK.question.size}
          weight={HOOK.question.weight}
          color={theme.colors.darkGray}
          accentColor={theme.colors.terracotta}
          style={{ maxWidth: HOOK.question.maxWidth, marginInline: 'auto' }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: HOOK.answer.top,
          left: 0,
          right: 0,
        }}
      >
        <WordReveal
          words={CONTENT.hook.answer}
          frame={frame}
          startFrame={timing.answerStart}
          stagger={timing.answerStagger}
          duration={timing.answerWord}
          size={HOOK.answer.size}
          weight={HOOK.answer.weight}
          color={theme.colors.darkGray}
          accentColor={theme.colors.terracotta}
          style={{ maxWidth: HOOK.answer.maxWidth, marginInline: 'auto' }}
        />
      </div>
    </AbsoluteFill>
  );
};
