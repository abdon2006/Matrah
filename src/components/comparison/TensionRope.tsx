type Props = {
  readonly fromX: number;
  readonly fromY: number;
  readonly toX: number;
  readonly toY: number;
  /** 0 → slack and heavy, 1 → taut. Tension calms the bow, not the flow. */
  readonly tension: number;
  /**
   * Frame the wave phase is read from. Scenes freeze this value during a held
   * beat so the filaments stay perfectly still when the film asks for it.
   */
  readonly time: number;
  /** Per-rope phase offset so the four lines never undulate in sync. */
  readonly seed: number;
  readonly color: string;
  readonly strokeWidth?: number;
  /** 0 → undrawn, 1 → fully drawn. */
  readonly progress: number;
  readonly opacity?: number;
};

/** Samples along the chord. Enough for a smooth line, cheap to compute. */
const SAMPLES = 28;

/**
 * One strand of obligation.
 *
 * Not a rope and not a cable: a thin filament that drifts in a loose wave
 * around the figure. The chord is bent by two layered offsets — a slow
 * downward bow that weight removes, and a gentle travelling wave that keeps
 * flowing even when the pressure is highest. The wave never reaches the
 * endpoints, so the strand still belongs to the figure and to its glyph
 * without reading as a mechanical connection.
 */
export const TensionRope: React.FC<Props> = ({
  fromX,
  fromY,
  toX,
  toY,
  tension,
  time,
  seed,
  color,
  strokeWidth = 3,
  progress,
  opacity = 1,
}) => {
  const clampedTension = Math.min(1, Math.max(0, tension));
  const clampedProgress = Math.min(1, Math.max(0, progress));

  const dx = toX - fromX;
  const dy = toY - fromY;
  const length = Math.hypot(dx, dy) || 1;

  // Unit normal of the chord, always oriented downward, so a positive offset
  // hangs under the line rather than above it.
  let normalX = -dy / length;
  let normalY = dx / length;
  if (normalY < 0) {
    normalX = -normalX;
    normalY = -normalY;
  }

  const slack = 1 - clampedTension;
  const bow = 6 + 34 * slack;
  const waveAmplitude = 6 + 10 * clampedTension;
  const waves = 1.4 + 0.5 * clampedTension;
  const phase = time * (0.02 + 0.008 * clampedTension) + seed * 1.7;

  let d = '';

  for (let i = 0; i <= SAMPLES; i += 1) {
    const t = i / SAMPLES;
    // Zero at both ends, so the strand stays attached while it flows.
    const envelope = Math.sin(Math.PI * t);
    const offset =
      bow * envelope +
      waveAmplitude * Math.sin(t * Math.PI * waves + phase) * envelope;
    const x = fromX + dx * t + normalX * offset;
    const y = fromY + dy * t + normalY * offset;

    d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)} `;
  }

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
        d={d.trim()}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - clampedProgress}
      />
    </svg>
  );
};
