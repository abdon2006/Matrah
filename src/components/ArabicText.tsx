import type { CSSProperties } from 'react';
import { theme } from '../config/theme';

type Props = {
  readonly text: string;
  readonly size: number;
  readonly weight?: 200 | 300 | 400 | 500 | 600 | 700;
  /** Typography role. Headings use `heading`, everything else `body`. */
  readonly family?: string;
  readonly color?: string;
  readonly align?: CSSProperties['textAlign'];
  readonly lineHeight?: number;
  readonly opacity?: number;
  readonly style?: CSSProperties;
};

/**
 * Arabic typography primitive.
 *
 * Enforces RTL, the correct language tag and the MATRAH font stack. Arabic is
 * never letter-spaced or uppercased. Animate words or blocks, never letters.
 */
export const ArabicText: React.FC<Props> = ({
  text,
  size,
  weight = 400,
  family = theme.fonts.body,
  color = theme.colors.warmCharcoal,
  align = 'center',
  lineHeight = 1.45,
  opacity = 1,
  style,
}) => {
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        fontFamily: family,
        fontSize: size,
        fontWeight: weight,
        color,
        textAlign: align,
        lineHeight,
        opacity,
        direction: 'rtl',
        unicodeBidi: 'isolate',
        whiteSpace: 'pre-line',
        WebkitFontSmoothing: 'antialiased',
        textRendering: 'optimizeLegibility',
        ...style,
      }}
    >
      {text}
    </div>
  );
};
