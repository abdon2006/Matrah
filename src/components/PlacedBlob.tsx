import type { CSSProperties } from 'react';
import { OrganicBlob } from './OrganicBlob';

type Props = {
  readonly path: string;
  readonly size: number;
  /** Centre position in composition pixels. */
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly scaleX?: number;
  readonly scaleY?: number;
  readonly rotation?: number;
  readonly offsetX?: number;
  readonly offsetY?: number;
  readonly opacity?: number;
  readonly color?: string;
  readonly filled?: boolean;
  readonly stroke?: string;
  readonly strokeWidth?: number;
  readonly style?: CSSProperties;
};

/**
 * Places a blob by its centre. Every position in the film is expressed as the
 * shape's centre, which keeps the config readable and the motion predictable.
 */
export const PlacedBlob: React.FC<Props> = ({
  path,
  size,
  x,
  y,
  scale = 1,
  scaleX = 1,
  scaleY = 1,
  rotation = 0,
  offsetX = 0,
  offsetY = 0,
  opacity = 1,
  color,
  filled = true,
  stroke,
  strokeWidth,
  style,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%, -50%) translate(${offsetX}px, ${offsetY}px) scale(${scale * scaleX}, ${scale * scaleY}) rotate(${rotation}deg)`,
        ...style,
      }}
    >
      <OrganicBlob
        path={path}
        size={size}
        color={color}
        opacity={opacity}
        filled={filled}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    </div>
  );
};
