import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { ArabicText } from '../../components/ArabicText';
import { OrganicBlob } from '../../components/OrganicBlob';
import { CONTENT, DISSONANCE, SHAPES } from '../../config/entKamWahed';
import { theme } from '../../config/theme';
import { clamp, easeSoft, sineDrift } from '../../utils/animation';

/**
 * Scene 04 — Cognitive Dissonance (510f · 17s)
 *
 * A cream capsule on terracotta. It trembles, names itself, then cracks down
 * the middle and comes apart. The two halves keep breathing at different
 * phases: they are no longer the same shape.
 */
export const Scene04: React.FC = () => {
  const frame = useCurrentFrame();
  const timing = DISSONANCE.timing;
  const { x, y, size, squashX } = DISSONANCE.capsule;

  const enter = interpolate(
    frame,
    [0, timing.enterDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const enterScale = interpolate(enter, [0, 0.8, 1], [0, 1.02, 1], clamp);

  const shakeLocal = frame - timing.shakeStart;
  const shakeEnvelope =
    shakeLocal >= 0 && shakeLocal <= timing.shakeDuration
      ? Math.min(1, shakeLocal / 4, (timing.shakeDuration - shakeLocal) / 4)
      : 0;
  const shake = Math.sin(frame * 1.8) * timing.shakeAmplitude * shakeEnvelope;

  const captionOpacity = interpolate(
    frame,
    [timing.captionStart, timing.captionStart + timing.captionDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const crackProgress = interpolate(
    frame,
    [timing.crackStart, timing.crackStart + timing.crackDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const splitProgress = interpolate(
    frame,
    [timing.splitStart, timing.splitStart + timing.splitDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const splitOffset = DISSONANCE.split.travel * splitProgress;

  const publicOpacity = interpolate(
    frame,
    [timing.publicNameStart, timing.publicNameStart + timing.nameDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );
  const privateOpacity = interpolate(
    frame,
    [timing.privateNameStart, timing.privateNameStart + timing.nameDuration],
    [0, 1],
    { ...clamp, easing: easeSoft },
  );

  const breathe = 1 + sineDrift(frame, 0.008, 120, 0.2);
  const rightBreathe =
    1 + sineDrift(frame, 0.012 * splitProgress, 130, 0);
  const leftBreathe =
    1 + sineDrift(frame, 0.012 * splitProgress, 130, 1.6);

  const splitActive = frame >= timing.splitStart;

  const crackFade = 1 - interpolate(
    frame,
    [timing.splitStart, timing.splitStart + 50],
    [0, 1],
    clamp,
  );

  const halfBase: React.CSSProperties = {
    position: 'absolute',
    left: 0,
    top: 0,
    width: size,
    height: size,
    transformOrigin: 'center',
  };

  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.terracotta }}>
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: size,
          height: size,
          transform: `translate(-50%, -50%) translateX(${shake}px) scale(${enterScale})`,
        }}
      >
        {splitActive ? (
          <>
            {/* Left half — clipped, then pushed left after the crack. */}
            <div
              style={{
                ...halfBase,
                transform: `translateX(${-splitOffset}px) scale(${breathe * leftBreathe})`,
                clipPath: 'inset(0 50% 0 0)',
              }}
            >
              <div style={{ transform: `scaleX(${squashX})`, transformOrigin: 'center' }}>
                <OrganicBlob
                  path={SHAPES.capsule}
                  size={size}
                  color={theme.colors.antiqueCream}
                />
              </div>
            </div>

            {/* Right half — clipped from the same capsule. */}
            <div
              style={{
                ...halfBase,
                transform: `translateX(${splitOffset}px) scale(${breathe * rightBreathe})`,
                clipPath: 'inset(0 0 0 50%)',
              }}
            >
              <div style={{ transform: `scaleX(${squashX})`, transformOrigin: 'center' }}>
                <OrganicBlob
                  path={SHAPES.capsule}
                  size={size}
                  color={theme.colors.antiqueCream}
                />
              </div>
            </div>
          </>
        ) : (
          <div
            style={{
              ...halfBase,
              transform: `scale(${breathe})`,
            }}
          >
            <div style={{ transform: `scaleX(${squashX})`, transformOrigin: 'center' }}>
              <OrganicBlob
                path={SHAPES.capsule}
                size={size}
                color={theme.colors.antiqueCream}
              />
            </div>
          </div>
        )}

        <div
          style={{
            position: 'absolute',
            left: size / 2 - DISSONANCE.crack.width / 2,
            top: (size - size * crackProgress) / 2,
            width: DISSONANCE.crack.width,
            height: size * crackProgress,
            backgroundColor: DISSONANCE.crack.color,
            opacity: crackFade,
          }}
        />
      </div>

      <div style={{ position: 'absolute', top: DISSONANCE.caption.top, left: 0, right: 0 }}>
        <ArabicText
          text={CONTENT.dissonance.caption}
          size={DISSONANCE.caption.size}
          weight={DISSONANCE.caption.weight}
          family={theme.fonts.heading}
          color={theme.colors.antiqueCream}
          opacity={captionOpacity}
          lineHeight={1.2}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: DISSONANCE.names.y,
          left: DISSONANCE.names.publicX - 220,
          width: 440,
          opacity: publicOpacity,
        }}
      >
        <ArabicText
          text={CONTENT.dissonance.publicSide}
          size={DISSONANCE.names.size}
          weight={400}
          family={theme.fonts.body}
          color={theme.colors.antiqueCream}
          lineHeight={1.2}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: DISSONANCE.names.y,
          left: DISSONANCE.names.privateX - 220,
          width: 440,
          opacity: privateOpacity,
        }}
      >
        <ArabicText
          text={CONTENT.dissonance.privateSide}
          size={DISSONANCE.names.size}
          weight={400}
          family={theme.fonts.body}
          color={theme.colors.antiqueCream}
          lineHeight={1.2}
        />
      </div>
    </AbsoluteFill>
  );
};
