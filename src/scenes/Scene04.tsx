import type { SceneDefinition } from '../config/scenes';
import { CameraMovement } from '../components/CameraMovement';
import { CinematicPlate } from '../components/CinematicPlate';
import { LightingGrade } from '../components/LightingGrade';
import { SceneWrapper } from '../components/SceneWrapper';

type Props = {
  readonly scene: SceneDefinition;
};

/**
 * 00:17–00:23 — The realization. Static side profile; the grade moves from
 * cold shadow toward neutral warmth inside LightingGrade.
 */
export const Scene04: React.FC<Props> = ({ scene }) => {
  return (
    <SceneWrapper scene={scene}>
      <CameraMovement scene={scene}>
        <CinematicPlate scene={scene} />
      </CameraMovement>
      <LightingGrade scene={scene} />
    </SceneWrapper>
  );
};
