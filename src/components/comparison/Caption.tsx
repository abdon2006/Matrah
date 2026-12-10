import type { CaptionLine } from '../../config/comparison';
import { ArabicText } from '../ArabicText';
import { theme } from '../../config/theme';

type Props = {
  readonly lines: readonly CaptionLine[];
  readonly top: number;
  readonly size: number;
  readonly lineHeight: number;
  readonly gap: number;
  readonly maxWidth: number;
  readonly color: string;
  /** Terracotta stroke drawn under the accent line. */
  readonly underlineColor: string;
  readonly underlineWidth: number;
  /** 0 → stroke undrawn, 1 → fully drawn. */
  readonly underlineProgress?: number;
  readonly opacity?: number;
};

/**
 * On-screen headline: one short approved phrase in the upper third. The
 * accent line stays cream (readable on Dark Gray) and is emphasised by a
 * terracotta underline that draws itself in. Text animates as a block only —
 * Arabic is never split into letters.
 */
export const Caption: React.FC<Props> = ({
  lines,
  top,
  size,
  lineHeight,
  gap,
  maxWidth,
  color,
  underlineColor,
  underlineWidth,
  underlineProgress = 1,
  opacity = 1,
}) => {
  const progress = Math.min(1, Math.max(0, underlineProgress));

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: '50%',
        width: maxWidth,
        marginLeft: -maxWidth / 2,
        opacity,
      }}
    >
      {lines.map((line, index) => (
        <div key={line.text}>
          <ArabicText
            text={line.text}
            size={size}
            weight={line.accent === true ? 600 : 500}
            family={theme.fonts.heading}
            color={color}
            lineHeight={lineHeight}
            style={{ marginTop: index === 0 ? 0 : gap }}
          />
          {line.accent === true ? (
            <div
              aria-hidden="true"
              style={{
                width: underlineWidth,
                height: 5,
                borderRadius: 3,
                backgroundColor: underlineColor,
                margin: '14px auto 0',
                transform: `scaleX(${progress})`,
                transformOrigin: 'center',
              }}
            />
          ) : null}
        </div>
      ))}
    </div>
  );
};
