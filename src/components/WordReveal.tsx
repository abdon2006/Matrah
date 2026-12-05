import type { CSSProperties } from 'react';
import { interpolate } from 'remotion';
import { theme } from '../config/theme';
import { clamp, easeSoft } from '../utils/animation';

export type RevealWord = {
  readonly text: string;
  /** Highlighted words use the accent colour. */
  readonly accent?: boolean;
  /**
   * Explicit line number. Line breaks are authored, never left to the
   * browser: the fallback font and the final Foda Naskh have different
   * metrics, and an orphaned word is not acceptable in either.
   */
  readonly line?: number;
};

type Props = {
  readonly words: readonly RevealWord[];
  /** Local frame inside the scene. */
  readonly frame: number;
  readonly startFrame: number;
  /** Frames between one word and the next. */
  readonly stagger?: number;
  readonly duration?: number;
  readonly size: number;
  readonly weight?: 200 | 300 | 400 | 500 | 600 | 700;
  readonly family?: string;
  readonly color?: string;
  readonly accentColor?: string;
  readonly lineHeight?: number;
  readonly align?: 'center' | 'start';
  readonly offsetY?: number;
  readonly style?: CSSProperties;
};

/**
 * Word-by-word Arabic reveal.
 *
 * Each word is one span, so Arabic shaping is never split. Words are animated
 * as blocks — never letter by letter. Lines are explicit so the type keeps its
 * intended breaks when the approved fonts replace the current fallback.
 */
export const WordReveal: React.FC<Props> = ({
  words,
  frame,
  startFrame,
  stagger = 8,
  duration = 18,
  size,
  weight = 600,
  family = theme.fonts.heading,
  color = theme.colors.darkGray,
  accentColor = theme.colors.terracotta,
  lineHeight = 1.35,
  align = 'center',
  offsetY = 18,
  style,
}) => {
  const indexed = words.map((word, index) => ({ ...word, index }));
  const lineCount = indexed.reduce(
    (max, word) => Math.max(max, (word.line ?? 0) + 1),
    1,
  );
  const lines = Array.from({ length: lineCount }, (_, lineIndex) =>
    indexed.filter((word) => (word.line ?? 0) === lineIndex),
  );

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-end',
        rowGap: Math.round(size * 0.12),
        fontFamily: family,
        fontSize: size,
        fontWeight: weight,
        lineHeight,
        width: '100%',
        ...style,
      }}
    >
      {lines.map((line, lineIndex) => (
        <div
          key={`line-${lineIndex}`}
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: align === 'center' ? 'center' : 'flex-start',
            columnGap: Math.round(size * 0.22),
            flexWrap: 'nowrap',
            width: '100%',
          }}
        >
          {line.map((word) => {
            const start = startFrame + word.index * stagger;
            const progress = interpolate(
              frame,
              [start, start + duration],
              [0, 1],
              { ...clamp, easing: easeSoft },
            );

            return (
              <span
                key={`${word.index}-${word.text}`}
                style={{
                  display: 'inline-block',
                  color: word.accent ? accentColor : color,
                  opacity: progress,
                  transform: `translateY(${(1 - progress) * offsetY}px)`,
                  whiteSpace: 'nowrap',
                }}
              >
                {word.text}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};
