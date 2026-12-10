import { Composition } from 'remotion';
import './config/fonts';
import { MatrahReel } from './compositions/MatrahReel';
import { EntKamWahed } from './compositions/EntKamWahed';
import { Comparison } from './compositions/Comparison';
import { TOTAL_DURATION_FRAMES, VIDEO } from './config/scenes';
import {
  COMPARISON,
  TOTAL_DURATION_FRAMES as COMPARISON_DURATION,
} from './config/comparison';
import {
  ENT_KAM_WAHED,
  TOTAL_DURATION_FRAMES as ENT_KAM_WAHED_DURATION,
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
        width={ENT_KAM_WAHED.width}
        height={ENT_KAM_WAHED.height}
        fps={ENT_KAM_WAHED.fps}
        durationInFrames={ENT_KAM_WAHED_DURATION}
      />
      <Composition
        id="Comparison"
        component={Comparison}
        width={COMPARISON.width}
        height={COMPARISON.height}
        fps={COMPARISON.fps}
        durationInFrames={COMPARISON_DURATION}
      />
    </>
  );
};
