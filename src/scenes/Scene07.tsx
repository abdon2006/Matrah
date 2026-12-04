import type { SceneDefinition } from '../config/scenes';
import { CameraMovement } from '../components/CameraMovement';
import { CinematicPlate } from '../components/CinematicPlate';
import { LightingGrade } from '../components/LightingGrade';
import { SceneWrapper } from '../components/SceneWrapper';

type Props = {
  readonly scene: SceneDefinition;
};

/** 00:35–00:41 — Moving again. Over-the-shoulder, warm but realistic. */
export const Scene07: React.FC<Props> = ({ scene }) => {
  return (
    <SceneWrapper scene={scene}>
      <CameraMovement scene={scene}>
        <CinematicPlate scene={scene} />
      </CameraMovement>
      <LightingGrade scene={scene} />
    </SceneWrapper>
  );
};
