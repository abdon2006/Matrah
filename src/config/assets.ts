/**
 * Asset availability helper.
 *
 * MATRAH images and recordings are delivered by the creator after this
 * scaffold. getStaticFiles() lets the composition swap a labelled placeholder
 * for the real asset as soon as the correctly named file exists in public/.
 * No fake paths are ever passed to <Img> or <Audio>.
 */

import { getStaticFiles } from 'remotion';

let availableFiles: Set<string> | null = null;

const readAvailableFiles = (): Set<string> => {
  if (availableFiles === null) {
    availableFiles = new Set(
      getStaticFiles().map((file) => file.name.replace(/^\/+/, '')),
    );
  }

  return availableFiles;
};

export const hasStaticAsset = (relativePath: string): boolean => {
  return readAvailableFiles().has(relativePath.replace(/^\/+/, ''));
};

export const countAvailableAssets = (paths: readonly string[]): number => {
  return paths.filter(hasStaticAsset).length;
};
