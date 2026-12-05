/**
 * Deterministic organic blob geometry for «إنت كام واحد؟».
 *
 * The shapes are generated once at module load from a fixed numeric seed, so
 * every render produces exactly the same path. Nothing here depends on
 * Math.random() or on time.
 *
 * Each shape is a closed Catmull-Rom curve converted to cubic Béziers: five or
 * six anchor points on a slightly irregular radius. That gives the soft,
 * hand-drawn silhouette we need without a bitmap asset.
 */

const TAU = Math.PI * 2;
const CENTRE = 100;
const BASE_RADIUS = 88;

type Anchor = {
  readonly x: number;
  readonly y: number;
};

/**
 * Deterministic pseudo-random value in [0, 1) derived from the seed and the
 * anchor index. It is a hash, not a random source: the same arguments always
 * return the same number.
 */
const noise = (seed: number, index: number): number => {
  const value = Math.sin(seed * 127.1 + index * 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const round = (value: number): number => Math.round(value * 100) / 100;

/**
 * Builds a closed organic path in a 200×200 viewBox.
 *
 * @param seed   Numeric identity of the shape.
 * @param points Number of anchor points (5–6 reads best).
 * @param wobble Radius variation as a fraction of the base radius.
 */
export const organicPath = (
  seed: number,
  points = 6,
  wobble = 0.12,
): string => {
  const anchors: Anchor[] = Array.from({ length: points }, (_, index) => {
    const angle = (index / points) * TAU - Math.PI / 2;
    const radius =
      BASE_RADIUS * (1 + (noise(seed, index) - 0.5) * 2 * wobble);

    return {
      x: CENTRE + Math.cos(angle) * radius,
      y: CENTRE + Math.sin(angle) * radius,
    };
  });

  const segments = anchors.map((current, index) => {
    const previous = anchors[(index - 1 + points) % points];
    const next = anchors[(index + 1) % points];
    const after = anchors[(index + 2) % points];

    // Catmull-Rom → cubic Bézier control points.
    const control1 = {
      x: current.x + (next.x - previous.x) / 6,
      y: current.y + (next.y - previous.y) / 6,
    };
    const control2 = {
      x: next.x - (after.x - current.x) / 6,
      y: next.y - (after.y - current.y) / 6,
    };

    return `C ${round(control1.x)} ${round(control1.y)} ${round(control2.x)} ${round(control2.y)} ${round(next.x)} ${round(next.y)}`;
  });

  return `M ${round(anchors[0].x)} ${round(anchors[0].y)} ${segments.join(' ')} Z`;
};
