import type { FC } from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SCENES, type FilmSceneId } from '../config/entKamWahed';
import { theme } from '../config/theme';
import { Scene01 } from '../scenes/entKamWahed/Scene01';
import { Scene02 } from '../scenes/entKamWahed/Scene02';
import { Scene03 } from '../scenes/entKamWahed/Scene03';
import { Scene04 } from '../scenes/entKamWahed/Scene04';
import { Scene05 } from '../scenes/entKamWahed/Scene05';
import { Scene06 } from '../scenes/entKamWahed/Scene06';
import { Scene07 } from '../scenes/entKamWahed/Scene07';
import { SceneOutro } from '../scenes/entKamWahed/SceneOutro';

const SCENE_COMPONENTS: Record<FilmSceneId, FC> = {
  'scene-01': Scene01,
  'scene-02': Scene02,
  'scene-03': Scene03,
  'scene-04': Scene04,
  'scene-05': Scene05,
  'scene-06': Scene06,
  'scene-07': Scene07,
  'scene-outro': SceneOutro,
};

/**
 * «إنت كام واحد؟»
 * 1080×1920 · 30fps · 3255 frames · 108.5 seconds
 *
 * Editorial motion graphics: seven scenes and an outro, joined by hard cuts.
 * Scene text and timing are read exclusively from src/config/entKamWahed.ts.
 *
 * The preserved cinematic composition (MatrahReel) is intentionally untouched.
 */
export const EntKamWahed: FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.antiqueCream }}>
      {SCENES.map((scene) => {
        const SceneComponent = SCENE_COMPONENTS[scene.id];

        return (
          <Sequence
            key={scene.id}
            name={scene.title}
            from={scene.startFrame}
            durationInFrames={scene.durationInFrames}
            premountFor={30}
          >
            <SceneComponent />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
