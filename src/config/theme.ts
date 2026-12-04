/**
 * MATRAH — Design tokens.
 * Central source for colour, typography and safe-area values.
 * Never hard-code brand colours inside scenes.
 */

export const theme = {
  colors: {
    terracotta: '#B85C38',
    antiqueCream: '#F9F6F0',
    warmCharcoal: '#2C2A29',
    softEarth: '#D4A373',

    // Supporting neutrals used for production UI and cinematic grading.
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
    // (body). See docs/ASSET_MANIFEST.md before changing this.
    arabicFamily: 'IBM Plex Sans Arabic',
    arabic:
      '"IBM Plex Sans Arabic", "Noto Sans Arabic", "Segoe UI", Tahoma, sans-serif',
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
