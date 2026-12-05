import { Composition } from 'remotion';
import './config/fonts';
import { MatrahReel } from './compositions/MatrahReel';
import { EntKamWahed } from './compositions/EntKamWahed';
import { TOTAL_DURATION_FRAMES, VIDEO } from './config/scenes';
import {
  ENT_KAM_WAHED_SCENES,
  ENT_KAM_WAHED_VIDEO,
} from './config/entKamWahed';

/**
 * MATRAH Studio entry point.
 * The composition ID is fixed for preview and future render scripts.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MatrahReel"
        component={MatrahReel}
        width={VIDEO.width}
        height={VIDEO.height}
        fps={VIDEO.fps}
        durationInFrames={TOTAL_DURATION_FRAMES}
      />
      <Composition
        id="EntKamWahed"
        component={EntKamWahed}
        width={ENT_KAM_WAHED_VIDEO.width}
        height={ENT_KAM_WAHED_VIDEO.height}
        fps={ENT_KAM_WAHED_VIDEO.fps}
        durationInFrames={ENT_KAM_WAHED_SCENES.totalDurationInFrames}
      />
    </>
  );
};
