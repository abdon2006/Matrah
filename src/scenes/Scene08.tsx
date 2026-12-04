import type { SceneDefinition } from '../config/scenes';
import { END_CARD_TIMING } from '../config/scenes';
import { theme } from '../config/theme';
import { CameraMovement } from '../components/CameraMovement';
import { CinematicPlate } from '../components/CinematicPlate';
import { EndCard } from '../components/EndCard';
import { FadeToColor } from '../components/FadeToColor';
import { LightingGrade } from '../components/LightingGrade';
import { SceneWrapper } from '../components/SceneWrapper';

type Props = {
  readonly scene: SceneDefinition;
};

/**
 * 00:41–00:45 — The ending. The camera settles, warm daylight holds, then
 * the frame fades into Antique Cream and the minimal brand card appears.
 */
export const Scene08: React.FC<Props> = ({ scene }) => {
  return (
    <SceneWrapper scene={scene}>
      <CameraMovement scene={scene}>
        <CinematicPlate scene={scene} />
      </CameraMovement>
      <LightingGrade scene={scene} />
      <FadeToColor
        color={theme.colors.antiqueCream}
        startFrame={END_CARD_TIMING.fadeStartFrame}
        durationInFrames={END_CARD_TIMING.fadeDurationInFrames}
      />
      <EndCard />
    </SceneWrapper>
  );
};
