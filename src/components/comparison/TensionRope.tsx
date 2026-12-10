type Props = {
  readonly fromX: number;
  readonly fromY: number;
  readonly toX: number;
  readonly toY: number;
  /** Downward bow of the rope's midpoint, in pixels. Tension removes it. */
  readonly sag: number;
  readonly color: string;
  readonly strokeWidth?: number;
  /** 0 → undrawn, 1 → fully drawn. */
  readonly progress: number;
  readonly opacity?: number;
};

/**
 * One rope of obligation: a quadratic curve from the figure's shoulder to an
 * aspiration. It sags when slack and pulls straight as tension grows; the
 * colour is mixed by the scene from beige toward terracotta.
 */
export const TensionRope: React.FC<Props> = ({
  fromX,
  fromY,
  toX,
  toY,
  sag,
  color,
  strokeWidth = 3,
  progress,
  opacity = 1,
}) => {
  const midX = (fromX + toX) / 2;
  const midY = (fromY + toY) / 2 + sag;
  const clamped = Math.min(1, Math.max(0, progress));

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
      <path
        d={`M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - clamped}
      />
    </svg>
  );
};
