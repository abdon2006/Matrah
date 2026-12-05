import { AbsoluteFill, interpolate } from 'remotion';
import { OrganicBlob } from '../../components/OrganicBlob';
import { BLOB_VISUAL, BURST_VISUAL } from '../../config/entKamWahed';
import { theme } from '../../config/theme';
import { clamp, easeInOut, easeOut, sineDrift } from '../../utils/animation';

type Props = {
  /** Local frame inside the burst scene. */
  readonly frame: number;
  /** Composition frame, used to keep the blob float continuous across the cut. */
  readonly globalFrame: number;
};

/**
 * Scene 02 — Burst.
 *
 * The original shape compresses slightly, then several identical copies leave
 * it from behind and settle on an irregular ring. No new shape, no new colour.
 * The original stays in place so the transition reads as continuity.
 */
export const BurstScene: React.FC<Props> = ({ frame, globalFrame }) => {
  const floatX = sineDrift(
    globalFrame,
    BLOB_VISUAL.float.amplitudeX,
    BLOB_VISUAL.float.periodX,
    BLOB_VISUAL.float.phaseX,
  );
  const floatY = sineDrift(
    globalFrame,
    BLOB_VISUAL.float.amplitudeY,
    BLOB_VISUAL.float.periodY,
    BLOB_VISUAL.float.phaseY,
  );
  const breathe =
    1 +
    sineDrift(
      globalFrame,
      BLOB_VISUAL.breathe.amount,
      BLOB_VISUAL.breathe.period,
      BLOB_VISUAL.breathe.phase,
    );

  const pulse = interpolate(
    frame,
    [0, BURST_VISUAL.pulse.peakAt, BURST_VISUAL.pulse.duration],
    [1, 1 - BURST_VISUAL.pulse.amount, 1],
    { ...clamp, easing: easeInOut },
  );

  return (
    <AbsoluteFill>
      {BURST_VISUAL.copies.map((copy, index) => {
        const start = BURST_VISUAL.startAt + copy.delay;
        const travel = interpolate(
          frame,
          [start, start + BURST_VISUAL.travelDuration],
          [0, 1],
          { ...clamp, easing: easeOut },
        );
        const grow = interpolate(
          travel,
          [0, 0.78, 1],
          [BURST_VISUAL.startScale, 1 + BURST_VISUAL.overshoot, 1],
          clamp,
        );
        const scale = copy.scale * grow;
        const opacity = interpolate(travel, [0, 0.3], [0, 0.92], clamp);

        // The gentle drift is multiplied by travel so the copy is not displaced
        // before it has actually left the original shape.
        const driftX =
          sineDrift(frame, 5, 200, index * 1.7) * travel;
        const driftY =
          sineDrift(frame, 7, 170, index * 2.3) * travel;
        const offsetX = copy.x * travel + driftX;
        const offsetY = copy.y * travel + driftY;
        const rotation = copy.rotation * travel;

        return (
          <div
            key={`${copy.x}-${copy.y}`}
            style={{
              position: 'absolute',
              left: BLOB_VISUAL.centerX,
              top: BLOB_VISUAL.centerY,
              transform: `translate(-50%, -50%) translate(${offsetX}px, ${offsetY}px) scale(${scale}) rotate(${rotation}deg)`,
            }}
          >
            <OrganicBlob
              path={BLOB_VISUAL.path}
              size={BLOB_VISUAL.size}
              color={theme.colors.terracotta}
              opacity={opacity}
            />
          </div>
        );
      })}

      <div
        style={{
          position: 'absolute',
          left: BLOB_VISUAL.centerX,
          top: BLOB_VISUAL.centerY,
          transform: `translate(-50%, -50%) translate(${floatX}px, ${floatY}px) scale(${breathe * pulse})`,
        }}
      >
        <OrganicBlob
          path={BLOB_VISUAL.path}
          size={BLOB_VISUAL.size}
          color={theme.colors.terracotta}
        />
      </div>
    </AbsoluteFill>
  );
};
