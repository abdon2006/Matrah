import { STICK } from '../../config/comparison';

export type StickPose = {
  /** Horizontal centre of the figure, in composition pixels. */
  readonly x: number;
  /** Y of the ground line the feet rest on. */
  readonly feetY: number;
  readonly height?: number;
  /** -1 faces left, 1 faces right. */
  readonly facing?: -1 | 1;
  /** Positive leans toward the facing direction, in degrees. */
  readonly leanDeg?: number;
  /**
   * Lateral shift of the upper body over planted feet, in pixels. Used with
   * the head turn so a glance reads as a small torso turn, not a floating head.
   */
  readonly torsoShiftX?: number;
  readonly headTiltDeg?: number;
  /** Lateral head offset in pixels — the "looking toward" cue. */
  readonly headShiftX?: number;
  /** 0 upright, 1 fully crouched. */
  readonly crouch?: number;
  /** Walk cycle angle in radians; scenes derive it from travelled distance. */
  readonly walkPhase?: number;
  /** 0 standing, 1 full stride. */
  readonly walkAmount?: number;
};

export type StickJoints = {
  readonly head: { readonly x: number; readonly y: number };
  readonly headRadius: number;
  readonly shoulder: { readonly x: number; readonly y: number };
  readonly hip: { readonly x: number; readonly y: number };
  readonly elbowA: { readonly x: number; readonly y: number };
  readonly handA: { readonly x: number; readonly y: number };
  readonly elbowB: { readonly x: number; readonly y: number };
  readonly handB: { readonly x: number; readonly y: number };
  readonly kneeA: { readonly x: number; readonly y: number };
  readonly footA: { readonly x: number; readonly y: number };
  readonly kneeB: { readonly x: number; readonly y: number };
  readonly footB: { readonly x: number; readonly y: number };
};

const DEG = Math.PI / 180;

/**
 * Pure joint maths for the stick figure. Scenes reuse `stickJoints` to anchor
 * ropes at the shoulder, so the ropes follow the pose instead of a guess.
 */
export const stickJoints = (pose: StickPose): StickJoints => {
  const height = pose.height ?? STICK.height;
  const scale = height / STICK.height;
  const facing = pose.facing ?? -1;
  const leanDeg = pose.leanDeg ?? 0;
  const torsoShiftX = pose.torsoShiftX ?? 0;
  const headTiltDeg = pose.headTiltDeg ?? 0;
  const headShiftX = pose.headShiftX ?? 0;
  const crouch = pose.crouch ?? 0;
  const walkPhase = pose.walkPhase ?? 0;
  const walkAmount = pose.walkAmount ?? 0;

  const headRadius = STICK.headRadius * scale;
  const torsoLength = STICK.torsoLength * scale;
  const legLength = STICK.legLength * scale;

  const hip = {
    x: pose.x,
    y: pose.feetY - legLength + crouch * 34 * scale,
  };

  const leanRad = leanDeg * DEG;
  const shoulder = {
    x: hip.x + facing * Math.sin(leanRad) * torsoLength + torsoShiftX,
    y: hip.y - Math.cos(leanRad) * torsoLength + crouch * 12 * scale,
  };

  const headAngle = (leanDeg + headTiltDeg) * DEG;
  const headReach = STICK.neckGap * scale + headRadius;
  const head = {
    x:
      shoulder.x +
      facing * Math.sin(headAngle) * headReach +
      headShiftX,
    y: shoulder.y - Math.cos(headAngle) * headReach,
  };

  const stride = Math.sin(walkPhase) * STICK.strideAmplitude * scale * walkAmount;
  const stance = STICK.stancePx * scale;
  const offsetA = (1 - walkAmount) * stance + stride;

  const footA = { x: pose.x + offsetA, y: pose.feetY };
  const footB = { x: pose.x - offsetA, y: pose.feetY };

  const kneeFor = (foot: { x: number; y: number }) => ({
    x:
      (hip.x + foot.x) / 2 +
      facing * (14 * scale + crouch * 34 * scale + walkAmount * 8 * scale),
    y: (hip.y + foot.y) / 2 + 4 * scale,
  });

  const handOffset = (side: 1 | -1): number =>
    side * 19 * scale -
    (side === 1 ? offsetA : -offsetA) * 0.72 * walkAmount;

  const handFor = (side: 1 | -1) => ({
    x: shoulder.x + handOffset(side) + facing * 6 * scale,
    y: shoulder.y + 132 * scale + crouch * 18 * scale,
  });

  const elbowFor = (hand: { x: number; y: number }) => ({
    x: (shoulder.x + hand.x) / 2 - facing * 4 * scale,
    y: (shoulder.y + hand.y) / 2 + 10 * scale,
  });

  const handA = handFor(1);
  const handB = handFor(-1);

  return {
    head,
    headRadius,
    shoulder,
    hip,
    elbowA: elbowFor(handA),
    handA,
    elbowB: elbowFor(handB),
    handB,
    kneeA: kneeFor(footA),
    footA,
    kneeB: kneeFor(footB),
    footB,
  };
};

type Props = StickPose & {
  readonly color: string;
  readonly strokeWidth?: number;
  /** Halo intensity behind the core stroke, 0 → none. */
  readonly glowOpacity?: number;
  readonly opacity?: number;
  /** Dashed outline — used for echoes that are dissolving away. */
  readonly dashed?: boolean;
  /** 0 → lines undrawn, 1 → fully drawn. Ignored when dashed. */
  readonly drawProgress?: number;
};

/**
 * The film's character: a thin-line stick figure with no face. Expression
 * comes from posture — lean, crouch, head turn and the walk cycle — never
 * from facial detail. The glow is a second, wider, translucent stroke, which
 * renders faster and more predictably than an SVG blur filter.
 */
export const StickFigure: React.FC<Props> = ({
  color,
  strokeWidth = 5,
  glowOpacity = 0.16,
  opacity = 1,
  dashed = false,
  drawProgress = 1,
  ...pose
}) => {
  const j = stickJoints(pose);
  const progress = Math.min(1, Math.max(0, drawProgress));

  const lineProps = (width: number, extraOpacity: number) => ({
    fill: 'none' as const,
    stroke: color,
    strokeWidth: width,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    pathLength: 1,
    strokeDasharray: dashed ? '0.035 0.028' : 1,
    strokeDashoffset: dashed ? 0 : 1 - progress,
    opacity: extraOpacity,
  });

  const neckEnd = {
    x: j.head.x + (j.shoulder.x - j.head.x) * 0.72,
    y: j.head.y + (j.shoulder.y - j.head.y) * 0.72,
  };

  const renderLayer = (width: number, extraOpacity: number) => (
    <g key={width}>
      <path
        d={`M ${j.shoulder.x} ${j.shoulder.y} L ${j.hip.x} ${j.hip.y}`}
        {...lineProps(width, extraOpacity)}
      />
      <path
        d={`M ${j.shoulder.x} ${j.shoulder.y} L ${neckEnd.x} ${neckEnd.y}`}
        {...lineProps(width, extraOpacity)}
      />
      <path
        d={`M ${j.shoulder.x} ${j.shoulder.y} L ${j.elbowA.x} ${j.elbowA.y} L ${j.handA.x} ${j.handA.y}`}
        {...lineProps(width, extraOpacity)}
      />
      <path
        d={`M ${j.shoulder.x} ${j.shoulder.y} L ${j.elbowB.x} ${j.elbowB.y} L ${j.handB.x} ${j.handB.y}`}
        {...lineProps(width, extraOpacity)}
      />
      <path
        d={`M ${j.hip.x} ${j.hip.y} L ${j.kneeA.x} ${j.kneeA.y} L ${j.footA.x} ${j.footA.y}`}
        {...lineProps(width, extraOpacity)}
      />
      <path
        d={`M ${j.hip.x} ${j.hip.y} L ${j.kneeB.x} ${j.kneeB.y} L ${j.footB.x} ${j.footB.y}`}
        {...lineProps(width, extraOpacity)}
      />
      <circle
        cx={j.head.x}
        cy={j.head.y}
        r={j.headRadius}
        {...lineProps(width, extraOpacity)}
      />
    </g>
  );

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      aria-hidden="true"
      focusable="false"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'visible',
        opacity,
      }}
    >
      {glowOpacity > 0 ? renderLayer(strokeWidth * 2.7, glowOpacity) : null}
      {renderLayer(strokeWidth, 1)}
    </svg>
  );
};
