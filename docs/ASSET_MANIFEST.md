# MATRAH — Asset Manifest

Film: **ليه مبنتحركش؟** — The Weight of Starting
Composition: `MatrahReel` · 1080×1920 · 30fps · 1350 frames · 45s
Last updated: 2026-12-04

**Status legend:** `MISSING` = must be supplied by the creator.
`PRESENT` = already in the project.
No missing asset is referenced directly; the composition uses labelled
placeholders or silent slots instead.

---

## 1. Cinematic stills

Place files in `public/assets/images/` with these exact names.

| # | Status | Exact filename | Scene | Time | Lighting |
| --- | --- | --- | --- | --- | --- |
| 01 | **MISSING** | `scene-01-the-stillness.jpg` | The Stillness | 0:00–0:05 | Cold, muted, low-key |
| 02 | **MISSING** | `scene-02-the-thoughts.jpg` | The Thoughts | 0:05–0:11 | Cold, subdued, shallow focus |
| 03 | **MISSING** | `scene-03-overwhelmed.jpg` | Overwhelmed | 0:11–0:17 | Cold shadows, muted colours |
| 04 | **MISSING** | `scene-04-the-realization.jpg` | The Realization | 0:17–0:23 | Cold → neutral warmth |
| 05 | **MISSING** | `scene-05-the-weight.jpg` | The Weight | 0:23–0:29 | Muted warm |
| 06 | **MISSING** | `scene-06-one-small-step.jpg` | One Small Step | 0:29–0:35 | Soft warm natural light |
| 07 | **MISSING** | `scene-07-moving-again.jpg` | Moving Again | 0:35–0:41 | Warm, realistic |
| 08 | **MISSING** | `scene-08-the-ending.jpg` | The Ending | 0:41–0:45 | Warm daylight near window |

### Technical specification

- Resolution: **1080 × 1920 minimum**; 2160 × 3840 preferred for future re-crops.
- Aspect ratio: **9:16 exact**.
- Colour: sRGB, neutral contrast; final grade is applied subtly in Remotion.
- Format: JPEG quality 90+ (photographic stills).
- No baked-in text, subtitles, logos, watermarks or letterboxing.
- Keep the subject inside the central safe area: 80px sides, 100px top,
  120px bottom at 1080×1920. Camera push-ins reduce the visible edge.
- Match motion direction described in the storyboard (hand near pen, laptop
  closing, notebook writing, etc.). These are stills cut to a 45-second edit.

### Character & continuity sheet (locked)

The same young college-age Egyptian man in all eight stills:

- dark, tousled curly hair;
- muted olive-green crewneck;
- light cream trousers;
- off-white sneakers;
- calm, mature, gentle appearance;
- same room, same desk, same laptop, notebook, pen and books.

Do not change face identity, hair, clothing, room layout, desk design or main
props between shots.

---

## 2. Voiceover

Real human voiceover only. Never synthesised. No music.

The full approved script (do not rewrite):

| # | Scene | Line |
| --- | --- | --- |
| 01 | The Stillness | عارف إنك ممكن تكون عايز تبدأ... وعارف المفروض تعمل إيه، بس مش قادر تتحرك؟ |
| 02 | The Thoughts | وتفضل تفكر في كل حاجة... هتبدأ منين؟ وهتعمل إيه؟ وهل هتعرف تكمل؟ |
| 03 | Overwhelmed | ومع كل حاجة بتفكر فيها... بتحس إن البداية نفسها بقت أصعب. |
| 04 | The Realization | يمكن إنت مش كسول... يمكن إنت بس شايل أكتر من طاقتك. |
| 05 | The Weight | لما كل حاجة تبقى مهمة... كل حاجة تبقى مستعجلة... عقلك ساعات مش بيعرف يختار يبدأ بإيه. |
| 06 | One Small Step | يمكن مش محتاج تحل كل حاجة دلوقتي... يمكن محتاج تختار خطوة واحدة بس. |
| 07 | Moving Again | مش لازم تكون جاهز لكل الطريق... كفاية تبدأ بالخطوة اللي تقدر عليها. |
| 08 | The Ending | واحدة واحدة... مش لازم كل حاجة تحصل النهارده. |

### Option A — one master file (recommended)

Add:

```text
public/assets/audio/voiceover/voiceover-ar.mp3
```

Then set `voiceoverConfig.mode = 'master'` and `enabled = true` in
`src/config/audio.ts`. The file must be exactly 45.000 seconds (1350 frames)
from the first sample, with silence aligned to the scene windows below.

### Option B — one file per scene

Add these eight files:

| # | Status | Exact filename | Window | Scene length |
| --- | --- | --- | --- | --- |
| 01 | **MISSING** | `vo-01.mp3` | 0.000–5.000s | 150f |
| 02 | **MISSING** | `vo-02.mp3` | 5.000–11.000s | 180f |
| 03 | **MISSING** | `vo-03.mp3` | 11.000–17.000s | 180f |
| 04 | **MISSING** | `vo-04.mp3` | 17.000–23.000s | 180f |
| 05 | **MISSING** | `vo-05.mp3` | 23.000–29.000s | 180f |
| 06 | **MISSING** | `vo-06.mp3` | 29.000–35.000s | 180f |
| 07 | **MISSING** | `vo-07.mp3` | 35.000–41.000s | 180f |
| 08 | **MISSING** | `vo-08.mp3` | 41.000–45.000s | 120f |

Set `voiceoverConfig.mode = 'segments'` and `enabled = true`. Each clip is
placed at its scene start and padded with silence if the line is shorter.
Do not let a clip run into the next scene.

**Delivery:** 48kHz / 24-bit WAV preferred; 320kbps MP3 acceptable. Clean,
natural room sound; intimate, close, unhurried. No music, no artificial
reverb, no synthetic processing that changes the voice.

---

## 3. Ambient sound

| Status | Exact filename | Placement | Notes |
| --- | --- | --- | --- |
| **MISSING** | `public/assets/audio/ambient/room-tone-loop.mp3` | Whole film | Seamless 10–20s loop, very quiet room tone. No music, no traffic, no voices. |

Volume is set to `0.1` in `src/config/audio.ts` and can be tuned there.
Set `ambientConfig.enabled = true` after adding the file.

---

## 4. Sound effects

Subtle diegetic SFX only. Nothing comic, whooshy or attention-seeking.

| Status | Exact filename | Scene | Absolute start | Volume |
| --- | --- | --- | --- | --- |
| **MISSING** | `public/assets/audio/sfx/fabric-move.wav` | 02 | frame 195 | 0.20 |
| **MISSING** | `public/assets/audio/sfx/paper-shift.wav` | 03 | frame 385 | 0.18 |
| **MISSING** | `public/assets/audio/sfx/chair-creak.wav` | 04 | frame 560 | 0.18 |
| **MISSING** | `public/assets/audio/sfx/laptop-close.wav` | 05 | frame 750 | 0.30 |
| **MISSING** | `public/assets/audio/sfx/breath.wav` | 05 | frame 795 | 0.22 |
| **MISSING** | `public/assets/audio/sfx/notebook-open.wav` | 06 | frame 905 | 0.28 |
| **MISSING** | `public/assets/audio/sfx/pen-writing-loop.wav` | 06 | frame 940 | 0.16 |
| **MISSING** | `public/assets/audio/sfx/laptop-open.wav` | 07 | frame 1090 | 0.30 |
| **MISSING** | `public/assets/audio/sfx/keyboard-soft-loop.wav` | 07 | frame 1140 | 0.14 |

Set `sfxConfig.enabled = true` after adding files. Missing cues are skipped
individually, so partial delivery never breaks a preview.

---

## 5. Fonts (present)

| Status | File | Weight |
| --- | --- | --- |
| **PRESENT** | `public/assets/fonts/IBMPlexSansArabic-ExtraLight.ttf` | 200 |
| **PRESENT** | `public/assets/fonts/IBMPlexSansArabic-Light.ttf` | 300 |
| **PRESENT** | `public/assets/fonts/IBMPlexSansArabic-Regular.ttf` | 400 |
| **PRESENT** | `public/assets/fonts/IBMPlexSansArabic-Medium.ttf` | 500 |
| **PRESENT** | `public/assets/fonts/IBMPlexSansArabic-SemiBold.ttf` | 600 |
| **PRESENT** | `public/assets/fonts/IBMPlexSansArabic-Bold.ttf` | 700 |
| **PRESENT** | `public/assets/fonts/OFL.txt` | SIL OFL licence |

---

## 6. Replacement checklist

- [ ] Add all 8 stills with exact filenames.
- [ ] Add voiceover (master or eight clips) and enable the voiceover bed.
- [ ] Add room tone and enable the ambient bed.
- [ ] Add SFX and enable the SFX bed.
- [ ] Reload Studio and confirm slates are gone and audio cues appear.
- [ ] Check character/room continuity across all eight shots.
- [ ] Check Arabic end-card direction and legibility.
- [ ] Check total duration remains 1350 frames.
- [ ] Review with the creator before rendering the MP4.
