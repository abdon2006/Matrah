import { Img, staticFile } from 'remotion';
import { hasStaticAsset } from '../config/assets';
import type { SceneDefinition } from '../config/scenes';
import { AssetPlaceholder } from './AssetPlaceholder';

type Props = {
  readonly scene: SceneDefinition;
};

/**
 * The visual plate for a scene. If the approved still exists in public/ it is
 * used; otherwise a clearly labelled production slate is shown. There is no
 * silent substitution with stock imagery.
 */
export const CinematicPlate: React.FC<Props> = ({ scene }) => {
  if (!hasStaticAsset(scene.image)) {
    return <AssetPlaceholder scene={scene} />;
  }

  return (
    <Img
      src={staticFile(scene.image)}
      alt={scene.title}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }}
    />
  );
};
