import { Audio } from '@remotion/media';
import type { FC } from 'react';
import { Sequence, staticFile } from 'remotion';
import { hasStaticAsset } from '../config/assets';
import {
  ambientConfig,
  sfxConfig,
  voiceoverConfig,
  type AudioCue,
} from '../config/audio';

/**
 * One camera-facing audio cue. Missing recordings are skipped rather than
 * pointed at a fake file, keeping every preview and render valid.
 */
const Cue: FC<{ cue: AudioCue }> = ({ cue }) => {
  if (!cue.enabled || !hasStaticAsset(cue.src)) {
    return null;
  }

  return (
    <Sequence
      from={cue.startFrame}
      durationInFrames={cue.durationInFrames}
      layout="none"
      name={cue.id}
    >
      <Audio
        src={staticFile(cue.src)}
        volume={cue.volume}
        loop={cue.loop ?? false}
        {...(cue.trimBeforeFrames === undefined
          ? {}
          : { trimBefore: cue.trimBeforeFrames })}
        data-audio-cue={cue.id}
      />
    </Sequence>
  );
};

/**
 * Three independent audio beds, no music:
 *   - human voiceover
 *   - ambient room tone
 *   - subtle diegetic SFX
 *
 * All three are disabled in config until the creator delivers recordings.
 */
export const SoundLayer: FC = () => {
  const voiceoverCues =
    voiceoverConfig.mode === 'master'
      ? [voiceoverConfig.master]
      : voiceoverConfig.segments;

  return (
    <>
      {voiceoverConfig.enabled
        ? voiceoverCues.map((cue) => <Cue key={cue.id} cue={cue} />)
        : null}

      {ambientConfig.enabled ? (
        <Cue key={ambientConfig.cue.id} cue={ambientConfig.cue} />
      ) : null}

      {sfxConfig.enabled
        ? sfxConfig.cues.map((cue) => <Cue key={cue.id} cue={cue} />)
        : null}
    </>
  );
};
