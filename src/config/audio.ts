/**
 * MATRAH — audio map.
 *
 * Three independent beds, exactly as approved:
 *   1. human voiceover (supplied by the creator, never synthesised)
 *   2. subtle ambient room tone
 *   3. subtle diegetic SFX
 *
 * There is no music track. All tracks default to disabled because the final
 * recordings have not been delivered yet. Missing files are also skipped at
 * render time, so the project stays renderable.
 *
 * To use a single 45-second voiceover file, set voiceover.mode to 'master'.
 * To use per-scene clips, leave it as 'segments' and drop in vo-01…vo-08.
 */

import { SCENES, VIDEO, type SceneId } from './scenes';

export type AudioCue = {
  readonly id: string;
  readonly src: string;
  readonly startFrame: number;
  readonly durationInFrames?: number;
  readonly volume: number;
  readonly loop?: boolean;
  readonly trimBeforeFrames?: number;
  readonly enabled: boolean;
};

export type VoiceoverMode = 'segments' | 'master';

const sceneStart = (id: SceneId): number => {
  const scene = SCENES.find((entry) => entry.id === id);

  if (!scene) {
    throw new Error(`Cannot place audio: unknown scene ${id}`);
  }

  return scene.startFrame;
};

export const voiceoverConfig = {
  enabled: false,
  mode: 'segments' as VoiceoverMode,
  volume: 1,
  master: {
    id: 'voiceover-master',
    src: 'assets/audio/voiceover/voiceover-ar.mp3',
    startFrame: 0,
    durationInFrames: VIDEO.durationInFrames,
    volume: 1,
    enabled: true,
  } satisfies AudioCue,
  segments: SCENES.map(
    (scene): AudioCue => ({
      id: `voiceover-${scene.id}`,
      src: scene.voiceover.file,
      startFrame: scene.startFrame,
      durationInFrames: scene.durationInFrames,
      volume: 1,
      enabled: true,
    }),
  ),
} as const;

export const ambientConfig = {
  enabled: false,
  cue: {
    id: 'ambient-room-tone',
    src: 'assets/audio/ambient/room-tone-loop.mp3',
    startFrame: 0,
    durationInFrames: VIDEO.durationInFrames,
    volume: 0.1,
    loop: true,
    enabled: true,
  } satisfies AudioCue,
} as const;

/**
 * Start frames are absolute composition frames. They are derived from the
 * central scene timing, never typed again in a scene component.
 */
export const sfxConfig = {
  enabled: false,
  cues: [
    {
      id: 'sfx-fabric-scene-02',
      src: 'assets/audio/sfx/fabric-move.wav',
      startFrame: sceneStart('scene-02') + 45,
      durationInFrames: 32,
      volume: 0.2,
      enabled: true,
    },
    {
      id: 'sfx-paper-scene-03',
      src: 'assets/audio/sfx/paper-shift.wav',
      startFrame: sceneStart('scene-03') + 55,
      durationInFrames: 38,
      volume: 0.18,
      enabled: true,
    },
    {
      id: 'sfx-chair-scene-04',
      src: 'assets/audio/sfx/chair-creak.wav',
      startFrame: sceneStart('scene-04') + 50,
      durationInFrames: 45,
      volume: 0.18,
      enabled: true,
    },
    {
      id: 'sfx-laptop-close-scene-05',
      src: 'assets/audio/sfx/laptop-close.wav',
      startFrame: sceneStart('scene-05') + 60,
      durationInFrames: 34,
      volume: 0.3,
      enabled: true,
    },
    {
      id: 'sfx-breath-scene-05',
      src: 'assets/audio/sfx/breath.wav',
      startFrame: sceneStart('scene-05') + 105,
      durationInFrames: 48,
      volume: 0.22,
      enabled: true,
    },
    {
      id: 'sfx-notebook-scene-06',
      src: 'assets/audio/sfx/notebook-open.wav',
      startFrame: sceneStart('scene-06') + 35,
      durationInFrames: 34,
      volume: 0.28,
      enabled: true,
    },
    {
      id: 'sfx-pen-scene-06',
      src: 'assets/audio/sfx/pen-writing-loop.wav',
      startFrame: sceneStart('scene-06') + 70,
      durationInFrames: 90,
      volume: 0.16,
      loop: true,
      enabled: true,
    },
    {
      id: 'sfx-laptop-open-scene-07',
      src: 'assets/audio/sfx/laptop-open.wav',
      startFrame: sceneStart('scene-07') + 40,
      durationInFrames: 38,
      volume: 0.3,
      enabled: true,
    },
    {
      id: 'sfx-keyboard-scene-07',
      src: 'assets/audio/sfx/keyboard-soft-loop.wav',
      startFrame: sceneStart('scene-07') + 90,
      durationInFrames: 70,
      volume: 0.14,
      loop: true,
      enabled: true,
    },
  ] satisfies readonly AudioCue[],
} as const;
