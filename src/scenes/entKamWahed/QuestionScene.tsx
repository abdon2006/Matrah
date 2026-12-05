import { AbsoluteFill, interpolate } from 'remotion';
import { ArabicText } from '../../components/ArabicText';
import { OrganicBlob } from '../../components/OrganicBlob';
import {
  BLOB_VISUAL,
  ENT_KAM_WAHED_CONTENT,
  QUESTION_TEXT,
} from '../../config/entKamWahed';
import { theme } from '../../config/theme';
import { clamp, easeInOut, easeOut, sineDrift } from '../../utils/animation';

type Props = {
  /** Local frame inside the question scene. */
  readonly frame: number;
};

/**
 * Scene 01 — «إنت كام واحد؟»
 *
 * One calm, featureless shape and one question. The blob floats slowly and
 * breathes; the text arrives as a single block. Both settle, then the text
 * leaves the field so the burst can take over the same shape.
 */
export const QuestionScene: React.FC<Props> = ({ frame }) => {
  const floatX = sineDrift(
    frame,
    BLOB_VISUAL.float.amplitudeX,
    BLOB_VISUAL.float.periodX,
    BLOB_VISUAL.float.phaseX,
  );
  const floatY = sineDrift(
    frame,
    BLOB_VISUAL.float.amplitudeY,
    BLOB_VISUAL.float.periodY,
    BLOB_VISUAL.float.phaseY,
  );
  const breathe =
    1 +
    sineDrift(
      frame,
      BLOB_VISUAL.breathe.amount,
      BLOB_VISUAL.breathe.period,
      BLOB_VISUAL.breathe.phase,
    );

  const enter = interpolate(
    frame,
    [0, BLOB_VISUAL.entrance.durationInFrames],
    [0, 1],
    { ...clamp, easing: easeOut },
  );
  const blobScale =
    (BLOB_VISUAL.entrance.fromScale +
      (1 - BLOB_VISUAL.entrance.fromScale) * enter) *
    breathe;
  const blobOffsetY =
    (1 - enter) * BLOB_VISUAL.entrance.fromOffsetY + floatY;

  const textIn = interpolate(
    frame,
    [QUESTION_TEXT.enterAt, QUESTION_TEXT.enterAt + QUESTION_TEXT.enterDuration],
    [0, 1],
    { ...clamp, easing: easeOut },
  );
  const textOut = interpolate(
    frame,
    [QUESTION_TEXT.exitAt, QUESTION_TEXT.exitAt + QUESTION_TEXT.exitDuration],
    [0, 1],
    { ...clamp, easing: easeInOut },
  );
  const textOpacity = textIn * (1 - textOut);
  const textOffsetY =
    (1 - textIn) * QUESTION_TEXT.enterOffsetY +
    textOut * QUESTION_TEXT.exitOffsetY;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: BLOB_VISUAL.centerX,
          top: BLOB_VISUAL.centerY,
          transform: `translate(-50%, -50%) translate(${floatX}px, ${blobOffsetY}px) scale(${blobScale})`,
        }}
      >
        <OrganicBlob
          path={BLOB_VISUAL.path}
          size={BLOB_VISUAL.size}
          color={theme.colors.terracotta}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: QUESTION_TEXT.top,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <ArabicText
          text={ENT_KAM_WAHED_CONTENT.question}
          size={QUESTION_TEXT.size}
          weight={QUESTION_TEXT.weight}
          lineHeight={QUESTION_TEXT.lineHeight}
          color={theme.colors.darkGray}
          opacity={textOpacity}
          style={{
            width: '100%',
            maxWidth: QUESTION_TEXT.maxWidth,
            transform: `translateY(${textOffsetY}px)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
