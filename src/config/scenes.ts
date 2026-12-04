/**
 * MATRAH — «ليه مبنتحركش؟» / The Weight of Starting
 *
 * SINGLE SOURCE OF TRUTH for scene order and timing.
 * Scene components must never declare their own start frames or durations.
 *
 * Storyboard timing:
 *   01  0:00–0:05  (150f)
 *   02  0:05–0:11  (180f)
 *   03  0:11–0:17  (180f)
 *   04  0:17–0:23  (180f)
 *   05  0:23–0:29  (180f)
 *   06  0:29–0:35  (180f)
 *   07  0:35–0:41  (180f)
 *   08  0:41–0:45  (120f)
 *   total 1350f @ 30fps = 45s
 */

import type { CSSProperties } from 'react';
import { theme } from './theme';

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 1350,
  durationInSeconds: 45,
} as const;

export type SceneId =
  | 'scene-01'
  | 'scene-02'
  | 'scene-03'
  | 'scene-04'
  | 'scene-05'
  | 'scene-06'
  | 'scene-07'
  | 'scene-08';

export type LightingPalette =
  | 'cold'
  | 'cold-deep'
  | 'cold-transition'
  | 'warm-muted'
  | 'warm-soft'
  | 'warm'
  | 'daylight';

export type CameraMove = {
  /** Scale at the first frame of the scene. Keep above 1 to allow drift. */
  readonly fromScale: number;
  /** Scale at the last frame of the scene. */
  readonly toScale: number;
  readonly fromX?: number;
  readonly toX?: number;
  readonly fromY?: number;
  readonly toY?: number;
  readonly origin?: string;
  /**
   * Optional fraction of the scene at which the move settles and becomes
   * still (used by the ending). 1 = movement continues to the last frame.
   */
  readonly settleAt?: number;
  /** Very small handheld drift in pixels. Deterministic sine, never random. */
  readonly drift?: number;
};

export type Grade = {
  readonly color: string;
  readonly opacity: number;
  readonly toColor?: string;
  readonly toOpacity?: number;
  readonly blendMode: CSSProperties['mixBlendMode'];
};

export type SceneDefinition = {
  readonly id: SceneId;
  readonly shotNumber: number;
  readonly slug: string;
  readonly title: string;
  readonly titleAr: string;
  readonly startFrame: number;
  readonly endFrame: number;
  readonly durationInFrames: number;
  readonly timecode: string;
  readonly visual: string;
  readonly camera: string;
  readonly cameraNote: string;
  readonly lighting: string;
  readonly lightingNote: string;
  readonly palette: LightingPalette;
  readonly image: string;
  readonly cameraMove: CameraMove;
  readonly grade: Grade;
  readonly voiceover: {
    readonly line: string;
    readonly file: string;
  };
};

type SceneSource = Omit<
  SceneDefinition,
  'shotNumber' | 'startFrame' | 'endFrame' | 'durationInFrames' | 'timecode'
> & {
  readonly durationInFrames: number;
};

const STORYBOARD: readonly SceneSource[] = [
  {
    id: 'scene-01',
    slug: 'the-stillness',
    title: 'The Stillness',
    titleAr: 'السكون',
    durationInFrames: 150,
    visual:
      'A young college-age man sits motionless at his desk. An open laptop, a notebook and a pen wait in front of him. He wants to start.',
    camera: 'Wide cinematic shot. Very slow push-in. Natural, minimal movement.',
    cameraNote: 'Wide · very slow push-in',
    lighting: 'Cold, muted, low-key light.',
    lightingNote: 'Cold · low-key',
    palette: 'cold',
    image: 'assets/images/scene-01-the-stillness.jpg',
    cameraMove: {
      fromScale: 1.04,
      toScale: 1.12,
      fromY: 2,
      toY: -10,
      origin: '50% 55%',
      drift: 1.1,
    },
    grade: {
      color: theme.colors.coldShadow,
      opacity: 0.2,
      blendMode: 'multiply',
    },
    voiceover: {
      line: 'عارف إنك ممكن تكون عايز تبدأ... وعارف المفروض تعمل إيه، بس مش قادر تتحرك؟',
      file: 'assets/audio/voiceover/vo-01.mp3',
    },
  },
  {
    id: 'scene-02',
    slug: 'the-thoughts',
    title: 'The Thoughts',
    titleAr: 'الأفكار',
    durationInFrames: 180,
    visual:
      'Close-up of the same man. His eyes move between the laptop and the notebook. His hand approaches the pen, hesitates, then stops.',
    camera: 'Slow close-up push-in. Shallow depth of field.',
    cameraNote: 'Close-up · shallow focus',
    lighting: 'Cold and subdued.',
    lightingNote: 'Cold · subdued',
    palette: 'cold-deep',
    image: 'assets/images/scene-02-the-thoughts.jpg',
    cameraMove: {
      fromScale: 1.05,
      toScale: 1.13,
      fromX: 0,
      toX: -10,
      origin: '50% 42%',
      drift: 0.8,
    },
    grade: {
      color: '#1E2D35',
      opacity: 0.18,
      blendMode: 'multiply',
    },
    voiceover: {
      line: 'وتفضل تفكر في كل حاجة... هتبدأ منين؟ وهتعمل إيه؟ وهل هتعرف تكمل؟',
      file: 'assets/audio/voiceover/vo-02.mp3',
    },
  },
  {
    id: 'scene-03',
    slug: 'overwhelmed',
    title: 'Overwhelmed',
    titleAr: 'الزحمة',
    durationInFrames: 180,
    visual:
      'Overhead view of the desk: scattered notes, unfinished tasks, a laptop and books. The man is partly visible at the edge of the frame.',
    camera: 'Slow controlled overhead movement. Never chaotic.',
    cameraNote: 'Overhead · controlled drift',
    lighting: 'Cold shadows, muted colours.',
    lightingNote: 'Cold shadows · muted',
    palette: 'cold-deep',
    image: 'assets/images/scene-03-overwhelmed.jpg',
    cameraMove: {
      fromScale: 1.06,
      toScale: 1.085,
      fromX: -6,
      toX: 14,
      fromY: 0,
      toY: -8,
      origin: '50% 50%',
      drift: 0.9,
    },
    grade: {
      color: '#17262E',
      opacity: 0.22,
      blendMode: 'multiply',
    },
    voiceover: {
      line: 'ومع كل حاجة بتفكر فيها... بتحس إن البداية نفسها بقت أصعب.',
      file: 'assets/audio/voiceover/vo-03.mp3',
    },
  },
  {
    id: 'scene-04',
    slug: 'the-realization',
    title: 'The Realization',
    titleAr: 'الإدراك',
    durationInFrames: 180,
    visual:
      'Side profile of the man. He leans back and looks away from the desk as a subtle warm light begins to enter the room.',
    camera: 'Mostly static side profile. Gentle cinematic framing.',
    cameraNote: 'Static side profile',
    lighting: 'Gradual transition from cold to neutral warmth.',
    lightingNote: 'Cold → neutral warmth',
    palette: 'cold-transition',
    image: 'assets/images/scene-04-the-realization.jpg',
    cameraMove: {
      fromScale: 1.03,
      toScale: 1.055,
      fromY: 0,
      toY: -4,
      origin: '42% 45%',
      drift: 0.6,
    },
    grade: {
      color: '#22333C',
      opacity: 0.18,
      toColor: theme.colors.terracotta,
      toOpacity: 0.1,
      blendMode: 'soft-light',
    },
    voiceover: {
      line: 'يمكن إنت مش كسول... يمكن إنت بس شايل أكتر من طاقتك.',
      file: 'assets/audio/voiceover/vo-04.mp3',
    },
  },
  {
    id: 'scene-05',
    slug: 'the-weight',
    title: 'The Weight',
    titleAr: 'الثقل',
    durationInFrames: 180,
    visual:
      'Close-up of his hands. He quietly closes the laptop, pauses and takes a natural breath.',
    camera: 'Close-up. Minimal movement. Emotion through body language.',
    cameraNote: 'Close-up · minimal move',
    lighting: 'Muted warm tones.',
    lightingNote: 'Muted warm',
    palette: 'warm-muted',
    image: 'assets/images/scene-05-the-weight.jpg',
    cameraMove: {
      fromScale: 1.04,
      toScale: 1.07,
      origin: '50% 58%',
      drift: 0.5,
    },
    grade: {
      color: '#7A5A43',
      opacity: 0.1,
      blendMode: 'soft-light',
    },
    voiceover: {
      line: 'لما كل حاجة تبقى مهمة... كل حاجة تبقى مستعجلة... عقلك ساعات مش بيعرف يختار يبدأ بإيه.',
      file: 'assets/audio/voiceover/vo-05.mp3',
    },
  },
  {
    id: 'scene-06',
    slug: 'one-small-step',
    title: 'One Small Step',
    titleAr: 'خطوة واحدة',
    durationInFrames: 180,
    visual:
      'Close-up of a notebook opening. He writes one small task on a clean page.',
    camera: 'Focus on hand, pen and notebook. Slow subtle movement.',
    cameraNote: 'Hands · slow focus',
    lighting: 'Soft warm natural light.',
    lightingNote: 'Soft natural warm',
    palette: 'warm-soft',
    image: 'assets/images/scene-06-one-small-step.jpg',
    cameraMove: {
      fromScale: 1.03,
      toScale: 1.09,
      fromY: 0,
      toY: -6,
      origin: '50% 60%',
      drift: 0.7,
    },
    grade: {
      color: theme.colors.softEarth,
      opacity: 0.08,
      blendMode: 'soft-light',
    },
    voiceover: {
      line: 'يمكن مش محتاج تحل كل حاجة دلوقتي... يمكن محتاج تختار خطوة واحدة بس.',
      file: 'assets/audio/voiceover/vo-06.mp3',
    },
  },
  {
    id: 'scene-07',
    slug: 'moving-again',
    title: 'Moving Again',
    titleAr: 'الحركة من جديد',
    durationInFrames: 180,
    visual:
      'The same man returns to the desk. He opens the laptop and begins working calmly.',
    camera: 'Over-the-shoulder into a subtle side angle. Natural movement.',
    cameraNote: 'Over-the-shoulder · side angle',
    lighting: 'Warm but realistic.',
    lightingNote: 'Warm · realistic',
    palette: 'warm',
    image: 'assets/images/scene-07-moving-again.jpg',
    cameraMove: {
      fromScale: 1.05,
      toScale: 1.1,
      fromX: 8,
      toX: -8,
      origin: '55% 45%',
      drift: 0.9,
    },
    grade: {
      color: '#C98A5A',
      opacity: 0.08,
      blendMode: 'soft-light',
    },
    voiceover: {
      line: 'مش لازم تكون جاهز لكل الطريق... كفاية تبدأ بالخطوة اللي تقدر عليها.',
      file: 'assets/audio/voiceover/vo-07.mp3',
    },
  },
  {
    id: 'scene-08',
    slug: 'the-ending',
    title: 'The Ending',
    titleAr: 'النهاية',
    durationInFrames: 120,
    visual:
      'Wide shot from behind. He works quietly near the window as warm daylight enters. The camera comes to rest, then the frame fades into Antique Cream.',
    camera: 'Wide shot. Movement settles and becomes still.',
    cameraNote: 'Wide · settles still',
    lighting: 'Warm daylight.',
    lightingNote: 'Warm daylight',
    palette: 'daylight',
    image: 'assets/images/scene-08-the-ending.jpg',
    cameraMove: {
      fromScale: 1.02,
      toScale: 1.045,
      origin: '50% 50%',
      drift: 0.4,
      settleAt: 0.2,
    },
    grade: {
      color: '#E8B77A',
      opacity: 0.1,
      blendMode: 'soft-light',
    },
    voiceover: {
      line: 'واحدة واحدة... مش لازم كل حاجة تحصل النهارده.',
      file: 'assets/audio/voiceover/vo-08.mp3',
    },
  },
] as const;

const pad = (value: number): string => String(value).padStart(2, '0');

const timecodeFor = (startFrame: number, durationInFrames: number): string => {
  const startSeconds = Math.floor(startFrame / VIDEO.fps);
  const endSeconds = Math.ceil((startFrame + durationInFrames) / VIDEO.fps);

  return `${pad(Math.floor(startSeconds / 60))}:${pad(startSeconds % 60)}–${pad(
    Math.floor(endSeconds / 60),
  )}:${pad(endSeconds % 60)}`;
};

let cursor = 0;

export const SCENES: readonly SceneDefinition[] = STORYBOARD.map(
  (scene, index) => {
    const startFrame = cursor;
    cursor += scene.durationInFrames;

    return {
      ...scene,
      shotNumber: index + 1,
      startFrame,
      endFrame: cursor,
      timecode: timecodeFor(startFrame, scene.durationInFrames),
    };
  },
);

export const TOTAL_DURATION_FRAMES = cursor;
export const SCENE_COUNT = SCENES.length;

/**
 * Final transition beats, expressed in Scene 08 local frames.
 * The image fades into Antique Cream first, then the brand card settles in.
 */
export const END_CARD_TIMING = {
  fadeStartFrame: 26,
  fadeDurationInFrames: 28,
  contentStartFrame: 46,
  contentDurationInFrames: 30,
  settleDurationInFrames: 34,
} as const;

/**
 * Boot-time integrity check. A bad timing edit fails loudly instead of
 * silently producing an off-spec master.
 */
const validateTimeline = (): void => {
  if (TOTAL_DURATION_FRAMES !== VIDEO.durationInFrames) {
    throw new Error(
      `MATRAH timeline must be ${VIDEO.durationInFrames} frames, received ${TOTAL_DURATION_FRAMES}.`,
    );
  }

  for (let index = 0; index < SCENES.length; index++) {
    const scene = SCENES[index];

    if (scene.shotNumber !== index + 1) {
      throw new Error(`Scene ${scene.id} has an invalid shot number.`);
    }

    if (index > 0 && scene.startFrame !== SCENES[index - 1].endFrame) {
      throw new Error(`Scene ${scene.id} does not start where the previous scene ends.`);
    }
  }

  if (SCENES[SCENES.length - 1]?.endFrame !== VIDEO.durationInFrames) {
    throw new Error('The final scene must end on the last frame of the composition.');
  }
};

validateTimeline();

export const getScene = (id: SceneId): SceneDefinition => {
  const scene = SCENES.find((entry) => entry.id === id);

  if (!scene) {
    throw new Error(`Unknown MATRAH scene: ${id}`);
  }

  return scene;
};
