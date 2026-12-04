import { Composition } from 'remotion';
import './config/fonts';
import { MatrahReel } from './compositions/MatrahReel';
import { TOTAL_DURATION_FRAMES, VIDEO } from './config/scenes';

/**
 * MATRAH Studio entry point.
 * The composition ID is fixed for preview and future render scripts.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MatrahReel"
      component={MatrahReel}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={TOTAL_DURATION_FRAMES}
    />
  );
};
