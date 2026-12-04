import type { SceneDefinition } from '../config/scenes';
import { CameraMovement } from '../components/CameraMovement';
import { CinematicPlate } from '../components/CinematicPlate';
import { LightingGrade } from '../components/LightingGrade';
import { SceneWrapper } from '../components/SceneWrapper';

type Props = {
  readonly scene: SceneDefinition;
};

/** 00:29–00:35 — One small step. Soft warm light on the notebook. */
export const Scene06: React.FC<Props> = ({ scene }) => {
  return (
    <SceneWrapper scene={scene}>
      <CameraMovement scene={scene}>
        <CinematicPlate scene={scene} />
      </CameraMovement>
      <LightingGrade scene={scene} />
    </SceneWrapper>
  );
};
