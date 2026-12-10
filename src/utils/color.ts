/**
 * Deterministic colour helpers.
 *
 * Scenes need to move between palette stops (the energy meter) without
 * hard-coding intermediate hex values. Interpolation happens in sRGB, which is
 * enough for flat editorial colour and keeps the values readable in config.
 */

const HEX_PATTERN = /^#([0-9a-f]{6})$/i;

const parseHex = (hex: string): readonly [number, number, number] => {
  const match = HEX_PATTERN.exec(hex);

  if (match === null) {
    throw new Error(`Expected a 6-digit hex colour, received "${hex}"`);
  }

  const value = Number.parseInt(match[1], 16);

  return [(value >> 16) & 0xff, (value >> 8) & 0xff, value & 0xff];
};

const toHex = (channels: readonly [number, number, number]): string => {
  return `#${channels
    .map((channel) => Math.round(channel).toString(16).padStart(2, '0'))
    .join('')}`;
};

export const mixHex = (from: string, to: string, progress: number): string => {
  const t = Math.min(1, Math.max(0, progress));
  const a = parseHex(from);
  const b = parseHex(to);

  return toHex([
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ]);
};
