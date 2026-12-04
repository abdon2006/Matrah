# MATRAH — Agent & Production Rules

This file is the working contract for anyone — human or agent — editing this
Remotion project. Read it before changing the video.

## Brand identity

MATRAH is a calm, thoughtful Arabic youth content brand.

- Tagline: **حكايتنا واحدة**
- Bio: **مساحة نفهم فيها نفسنا.**
- Video: **ليه مبنتحركش؟** — “The Weight of Starting”
- Format: vertical 9:16, 1080×1920, 30fps, 1350 frames, 45 seconds.
- Language: Egyptian Arabic.
- Visual direction: cinematic realism.

## Voice

- Egyptian Arabic, intimate, warm and thoughtful.
- A friend, never a lecturer.
- Balanced depth; quiet realistic hope.
- Never preachy, exaggerated or hype-motivational.
- The approved voiceover is locked. Do not rewrite, shorten or “improve” it.
- Never synthesise or invent a voiceover recording.

## Visual identity

- Cinematic realism only. Do not present CSS shapes, gradients or synthetic
  imagery as final cinematic photography.
- Terracotta: `#B85C38`
- Antique Cream: `#F9F6F0`
- Warm Charcoal: `#2C2A29`
- Soft Earth: `#D4A373`
- Arabic font: IBM Plex Sans Arabic (local files in `public/assets/fonts`).
- Cold lighting for anxiety and conflict.
- Warm lighting for hope and resolution.

## Character continuity — locked

The same young college-age Egyptian man appears in every scene:

- dark, tousled curly hair;
- muted olive-green crewneck;
- light cream trousers;
- off-white sneakers;
- calm, mature, gentle presence.

Never change his face identity, hair, clothing, room layout, desk design or
main props between shots. Image assets are the source of realism.

## Cinematography

- Wide shots for isolation.
- Close-ups for emotion.
- POV and over-the-shoulder shots where the storyboard specifies them.
- Slow camera movement; natural, believable character motion.
- No unnecessary transitions or visual effects.
- Simple hard cuts between scenes; only the final fade into Antique Cream.

## Audio

- Three separate beds only:
  1. the creator's real human voiceover;
  2. subtle ambient room tone;
  3. subtle diegetic SFX.
- No background music.
- Never synthesise or invent voiceover.
- All audio is disabled in `src/config/audio.ts` until files are delivered.
- Missing files must never produce a broken path or a failed render.

## Text

- Short Arabic phrases only.
- Never display full subtitles unless explicitly requested.
- Do not add on-screen voiceover text. The only final on-screen copy is the
  approved end card.
- Respect RTL typography. Use the shared `ArabicText` component.
- Never letter-space or uppercase Arabic.
- Animate words or blocks, never individual Arabic letters.

## Development rules

- Remotion 4.0.548, React 19 and TypeScript. Use APIs supported by this version.
- Keep every scene in its own component under `src/scenes/`.
- Keep **all scene boundaries and durations** in `src/config/scenes.ts`.
  Never retype a start frame or duration in a scene, camera or audio component.
- Use frame-based deterministic animation via `useCurrentFrame()` +
  `interpolate()`. No random values, CSS transitions/keyframes or clocks.
- Reuse `SceneWrapper`, `CameraMovement`, `ArabicText`, `LightingGrade`,
  `CinematicPlate`, `FadeToColor`, `SoundLayer` and `EndCard`.
- Keep assets inside `public/assets`.
- Never use fake image paths or broken external URLs.
- Never silently replace missing cinematic assets with unrelated stock images.
- Keep the project renderable throughout development.

## Placeholder contract

Until approved stills are delivered, `CinematicPlate` shows a clearly labelled
production slate, never a fake photograph. It auto-detects files listed in
`src/config/scenes.ts` through `hasStaticAsset()`.

To replace a slate, drop the correctly named file into `public/assets/images/`
and refresh Studio. No code change is needed. See `docs/ASSET_MANIFEST.md`.

Voiceover/ambient/SFX slots are similarly skipped when files are missing.

## Quality control before hand-off

- `npm run check` passes (TypeScript + ESLint).
- `npx remotion compositions` lists `MatrahReel`.
- Total duration is exactly 1350 frames.
- Scene boundaries match the approved storyboard.
- All referenced assets either exist or are intentionally skipped/placeholder.
- Arabic text renders RTL and is legible at 1080×1920.
- Preview the composition in Remotion Studio.
- Do not claim a render succeeded unless the output file exists.
- Do not render the final MP4 before creative review and final assets.
