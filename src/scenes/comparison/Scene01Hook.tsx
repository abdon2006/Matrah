import { interpolate, useCurrentFrame } from 'remotion';
import { Caption } from '../../components/comparison/Caption';
import { IconGlyph } from '../../components/comparison/IconGlyph';
import { StageBackdrop } from '../../components/comparison/StageBackdrop';
import { StickFigure } from '../../components/comparison/StickFigure';
import {
  CONTENT,
  HEADLINE,
  HOOK,
  LOOK,
  PALETTE,
  STAGE,
  STICK,
} from '../../config/comparison';
import { clamp, easeSoft } from '../../utils/animation';

/** Smooth 0 → 1 → 0 window used for the figure's glances. */
const glanceTurn = (frame: number, start: number, hold: number): number => {
  return interpolate(
    frame,
    [start, start + 14, start + hold, start + hold + 18],
    [0, 1, 1, 0],
    clamp,
  );
};

/**
 * Scene 01 — The Hook (450f · ~15s)
 *
 * The figure walks in along the ground line and stops. One by one, smaller
 * echoes appear — other people, each carrying an aspiration as a small
 * drawn glyph — and the figure turns its head toward each. No bubble, no
 * orbit: the crowding is done by the people accumulating on the same stage.
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = HOOK.timing;
  const figure = HOOK.figure;

  const walkAmount = interpolate(
    frame,
    [
      figure.walkStart,
      figure.walkStart + 12,
      figure.walkEnd - 14,
      figure.walkEnd,
    ],
    [0, 1, 1, 0],
    clamp,
  );

  const walkedX = interpolate(
    frame,
    [figure.walkStart, figure.walkEnd],
    [figure.startX, figure.endX],
    { ...clamp, easing: easeSoft },
  );

  const stepX = interpolate(
    frame,
    [figure.stepStart, figure.stepEnd],
    [0, figure.stepToX - figure.endX],
    { ...clamp, easing: easeSoft },
  );

  const mainX = walkedX + stepX;
  const stepWalk = interpolate(
    frame,
    [figure.stepStart, figure.stepStart + 8, figure.stepEnd - 8, figure.stepEnd],
    [0, 1, 1, 0],
    clamp,
  );

  const travelled = figure.startX - mainX;
  const walkPhase = (travelled / STICK.strideCyclePx) * Math.PI;
  const effectiveWalk = Math.max(walkAmount, stepWalk);

  // A glance follows the echo's real position relative to the figure, and the
  // upper body shifts a little with the head so the posture stays believable.
  let look = 0;
  let weight = 0;

  for (const echo of HOOK.echoes) {
    const turn = glanceTurn(
      frame,
      echo.at + HOOK.glance.delay,
      HOOK.glance.hold,
    );

    if (turn > 0) {
      const relative = Math.max(
        -1,
        Math.min(1, (echo.x - mainX) / LOOK.rangePx),
      );
      look += relative * turn;
      weight += turn;
    }
  }

  if (weight > 1) {
    look /= weight;
  }

  const torsoShiftX = LOOK.torsoPx * look;
  const headShiftX = LOOK.headPx * look;
  const headTiltDeg = -LOOK.tiltDeg * look;

  const dim = interpolate(
    frame,
    [timing.dimStart, timing.dimEnd],
    [1, 0.62],
    { ...clamp, easing: easeSoft },
  );

  const captionOpacity = interpolate(
    frame,
    [
      timing.captionIn,
      timing.captionIn + timing.captionDuration,
      timing.captionOut,
      timing.captionOut + timing.captionOutDuration,
    ],
    [0, 1, 1, 0],
    clamp,
  );

  const underline = interpolate(
    frame,
    [timing.underlineStart, timing.underlineStart + timing.underlineDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  return (
    <StageBackdrop>
      {HOOK.echoes.map((echo) => {
        const draw = interpolate(
          frame,
          [echo.at, echo.at + timing.echoDrawDuration],
          [0, 1],
          { ...clamp, easing: easeSoft },
        );
        const iconDraw = interpolate(
          frame,
          [
            echo.at + 6,
            echo.at + 6 + timing.iconDrawDuration,
          ],
          [0, 1],
          { ...clamp, easing: easeSoft },
        );

        return (
          <div key={echo.kind} style={{ opacity: draw * dim }}>
            <StickFigure
              x={echo.x}
              feetY={STAGE.groundY}
              height={HOOK.echoHeight}
              facing={echo.x < figure.endX ? 1 : -1}
              color={PALETTE.secondary}
              strokeWidth={4}
              glowOpacity={0.1}
              drawProgress={draw}
            />
            <div
              style={{
                position: 'absolute',
                left: echo.x,
                top: STAGE.groundY - HOOK.echoHeight - HOOK.iconLift,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <IconGlyph
                kind={echo.kind}
                size={HOOK.iconSize}
                color={PALETTE.cream}
                strokeWidth={3}
                progress={iconDraw}
              />
            </div>
          </div>
        );
      })}

      <StickFigure
        x={mainX}
        feetY={STAGE.groundY}
        facing={-1}
        leanDeg={
          figure.standLean +
          (figure.lean - figure.standLean) * effectiveWalk -
          LOOK.leanDeg * look
        }
        torsoShiftX={torsoShiftX}
        headTiltDeg={headTiltDeg}
        headShiftX={headShiftX}
        walkPhase={walkPhase}
        walkAmount={effectiveWalk}
        color={PALETTE.figure}
      />

      <Caption
        lines={CONTENT.captions.hook.lines}
        top={STAGE.headlineTop}
        size={HEADLINE.size}
        lineHeight={HEADLINE.lineHeight}
        gap={HEADLINE.gap}
        maxWidth={HEADLINE.maxWidth}
        color={PALETTE.cream}
        underlineColor={PALETTE.tension}
        underlineWidth={HEADLINE.underlineWidth}
        underlineProgress={underline}
        opacity={captionOpacity}
      />
    </StageBackdrop>
  );
};
