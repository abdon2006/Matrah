import type { FC } from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SCENES, type FilmSceneId } from '../config/comparison';
import { Scene01Hook } from '../scenes/comparison/Scene01Hook';
import { Scene02Fatigue } from '../scenes/comparison/Scene02Fatigue';
import { Scene03Analysis } from '../scenes/comparison/Scene03Analysis';
import { Scene04Resolution } from '../scenes/comparison/Scene04Resolution';

const SCENE_COMPONENTS: Record<FilmSceneId, FC> = {
  'scene-01': Scene01Hook,
  'scene-02': Scene02Fatigue,
  'scene-03': Scene03Analysis,
  'scene-04': Scene04Resolution,
};

/**
 * «المقارنة»
 * 1080×1920 · 30fps · 1320 frames · 44 seconds
 *
 * Four scenes joined by hard cuts. The cut into scene three is deliberate: the
 * freeze has to land as a break, and a crossfade would soften it.
 *
 * Scene text and timing are read exclusively from src/config/comparison.ts.
 * The preserved cinematic composition (MatrahReel) and «إنت كام واحد؟» are
 * intentionally untouched.
 */
export const Comparison: FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#3B3937' }}>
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
