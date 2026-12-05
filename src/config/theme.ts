/**
 * MATRAH — Design tokens.
 * Central source for colour, typography and safe-area values.
 * Never hard-code brand colours inside scenes.
 */

const brandColors = {
  terracotta: '#B6613E',
  antiqueCream: '#F9F6F0',
  darkGray: '#3B3937',
  beige: '#E8DCCE',
} as const;

export const theme = {
  colors: {
    ...brandColors,
    // Legacy token names kept for the preserved cinematic components. They
    // resolve to the current palette; new work should use darkGray / beige.
    warmCharcoal: brandColors.darkGray,
    softEarth: brandColors.beige,
    // Translucent terracotta for preserved baseline slates.
    terracottaMuted: 'rgba(182, 97, 62, 0.65)',

    // Cinematic-baseline supporting neutrals. Not part of the brand palette;
    // do not use them in new editorial scenes.
    ink: '#242220',
    mutedInk: '#6F6A62',
    coldShadow: '#1B2B33',
    coldSteel: '#51636B',
    paper: '#F1E7D8',
    hairline: 'rgba(249, 246, 240, 0.14)',
    creamMuted: 'rgba(249, 246, 240, 0.66)',
    creamFaint: 'rgba(249, 246, 240, 0.10)',
  },
  fonts: {
    // Temporary baseline. Approved: Foda Naskh (headings) + FS Albert Arabic
    // (body). Those files have not been delivered, so both roles resolve to
    // the same local fallback. Swapping the two stacks below is the only edit
    // needed once the fonts arrive (DEC-004 / DEC-010). See
    // docs/ASSET_MANIFEST.md before changing this.
    arabicFamily: 'IBM Plex Sans Arabic',
    arabic:
      '"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif',
    /** Headings, statements, highlighted words. Approved face: Foda Naskh. */
    heading:
      '"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif',
    /** Body, captions, labels. Approved face: FS Albert Arabic. */
    body: '"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif',
    ui: '"Inter", "Segoe UI", Helvetica, Arial, sans-serif',
    mono: '"SFMono-Regular", "Roboto Mono", "Courier New", monospace',
  },
  safeArea: {
    top: 100,
    bottom: 120,
    side: 80,
  },
  video: {
    width: 1080,
    height: 1920,
  },
} as const;

export type AppTheme = typeof theme;
