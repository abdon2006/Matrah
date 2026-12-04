import type { CSSProperties } from 'react';
import { AbsoluteFill } from 'remotion';
import type {
  LightingPalette,
  SceneDefinition,
} from '../config/scenes';
import { SCENE_COUNT } from '../config/scenes';
import { theme } from '../config/theme';
import { ArabicText } from './ArabicText';

type Props = {
  readonly scene: SceneDefinition;
};

const BACKGROUNDS: Record<LightingPalette, string> = {
  cold: '#151D21',
  'cold-deep': '#131B20',
  'cold-transition': '#221F1D',
  'warm-muted': '#28221E',
  'warm-soft': '#2B251F',
  warm: '#2D2620',
  daylight: '#352C23',
};

const uiLabel: CSSProperties = {
  fontFamily: theme.fonts.ui,
  fontSize: 18,
  fontWeight: 600,
  letterSpacing: 3.2,
  textTransform: 'uppercase',
  color: theme.colors.terracotta,
};

const uiValue: CSSProperties = {
  fontFamily: theme.fonts.ui,
  fontSize: 22,
  fontWeight: 400,
  lineHeight: 1.35,
  color: theme.colors.antiqueCream,
};

const CornerMarks: React.FC = () => {
  const color = 'rgba(249, 246, 240, 0.22)';
  const size = 34;
  const thickness = 1;

  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: theme.safeArea.top - 12,
          left: theme.safeArea.side - 12,
          width: size,
          height: size,
          borderTop: `${thickness}px solid ${color}`,
          borderLeft: `${thickness}px solid ${color}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: theme.safeArea.top - 12,
          right: theme.safeArea.side - 12,
          width: size,
          height: size,
          borderTop: `${thickness}px solid ${color}`,
          borderRight: `${thickness}px solid ${color}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: theme.safeArea.bottom - 12,
          left: theme.safeArea.side - 12,
          width: size,
          height: size,
          borderBottom: `${thickness}px solid ${color}`,
          borderLeft: `${thickness}px solid ${color}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: theme.safeArea.bottom - 12,
          right: theme.safeArea.side - 12,
          width: size,
          height: size,
          borderBottom: `${thickness}px solid ${color}`,
          borderRight: `${thickness}px solid ${color}`,
        }}
      />
    </>
  );
};

const Meta: React.FC<{
  readonly label: string;
  readonly value: string;
  readonly divider?: boolean;
}> = ({ label, value, divider = false }) => {
  return (
    <div
      style={{
        flex: 1,
        padding: '0 22px',
        borderLeft: divider ? `1px solid ${theme.colors.hairline}` : undefined,
      }}
    >
      <div style={uiLabel}>{label}</div>
      <div style={{ ...uiValue, marginTop: 10 }}>{value}</div>
    </div>
  );
};

/**
 * Clearly labelled production placeholder used only while the approved
 * cinematic still is missing. It is deliberately a slate, not a pretend
 * photograph: no gradients or CSS shapes are used to imitate photography.
 *
 * Drop the exact file listed below into public/ and the real image replaces
 * this slate automatically on the next Studio reload.
 */
export const AssetPlaceholder: React.FC<Props> = ({ scene }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BACKGROUNDS[scene.palette],
        paddingTop: theme.safeArea.top,
        paddingBottom: theme.safeArea.bottom,
        paddingLeft: theme.safeArea.side,
        paddingRight: theme.safeArea.side,
      }}
    >
      <CornerMarks />

      <div
        style={{
          fontSize: 360,
          fontWeight: 200,
          lineHeight: 1,
          letterSpacing: -16,
          color: 'rgba(249, 246, 240, 0.055)',
          position: 'absolute',
          top: 170,
          right: 58,
          fontFamily: theme.fonts.ui,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {String(scene.shotNumber).padStart(2, '0')}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            fontFamily: theme.fonts.ui,
            fontSize: 20,
            fontWeight: 600,
            letterSpacing: 5,
            color: theme.colors.antiqueCream,
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: 999,
              backgroundColor: theme.colors.terracotta,
              display: 'inline-block',
            }}
          />
          MATRAH
        </div>

        <div
          style={{
            fontFamily: theme.fonts.mono,
            fontSize: 20,
            letterSpacing: 1.4,
            color: theme.colors.creamMuted,
          }}
        >
          {`SHOT ${String(scene.shotNumber).padStart(2, '0')} / ${String(
            SCENE_COUNT,
          ).padStart(2, '0')}`}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: theme.safeArea.side + 8,
          right: theme.safeArea.side + 8,
          top: 430,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            border: `1px solid rgba(184, 92, 56, 0.65)`,
            borderRadius: 999,
            padding: '10px 20px 9px',
            fontFamily: theme.fonts.ui,
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: 3.4,
            color: theme.colors.terracotta,
            textTransform: 'uppercase',
          }}
        >
          Temporary visual · still pending
        </div>

        <ArabicText
          text={scene.titleAr}
          size={74}
          weight={600}
          color={theme.colors.antiqueCream}
          lineHeight={1.3}
          style={{ marginTop: 30 }}
        />

        <div
          style={{
            marginTop: 10,
            fontFamily: theme.fonts.ui,
            fontSize: 25,
            fontWeight: 500,
            letterSpacing: 4.2,
            textTransform: 'uppercase',
            color: theme.colors.softEarth,
          }}
        >
          {scene.title}
        </div>

        <div
          style={{
            width: 96,
            height: 1,
            backgroundColor: theme.colors.terracotta,
            opacity: 0.8,
            marginTop: 34,
            marginBottom: 30,
          }}
        />

        <div
          style={{
            maxWidth: 790,
            fontFamily: theme.fonts.ui,
            fontSize: 27,
            fontWeight: 400,
            lineHeight: 1.55,
            color: theme.colors.creamMuted,
          }}
        >
          {scene.visual}
        </div>

        <div
          style={{
            marginTop: 34,
            maxWidth: 820,
            border: `1px solid ${theme.colors.hairline}`,
            borderRadius: 4,
            padding: '12px 18px',
            fontFamily: theme.fonts.mono,
            fontSize: 18,
            lineHeight: 1.4,
            color: theme.colors.creamMuted,
            wordBreak: 'break-all',
          }}
        >
          {scene.image}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: theme.safeArea.side,
          right: theme.safeArea.side,
          bottom: 202,
          display: 'flex',
          borderTop: `1px solid ${theme.colors.hairline}`,
          paddingTop: 24,
        }}
      >
        <Meta label="Camera" value={scene.cameraNote} />
        <Meta label="Light" value={scene.lightingNote} divider />
        <Meta label="Character" value="Same man · continuity locked" divider />
      </div>

      <div
        style={{
          position: 'absolute',
          left: theme.safeArea.side,
          right: theme.safeArea.side,
          bottom: 122,
          textAlign: 'center',
          fontFamily: theme.fonts.ui,
          fontSize: 16,
          letterSpacing: 0.4,
          color: 'rgba(249, 246, 240, 0.42)',
        }}
      >
        Production slate only — replace with the approved cinematic still. No
        stock or synthetic photography is used.
      </div>
    </AbsoluteFill>
  );
};
