import type { CSSProperties } from 'react';
import { theme } from '../config/theme';

type Props = {
  readonly path: string;
  readonly size: number;
  readonly color?: string;
  readonly opacity?: number;
  readonly style?: CSSProperties;
};

/**
 * Flat, organic shape used by the «إنت كام واحد؟» prototype.
 * It is deliberately featureless: no face, no eyes, no character details.
 * Motion is applied by the scene wrapper, not by the SVG itself.
 */
export const OrganicBlob: React.FC<Props> = ({
  path,
  size,
  color = theme.colors.terracotta,
  opacity = 1,
  style,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', ...style }}
    >
      <path d={path} fill={color} opacity={opacity} />
    </svg>
  );
};
