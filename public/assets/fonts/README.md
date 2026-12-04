# Fonts

MATRAH's approved typography:

| Role | Typeface |
| --- | --- |
| Headings, statements, highlighted words | **Foda Naskh** |
| Body, explanation, labels | **FS Albert Arabic** |

## Current status

The Foda Naskh and FS Albert Arabic files are **not** in this repository.
They are commercial typefaces and must not be published without a licence
that explicitly permits redistribution.

IBM Plex Sans Arabic is present as a temporary technical baseline only. It is
licensed under the SIL Open Font License 1.1 (`OFL.txt`) and may be
redistributed with that licence. It is **not** the final brand typeface.

## Adding the approved fonts locally

1. Obtain the files and confirm the licence allows web embedding.
2. Place them in this folder. Confirm the real filenames, formats and weights
   — do not guess.
3. Update `src/config/fonts.ts` and `src/config/theme.ts` with the confirmed
   family names and files.
4. Verify Arabic shaping, RTL and legibility at 1080×1920 in Remotion Studio.
5. Update `docs/ASSET_MANIFEST.md` and `docs/DECISIONS.md`.

The following patterns are excluded by `.gitignore`:

```text
public/assets/fonts/FodaNaskh*
public/assets/fonts/FSAlbert*
```

If the licence permits public redistribution, remove the relevant exclusion
and record the permission in `docs/DECISIONS.md` before committing.

## Rules

- Load fonts locally; never use a remote CDN.
- Do not silently substitute another typeface.
- Do not letter-space or uppercase Arabic.
- Animate words, lines or blocks — never individual Arabic letters.
