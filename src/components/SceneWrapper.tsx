import type { CSSProperties, ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import type { SceneDefinition } from '../config/scenes';
import { theme } from '../config/theme';

type Props = {
  readonly scene: SceneDefinition;
  readonly children: ReactNode;
};

/**
 * Structural wrapper shared by every scene.
 * Timing lives in src/config/scenes.ts; this component only supplies the
 * cinematic frame, clipping and a data attribute for review tooling.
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
