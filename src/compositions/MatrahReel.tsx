import type { FC } from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SCENES, type SceneDefinition, type SceneId } from '../config/scenes';
import { theme } from '../config/theme';
import { SoundLayer } from '../components/SoundLayer';
import { Scene01 } from '../scenes/Scene01';
import { Scene02 } from '../scenes/Scene02';
import { Scene03 } from '../scenes/Scene03';
import { Scene04 } from '../scenes/Scene04';
import { Scene05 } from '../scenes/Scene05';
import { Scene06 } from '../scenes/Scene06';
import { Scene07 } from '../scenes/Scene07';
import { Scene08 } from '../scenes/Scene08';

type SceneComponent = FC<{ readonly scene: SceneDefinition }>;

const SCENE_COMPONENTS: Record<SceneId, SceneComponent> = {
  'scene-01': Scene01,
  'scene-02': Scene02,
  'scene-03': Scene03,
  'scene-04': Scene04,
  'scene-05': Scene05,
  'scene-06': Scene06,
  'scene-07': Scene07,
  'scene-08': Scene08,
};

/**
 * MATRAH — ليه مبنتحركش؟
 * 1080×1920 · 30fps · 1350 frames · 45 seconds
 *
 * Simple, hard cuts between scenes, exactly as approved. No transition
 * effects. Scene timing is read exclusively from src/config/scenes.ts.
 */
export const MatrahReel: FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.warmCharcoal }}>
      {SCENES.map((scene) => {
        const SceneComponent = SCENE_COMPONENTS[scene.id];

        return (
          <Sequence
            key={scene.id}
            name={`${String(scene.shotNumber).padStart(2, '0')} · ${scene.title}`}
            from={scene.startFrame}
            durationInFrames={scene.durationInFrames}
            premountFor={30}
          >
            <SceneComponent scene={scene} />
          </Sequence>
        );
      })}

      <SoundLayer />
    </AbsoluteFill>
  );
};
