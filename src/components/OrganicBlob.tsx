import type { CSSProperties } from 'react';
import { theme } from '../config/theme';

type Props = {
  readonly path: string;
  /** Width and height of the 200×200 viewBox, in screen pixels. */
  readonly size: number;
  readonly color?: string;
  readonly opacity?: number;
  /** Set to false for an outline-only shape. */
  readonly filled?: boolean;
  readonly stroke?: string;
  readonly strokeWidth?: number;
  readonly style?: CSSProperties;
};

/**
 * Flat, organic shape used by «إنت كام واحد؟».
 *
 * It is deliberately featureless: no face, no eyes, no character details. The
 * stroke stays 2px on screen regardless of the rendered size, so outlines keep
 * the same weight at every scale. Motion is applied by the scene, not by the
 * SVG itself.
 */
export const OrganicBlob: React.FC<Props> = ({
  path,
  size,
  color = theme.colors.terracotta,
  opacity = 1,
  filled = true,
  stroke,
  strokeWidth = 2,
  style,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', overflow: 'visible', ...style }}
    >
      <path
        d={path}
        fill={filled ? color : 'none'}
        stroke={stroke}
        strokeWidth={stroke ? strokeWidth : undefined}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        opacity={opacity}
      />
    </svg>
  );
};
