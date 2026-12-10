import { interpolate, useCurrentFrame } from 'remotion';
import { Caption } from '../../components/comparison/Caption';
import { IconGlyph } from '../../components/comparison/IconGlyph';
import { StageBackdrop } from '../../components/comparison/StageBackdrop';
import { StickFigure, stickJoints } from '../../components/comparison/StickFigure';
import { TensionRope } from '../../components/comparison/TensionRope';
import {
  ANALYSIS,
  CONTENT,
  FATIGUE,
  HEADLINE,
  HOOK,
  LOOK,
  PALETTE,
  STAGE,
} from '../../config/comparison';
import { clamp, easeSoft } from '../../utils/animation';
import { mixHex } from '../../utils/color';

/**
 * Scene 03 — The Analysis (240f · ~8s)
 *
 * The scene opens on a held stillness: ropes taut, figure crouched, nothing
 * moves but the headline and a subtle lift of the light. Then the ropes
 * slacken and dissolve, and two echoes remain standing on the ground — gym
 * and code — while the figure turns between them.
 */
export const Scene03Analysis: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = ANALYSIS.timing;

  const lift = interpolate(frame, [0, timing.liftDuration], [0, 1], {
    ...clamp,
    easing: easeSoft,
  });

  const release = interpolate(
    frame,
    [timing.poseStart, timing.poseEnd],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const turnWindow = (start: number, end: number): number =>
    interpolate(frame, [start, start + 10, end - 10, end], [0, 1, 1, 0], clamp);

  const turnLeft = turnWindow(timing.headLeftStart, timing.headLeftEnd);
  const turnRight = turnWindow(timing.headRightStart, timing.headRightEnd);

  // The glance follows the real position of each echo instead of a hard-coded
  // direction, and the upper body moves a little with it.
  const lookAt = (x: number): number =>
    Math.max(-1, Math.min(1, (x - HOOK.figure.stepToX) / LOOK.rangePx));
  const look =
    lookAt(ANALYSIS.pair[0].echoX) * turnLeft +
    lookAt(ANALYSIS.pair[1].echoX) * turnRight;

  const captionAOpacity = interpolate(
    frame,
    [
      timing.captionA.in,
      timing.captionA.in + timing.captionA.duration,
      timing.captionA.out,
      timing.captionA.out + timing.captionA.outDuration,
    ],
    [0, 1, 1, 0],
    clamp,
  );

  const captionBOpacity = interpolate(
    frame,
    [timing.captionB.in, timing.captionB.in + timing.captionB.duration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const underlineA = interpolate(
    frame,
    [
      timing.captionA.underlineStart,
      timing.captionA.underlineStart + timing.captionA.underlineDuration,
    ],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const underlineB = interpolate(
    frame,
    [
      timing.captionB.underlineStart,
      timing.captionB.underlineStart + timing.captionB.underlineDuration,
    ],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const mainPose = {
    x: HOOK.figure.stepToX,
    feetY: STAGE.groundY,
    facing: -1 as const,
    leanDeg:
      FATIGUE.pose.lean -
      LOOK.leanDeg * look +
      (ANALYSIS.pose.lean - FATIGUE.pose.lean) * release,
    torsoShiftX: LOOK.torsoPx * look,
    headTiltDeg:
      8 + (3 - 8) * release - LOOK.tiltDeg * look,
    headShiftX: LOOK.headPx * look,
    crouch:
      FATIGUE.pose.crouch +
      (ANALYSIS.pose.crouch - FATIGUE.pose.crouch) * release,
  };

  const joints = stickJoints(mainPose);
  const shoulder = { x: joints.shoulder.x, y: joints.shoulder.y + 10 };

  const pairAppear = interpolate(
    frame,
    [timing.pairAppearStart, timing.pairAppearStart + timing.pairAppearDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const pairIconMove = interpolate(
    frame,
    [timing.pairIconStart, timing.pairIconStart + timing.pairIconDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const othersOut = interpolate(
    frame,
    [
      timing.otherIconsOutStart,
      timing.otherIconsOutStart + timing.otherIconsOutDuration,
    ],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  return (
    <StageBackdrop lift={lift}>
      {ANALYSIS.pair.map((member) => (
        <div key={member.kind} style={{ opacity: pairAppear }}>
          <StickFigure
            x={member.echoX}
            feetY={STAGE.groundY}
            height={ANALYSIS.pairHeight}
            facing={member.echoX < HOOK.figure.stepToX ? 1 : -1}
            color={mixHex(PALETTE.secondary, PALETTE.cream, pairAppear * 0.7)}
            strokeWidth={4.5}
            glowOpacity={0.12}
            drawProgress={pairAppear}
          />
        </div>
      ))}

      {FATIGUE.ropes.map((rope, index) => {
        const relStart = timing.ropeReleaseStart + index * timing.ropeStagger;
        const releaseP = interpolate(
          frame,
          [relStart, relStart + timing.ropeFadeDuration],
          [0, 1],
          { ...clamp, easing: easeSoft },
        );
        const ropeOpacity =
          1 -
          interpolate(
            frame,
            [
              relStart + timing.ropeFadeDuration * 0.55,
              relStart + timing.ropeFadeDuration,
            ],
            [0, 1],
            { ...clamp, easing: easeSoft },
          );

        const tensionNow = 1 - releaseP;
        // Phase continuity with scene 2: the strands were frozen at
        // `holdStart`, so the first frame of this scene repeats that exact
        // shape, and the held beat keeps it still.
        const flowTime =
          FATIGUE.timing.holdStart +
          Math.max(0, frame - timing.freezeEnd) -
          rope.at;

        const pairMember = ANALYSIS.pair[index];
        const isPair = pairMember !== undefined;

        let iconX = rope.x;
        let iconY = rope.y;
        let iconOpacity = ropeOpacity;
        let iconSize = FATIGUE.ropeIconSize;

        if (isPair) {
          const targetX = pairMember.echoX;
          const targetY =
            STAGE.groundY - ANALYSIS.pairHeight - ANALYSIS.pairIconLift;
          iconX = rope.x + (targetX - rope.x) * pairIconMove;
          iconY = rope.y + (targetY - rope.y) * pairIconMove;
          iconOpacity = 1;
          iconSize =
            FATIGUE.ropeIconSize +
            (ANALYSIS.pairIconSize - FATIGUE.ropeIconSize) * pairIconMove;
        } else {
          iconOpacity = (1 - othersOut) * ropeOpacity;
        }

        return (
          <div key={rope.kind}>
            <TensionRope
              fromX={shoulder.x + (rope.x < shoulder.x ? -18 : 18)}
              fromY={shoulder.y - 4}
              toX={rope.x}
              toY={rope.y}
              tension={tensionNow}
              time={flowTime}
              seed={index}
              color={mixHex(
                PALETTE.secondary,
                PALETTE.tension,
                tensionNow * 0.85,
              )}
              progress={1}
              opacity={ropeOpacity}
            />
            <div
              style={{
                position: 'absolute',
                left: iconX,
                top: iconY,
                opacity: iconOpacity,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <IconGlyph
                kind={rope.kind}
                size={iconSize}
                color={PALETTE.cream}
                strokeWidth={3}
                glowOpacity={0.14}
              />
            </div>
          </div>
        );
      })}

      <StickFigure
        {...mainPose}
        color={PALETTE.figure}
        glowOpacity={0.06 + 0.04 * release}
        opacity={0.84 + 0.08 * release}
      />

      <Caption
        lines={CONTENT.captions.analysis.a.lines}
        top={STAGE.headlineTop}
        size={HEADLINE.size}
        lineHeight={HEADLINE.lineHeight}
        gap={HEADLINE.gap}
        maxWidth={HEADLINE.maxWidth}
        color={PALETTE.cream}
        underlineColor={PALETTE.tension}
        underlineWidth={HEADLINE.underlineWidth}
        underlineProgress={underlineA}
        opacity={captionAOpacity}
      />

      <Caption
        lines={CONTENT.captions.analysis.b.lines}
        top={STAGE.headlineTop}
        size={HEADLINE.size}
        lineHeight={HEADLINE.lineHeight}
        gap={HEADLINE.gap}
        maxWidth={HEADLINE.maxWidth}
        color={PALETTE.cream}
        underlineColor={PALETTE.tension}
        underlineWidth={HEADLINE.underlineWidth}
        underlineProgress={underlineB}
        opacity={captionBOpacity}
      />
    </StageBackdrop>
  );
};
