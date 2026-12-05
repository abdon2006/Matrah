import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import type { SceneDefinition } from '../config/scenes';
import { theme } from '../config/theme';

type Props = {
  readonly scene: SceneDefinition;
  readonly children: ReactNode;
};

/**
 * Structural wrapper used by the preserved cinematic scenes.
 * Timing lives in src/config/scenes.ts; this component supplies the cinematic
 * frame and clipping. New editorial scenes should set their own background
 * (Antique Cream by default) or use a new wrapper.
 */
export const SceneWrapper: React.FC<Props> = ({ scene, children }) => {
  const style: CSSProperties = {
    backgroundColor: theme.colors.warmCharcoal,
    overflow: 'hidden',
  };

  return (
    <AbsoluteFill data-scene={scene.id} style={style}>
      {children}
    </AbsoluteFill>
  );
};
