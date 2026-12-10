type Props = {
  readonly kind: 'dumbbell' | 'code' | 'language' | 'plane';
  readonly size: number;
  readonly color: string;
  readonly strokeWidth: number;
  /** Halo intensity behind the core stroke, 0 → none. */
  readonly glowOpacity?: number;
  /** 0 → undrawn, 1 → fully drawn. */
  readonly progress?: number;
};

const GLYPHS: Record<Props['kind'], readonly string[]> = {
  dumbbell: [
    'M12.5 40h3a2.5 2.5 0 0 1 2.5 2.5v15a2.5 2.5 0 0 1-2.5 2.5h-3a2.5 2.5 0 0 1-2.5-2.5v-15a2.5 2.5 0 0 1 2.5-2.5Z',
    'M25 32h3a3 3 0 0 1 3 3v30a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3V35a3 3 0 0 1 3-3Z',
    'M31 50H69',
    'M72 32h3a3 3 0 0 1 3 3v30a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3V35a3 3 0 0 1 3-3Z',
    'M84.5 40h3a2.5 2.5 0 0 1 2.5 2.5v15a2.5 2.5 0 0 1-2.5 2.5h-3a2.5 2.5 0 0 1-2.5-2.5v-15a2.5 2.5 0 0 1 2.5-2.5Z',
  ],
  code: ['M38 30L18 50l20 20', 'M62 30l20 20-20 20', 'M56 24L44 76'],
  language: ['M24 74L50 26l26 48', 'M36 58h28'],
  plane: ['M12 52L88 18 66 84 50 62Z', 'M50 62L88 18'],
};

/**
 * One aspiration as a thin-line glyph on a shared 100×100 grid. Drawn with a
 * soft halo layer behind the core stroke and a draw-on reveal, so it belongs
 * to the same luminous line family as the stick figure.
 */
export const IconGlyph: React.FC<Props> = ({
  kind,
  size,
  color,
  strokeWidth,
  glowOpacity = 0.16,
  progress = 1,
}) => {
  const clamped = Math.min(1, Math.max(0, progress));
  const paths = GLYPHS[kind];

  const layer = (width: number, opacity: number) => (
    <g
      key={width}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={opacity}
    >
      {paths.map((d) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - clamped}
        />
      ))}
    </g>
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', overflow: 'visible' }}
    >
      {glowOpacity > 0 ? layer(strokeWidth * 2.7, glowOpacity) : null}
      {layer(strokeWidth, 1)}
    </svg>
  );
};
