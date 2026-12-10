import { interpolate, useCurrentFrame } from 'remotion';
import { Caption } from '../../components/comparison/Caption';
import { IconGlyph } from '../../components/comparison/IconGlyph';
import { StageBackdrop } from '../../components/comparison/StageBackdrop';
import { StickFigure, stickJoints } from '../../components/comparison/StickFigure';
import { TensionRope } from '../../components/comparison/TensionRope';
import {
  CONTENT,
  FATIGUE,
  HEADLINE,
  HOOK,
  PALETTE,
  STAGE,
} from '../../config/comparison';
import { clamp, easeSoft } from '../../utils/animation';
import { mixHex } from '../../utils/color';

/**
 * Scene 02 — The Fatigue (330f · ~11s)
 *
 * The echoes dissolve. In their place, four ropes draw themselves from the
 * figure's shoulders out toward the corners, each ending in one aspiration.
 * As they tighten the figure crouches, leans into the pull and its light
 * dims — exhaustion read through posture and light, not through a meter.
 * The last second is held completely still.
 */
export const Scene02Fatigue: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = FATIGUE.timing;

  const pose = interpolate(
    frame,
    [timing.poseStart, timing.poseEnd],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const dim = interpolate(
    frame,
    [timing.dimStart, timing.dimEnd],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const echoesOut = interpolate(
    frame,
    [timing.echoesOutStart, timing.echoesOutStart + timing.echoesOutDuration],
    [0, 1],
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

  const mainPose = {
    x: HOOK.figure.stepToX,
    feetY: STAGE.groundY,
    facing: -1 as const,
    leanDeg: FATIGUE.pose.lean * pose,
    headTiltDeg: 8 * pose,
    crouch: FATIGUE.pose.crouch * pose,
  };

  const joints = stickJoints(mainPose);
  const shoulder = {
    x: joints.shoulder.x,
    y: joints.shoulder.y + 10,
  };

  return (
    <StageBackdrop>
      {HOOK.echoes.map((echo) => {
        const opacity = 0.62 * (1 - echoesOut);

        return (
          <div key={echo.kind} style={{ opacity }}>
            <StickFigure
              x={echo.x}
              feetY={STAGE.groundY}
              height={HOOK.echoHeight}
              facing={echo.x < HOOK.figure.endX ? 1 : -1}
              color={PALETTE.secondary}
              strokeWidth={4}
              glowOpacity={0.1}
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
              />
            </div>
          </div>
        );
      })}

      {FATIGUE.ropes.map((rope, index) => {
        const draw = interpolate(
          frame,
          [rope.at, rope.at + timing.ropeDrawDuration],
          [0, 1],
          { ...clamp, easing: easeSoft },
        );
        const tension = interpolate(
          frame,
          [
            rope.at + timing.ropeDrawDuration * 0.6,
            rope.at + timing.ropeDrawDuration * 0.6 + timing.tensionDuration,
          ],
          [0, 1],
          { ...clamp, easing: easeSoft },
        );
        const iconIn = interpolate(
          frame,
          [rope.at + 24, rope.at + 48],
          [0, 1],
          { ...clamp, easing: easeSoft },
        );
        // The strands flow while the pressure builds, then settle completely
        // for the held final second.
        const flowTime = Math.min(frame, timing.holdStart) - rope.at;

        return (
          <div key={rope.kind}>
            <TensionRope
              fromX={shoulder.x + (rope.x < shoulder.x ? -18 : 18)}
              fromY={shoulder.y - 4}
              toX={rope.x}
              toY={rope.y}
              tension={tension}
              time={flowTime}
              seed={index}
              color={mixHex(PALETTE.secondary, PALETTE.tension, tension * 0.85)}
              progress={draw}
            />
            <div
              style={{
                position: 'absolute',
                left: rope.x,
                top: rope.y,
                opacity: iconIn,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <IconGlyph
                kind={rope.kind}
                size={FATIGUE.ropeIconSize}
                color={PALETTE.cream}
                strokeWidth={3}
                glowOpacity={0.14}
                progress={iconIn}
              />
            </div>
          </div>
        );
      })}

      <StickFigure
        {...mainPose}
        color={PALETTE.figure}
        glowOpacity={0.16 - 0.1 * dim}
        opacity={1 - 0.16 * dim}
      />

      <Caption
        lines={CONTENT.captions.fatigue.lines}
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
