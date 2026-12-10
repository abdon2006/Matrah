import { interpolate, useCurrentFrame } from 'remotion';
import { ArabicText } from '../../components/ArabicText';
import { Caption } from '../../components/comparison/Caption';
import { IconGlyph } from '../../components/comparison/IconGlyph';
import { StageBackdrop } from '../../components/comparison/StageBackdrop';
import { StickFigure } from '../../components/comparison/StickFigure';
import {
  ANALYSIS,
  CONTENT,
  HEADLINE,
  LOOK,
  MARK,
  PALETTE,
  RESOLUTION,
  STAGE,
  STICK,
} from '../../config/comparison';
import { theme } from '../../config/theme';
import { clamp, easeSoft } from '../../utils/animation';
import { mixHex } from '../../utils/color';

/**
 * Scene 04 — The Choice (300f · ~10s)
 *
 * A held beat, then the code echo dissolves. The dumbbell glyph descends and
 * lands on the ground beside the figure — one chosen direction, deliberately
 * ordinary. The gym echo leaves, the figure recovers most of its posture and
 * takes slow steps forward as three small stones draw themselves along the
 * path. The wordmark closes the film in stillness.
 */
export const Scene04Resolution: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = RESOLUTION.timing;

  const recovery = interpolate(
    frame,
    [timing.poseStart, timing.poseStart + timing.poseDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const codeOut = interpolate(
    frame,
    [timing.codeOutStart, timing.codeOutStart + timing.codeOutDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const gymOut = interpolate(
    frame,
    [timing.gymOutStart, timing.gymOutStart + timing.gymOutDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const descend = interpolate(
    frame,
    [timing.iconDescendStart, timing.iconDescendStart + timing.iconDescendDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  // A small physical reaction: the upper body follows the dumbbell as it
  // falls, then settles forward before the walk starts.
  const glance = interpolate(
    frame,
    [
      timing.iconDescendStart + 8,
      timing.iconDescendStart + 26,
      RESOLUTION.walk.start - 12,
      RESOLUTION.walk.start,
    ],
    [0, 1, 1, 0],
    { ...clamp, easing: easeSoft },
  );

  const walkX = interpolate(
    frame,
    [RESOLUTION.walk.start, RESOLUTION.walk.end],
    [RESOLUTION.walk.fromX, RESOLUTION.walk.toX],
    { ...clamp, easing: easeSoft },
  );

  const walkAmount = interpolate(
    frame,
    [
      timing.walkAmountIn,
      timing.walkAmountIn + 12,
      timing.walkAmountOut - 12,
      timing.walkAmountOut,
    ],
    [0, 1, 1, 0],
    clamp,
  );

  const travelled = RESOLUTION.walk.fromX - walkX;
  const walkPhase = (travelled / STICK.strideCyclePx) * Math.PI;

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
    [
      timing.captionB.in,
      timing.captionB.in + timing.captionB.duration,
      timing.captionB.out,
      timing.captionB.out + timing.captionB.outDuration,
    ],
    [0, 1, 1, 0],
    clamp,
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

  const markOpacity = interpolate(
    frame,
    [timing.markIn, timing.markIn + timing.markDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const dumbbellStart = {
    x: ANALYSIS.pair[0].echoX,
    y: STAGE.groundY - ANALYSIS.pairHeight - ANALYSIS.pairIconLift,
  };
  const dumbbellX =
    dumbbellStart.x +
    (RESOLUTION.dumbbellLanding.x - dumbbellStart.x) * descend;
  const dumbbellY =
    dumbbellStart.y +
    (RESOLUTION.dumbbellLanding.y - dumbbellStart.y) * descend;

  // The look is read from the glyph's real position: it starts on the left
  // where the glyph lifts off, and ends to the right of the figure.
  const look =
    Math.max(-1, Math.min(1, ((dumbbellX - walkX) / LOOK.rangePx) * 1.4)) *
    glance;

  const codeMember = ANALYSIS.pair[1];
  const pairColor = mixHex(PALETTE.secondary, PALETTE.cream, 0.7);

  return (
    <StageBackdrop lift={1}>
      <div style={{ opacity: 1 - gymOut }}>
        <StickFigure
          x={ANALYSIS.pair[0].echoX}
          feetY={STAGE.groundY}
          height={ANALYSIS.pairHeight}
          facing={1}
          color={pairColor}
          strokeWidth={4.5}
          glowOpacity={0.12}
        />
      </div>

      <div style={{ opacity: 1 - codeOut }}>
        <StickFigure
          x={codeMember.echoX}
          feetY={STAGE.groundY}
          height={ANALYSIS.pairHeight}
          facing={-1}
          color={pairColor}
          strokeWidth={4.5}
          glowOpacity={0.12}
          dashed={codeOut > 0.02}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          left: dumbbellX,
          top: dumbbellY,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <IconGlyph
          kind="dumbbell"
          size={RESOLUTION.dumbbellSize}
          color={PALETTE.cream}
          strokeWidth={3}
          glowOpacity={0.14}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          left: codeMember.echoX,
          top: STAGE.groundY - ANALYSIS.pairHeight - ANALYSIS.pairIconLift,
          opacity: 1 - codeOut,
          transform: `translate(-50%, -50%) scale(${1 - 0.1 * codeOut})`,
        }}
      >
        <IconGlyph
          kind="code"
          size={ANALYSIS.pairIconSize}
          color={PALETTE.cream}
          strokeWidth={3}
          glowOpacity={0.14}
        />
      </div>

      {RESOLUTION.stones.map((stone) => {
        const draw = interpolate(
          frame,
          [stone.at, stone.at + RESOLUTION.stone.drawDuration],
          [0, 1],
          { ...clamp, easing: easeSoft },
        );

        return (
          <div
            key={stone.x}
            style={{
              position: 'absolute',
              left: stone.x - RESOLUTION.stone.width / 2,
              top: STAGE.groundY - RESOLUTION.stone.height - 2,
              width: RESOLUTION.stone.width,
              height: RESOLUTION.stone.height,
              borderRadius: RESOLUTION.stone.height / 2,
              border: `2px solid ${PALETTE.secondary}`,
              opacity: draw * 0.85,
              transform: `scaleX(${draw})`,
              transformOrigin: 'center',
            }}
          />
        );
      })}

      <StickFigure
        x={walkX}
        feetY={STAGE.groundY}
        facing={-1}
        leanDeg={
          ANALYSIS.pose.lean +
          (RESOLUTION.pose.lean - ANALYSIS.pose.lean) * recovery -
          LOOK.leanDeg * look
        }
        torsoShiftX={LOOK.torsoPx * look}
        headTiltDeg={3 + (1 - 3) * recovery - LOOK.tiltDeg * look}
        headShiftX={LOOK.headPx * look}
        crouch={
          ANALYSIS.pose.crouch +
          (RESOLUTION.pose.crouch - ANALYSIS.pose.crouch) * recovery
        }
        walkPhase={walkPhase}
        walkAmount={walkAmount}
        color={PALETTE.figure}
        glowOpacity={0.1 + 0.06 * recovery}
        opacity={0.92 + 0.08 * recovery}
      />

      <Caption
        lines={CONTENT.captions.resolution.a.lines}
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
        lines={CONTENT.captions.resolution.b.lines}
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

      <div
        style={{
          position: 'absolute',
          top: MARK.top,
          left: 0,
          right: 0,
          opacity: markOpacity,
        }}
      >
        <ArabicText
          text={CONTENT.mark}
          size={MARK.size}
          weight={600}
          family={theme.fonts.heading}
          color={PALETTE.cream}
          lineHeight={1.15}
        />
      </div>
    </StageBackdrop>
  );
};
