import type { SceneDefinition } from '../config/scenes';
import { CameraMovement } from '../components/CameraMovement';
import { CinematicPlate } from '../components/CinematicPlate';
import { LightingGrade } from '../components/LightingGrade';
import { SceneWrapper } from '../components/SceneWrapper';

type Props = {
  readonly scene: SceneDefinition;
};

/** 00:23–00:29 — The weight. Hands, laptop closing, a natural breath. */
export const Scene05: React.FC<Props> = ({ scene }) => {
  return (
    <SceneWrapper scene={scene}>
      <CameraMovement scene={scene}>
        <CinematicPlate scene={scene} />
      </CameraMovement>
      <LightingGrade scene={scene} />
    </SceneWrapper>
  );
};
