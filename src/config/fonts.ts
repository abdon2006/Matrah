/**
 * Local IBM Plex Sans Arabic — the MATRAH Arabic typeface.
 * Files live in public/assets/fonts and are loaded with @remotion/fonts so
 * renders wait for the correct typeface before drawing the first frame.
 */

import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';
import { theme } from './theme';

const FONT_FILES = [
  { weight: '200', file: 'IBMPlexSansArabic-ExtraLight.ttf' },
  { weight: '300', file: 'IBMPlexSansArabic-Light.ttf' },
  { weight: '400', file: 'IBMPlexSansArabic-Regular.ttf' },
  { weight: '500', file: 'IBMPlexSansArabic-Medium.ttf' },
  { weight: '600', file: 'IBMPlexSansArabic-SemiBold.ttf' },
  { weight: '700', file: 'IBMPlexSansArabic-Bold.ttf' },
] as const;

await Promise.all(
  FONT_FILES.map(({ weight, file }) =>
    loadFont({
      family: theme.fonts.arabicFamily,
      url: staticFile(`assets/fonts/${file}`),
      weight,
      format: 'truetype',
      display: 'block',
    }),
  ),
);
