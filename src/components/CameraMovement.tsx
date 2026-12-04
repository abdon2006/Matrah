import type { ReactNode } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import type { SceneDefinition } from '../config/scenes';
import { cameraAtFrame } from '../utils/animation';

type Props = {
  readonly scene: SceneDefinition;
  readonly children: ReactNode;
};

/**
 * Applies the scene's configured cinematic camera move to a 9:16 plate.
 *
 * The image is intentionally larger than the frame (scale >= 1) so pushes
 * and tiny drifts never expose an edge. All motion is frame-based and
 * deterministic. There are no CSS transitions or random values.
 */
export const CameraMovement: React.FC<Props> = ({ scene, children }) => {
  const frame = useCurrentFrame();
  const camera = cameraAtFrame(
    frame,
    scene.durationInFrames,
    scene.cameraMove,
  );

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          scale: camera.scale,
          translate: `${camera.x}px ${camera.y}px`,
          transformOrigin: camera.origin,
          willChange: 'transform',
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
