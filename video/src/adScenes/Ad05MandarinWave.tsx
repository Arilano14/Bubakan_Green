import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { COLORS, CURVES } from "../design/tokens";
import { FONTS } from "../design/fonts";
import {
  CharacterBounce,
  KineticLine,
  KineticPop,
  SfxCue,
  TouchCursor,
} from "../components/KineticPrimitives";

/**
 * 7 Animated Equalizer Bars dancing cleanly during genuine Mandarin audio_plant_cabai.aac speech.
 * Composite scaleY only — zero layout reflow.
 */
const MandarinWaveform: React.FC<{ readonly activeStartSec: number; readonly activeEndSec: number }> = ({
  activeStartSec,
  activeEndSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const isPlaying = t >= activeStartSec && t <= activeEndSec;
  const env = interpolate(
    t,
    [activeStartSec, activeStartSec + 0.14, activeEndSec - 0.18, activeEndSec],
    [0.2, 1, 1, 0.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const phases = [0.2, 1.1, 2.3, 0.6, 1.8, 2.9, 0.9];
  const baseHeights = [0.45, 0.72, 0.95, 0.62, 0.92, 0.76, 0.48];

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9, height: 64 }}>
      {phases.map((ph, i) => {
        const wave = isPlaying
          ? 0.25 + 0.75 * Math.abs(Math.sin((t - activeStartSec) * 14 + ph)) * baseHeights[i] * env
          : 0.22;
        return (
          <div
            key={i}
            style={{
              width: 11,
              height: 58,
              borderRadius: 999,
              background: isPlaying ? COLORS.tealBright : "#C6E3DF",
              transformOrigin: "center center",
              transform: `scaleY(${wave.toFixed(3)})`,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * Scene 5 (0:25.6 – 0:33.7): Mandarin Teal Kinetic Beat -> 32 Plants Catalog -> Live Mandarin Audio Wave
 */
export const Ad05MandarinWave: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Giant background Mandarin Hanzi sliding gently across deep Teal opener (0 - 2.1s)
  const bgHanziX = interpolate(frame, [0, 2.4 * fps], [120, -120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Transition into Bright Interactive Catalog + Audio Card at t=2.0s
  const stageY = interpolate(frame, [1.95 * fps, 2.45 * fps], [1920, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeSheet,
  });

  const tapSpeakerSec = 4.95;
  const tapF = tapSpeakerSec * fps;
  const speakerScale = interpolate(
    frame,
    [tapF - 3, tapF, tapF + 6, tapF + 14],
    [1, 0.89, 0.89, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CURVES.easeOut,
      output: "perceptual-scale",
    },
  );

  return (
    <AbsoluteFill style={{ background: COLORS.teal, overflow: "hidden" }}>
      {/* Synced tactile SFX + REAL Mandarin audio pronunciation! */}
      <SfxCue file="sfx/whip.wav" atSec={0.05} volume={0.68} />
      <SfxCue file="sfx/pop_bright.wav" atSec={0.48} volume={0.7} />
      <SfxCue file="sfx/whoosh.wav" atSec={1.95} volume={0.68} />
      <SfxCue file="sfx/pop_soft.wav" atSec={2.6} volume={0.65} />
      <SfxCue file="sfx/pop_bright.wav" atSec={3.45} volume={0.7} />
      <SfxCue file="sfx/mouse-click.wav" atSec={tapSpeakerSec} volume={0.85} />
      <Audio
        src={staticFile("assets/audio/audio_plant_cabai.aac")}
        from={Math.round((tapSpeakerSec + 0.08) * fps)}
        volume={1.0}
      />

      {/* PHASE 1 (0 – 2.1s): Bold Teal Typographic Intro */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "120px 72px",
        }}
      >
        <div
          style={{
            position: "absolute",
            fontFamily: FONTS.zh,
            fontSize: 420,
            fontWeight: 800,
            color: "rgba(255, 255, 255, 0.09)",
            whiteSpace: "nowrap",
            translate: `${bgHanziX}px 0px`,
            pointerEvents: "none",
          }}
        >
          辣椒 生姜 空心菜
        </div>

        <KineticPop delaySec={0.14} durationSec={0.4} fromY={30} fromScale={0.9}>
          <div
            style={{
              padding: "14px 32px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.16)",
              fontFamily: FONTS.body,
              fontSize: 30,
              fontWeight: 700,
              color: COLORS.white,
              marginBottom: 28,
            }}
          >
            32 Koleksi Tanaman Warga
          </div>
        </KineticPop>

        <KineticLine
          delaySec={0.28}
          durationSec={0.36}
          style={{
            fontFamily: FONTS.display,
            fontSize: 94,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
            color: COLORS.white,
          }}
        >
          Dengar Langsung
        </KineticLine>
        <KineticLine
          delaySec={0.44}
          durationSec={0.36}
          style={{
            fontFamily: FONTS.display,
            fontSize: 94,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
            color: COLORS.sunnyGold,
          }}
        >
          Bahasa Mandarin.
        </KineticLine>
      </AbsoluteFill>

      {/* PHASE 2 (1.95s – 8.5s): Interactive Catalog + Giant Floating Audio Pod + Semi Learning */}
      <AbsoluteFill
        style={{
          background: COLORS.cream,
          translate: `0px ${stageY}px`,
          padding: "112px 64px 90px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <KineticLine
            delaySec={2.3}
            durationSec={0.36}
            style={{
              fontFamily: FONTS.display,
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: COLORS.forestInk,
            }}
          >
            Nama Latin, Khasiat,
          </KineticLine>
          <KineticLine
            delaySec={2.46}
            durationSec={0.36}
            style={{
              fontFamily: FONTS.display,
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: COLORS.teal,
            }}
          >
            & Suara Pelafalan.
          </KineticLine>
        </div>

        {/* Center Phone + Semi Learning Peeking Beside */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 980,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <KineticPop delaySec={2.45} durationSec={0.48} fromY={70} fromScale={0.93} curve="easeSheet">
            <Img
              src={staticFile("assets/app/mockup-app-catalog.png")}
              style={{ width: 472, height: 996, objectFit: "contain" }}
            />
          </KineticPop>

          <KineticPop
            delaySec={3.1}
            durationSec={0.46}
            fromX={-50}
            fromY={20}
            fromScale={0.9}
            curve="springPlayful"
            style={{ position: "absolute", left: 8, bottom: 44 }}
          >
            <CharacterBounce hopAtSec={tapSpeakerSec + 0.15} hopHeightPx={30}>
              <Img
                src={staticFile("assets/mascot/semi_learning.png")}
                style={{ width: 204, height: 350, objectFit: "contain" }}
              />
            </CharacterBounce>
          </KineticPop>
        </div>

        {/* Floating Interactive Mandarin Audio Player Card */}
        <KineticPop
          delaySec={3.4}
          durationSec={0.46}
          fromY={60}
          fromScale={0.92}
          curve="springCrisp"
          style={{ width: "100%" }}
        >
          <div
            style={{
              width: "100%",
              padding: "28px 34px",
              borderRadius: 34,
              background: COLORS.white,
              border: `3px solid ${COLORS.teal}`,
              boxShadow: "0 20px 52px rgba(14, 133, 121, 0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 24,
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <Img
                  src={staticFile("assets/plants/plant_cabai.webp")}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                  <span style={{ fontFamily: FONTS.zh, fontSize: 56, fontWeight: 800, color: COLORS.forestInk, lineHeight: 1 }}>
                    辣椒
                  </span>
                  <span style={{ fontFamily: FONTS.display, fontSize: 32, fontWeight: 700, color: COLORS.teal }}>
                    Làjiāo
                  </span>
                </div>
                <div style={{ marginTop: 10 }}>
                  <MandarinWaveform
                    activeStartSec={tapSpeakerSec + 0.08}
                    activeEndSec={tapSpeakerSec + 1.8}
                  />
                </div>
              </div>
            </div>

            {/* Tactile Speaker Trigger Button */}
            <div
              style={{
                width: 104,
                height: 104,
                borderRadius: 999,
                background: COLORS.teal,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                scale: speakerScale,
              }}
            >
              <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
                <path d="M11 5L6 9H2V15H6L11 19V5Z" fill="#FFFFFF" />
                <path
                  d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M18.6 6C21.1 8.5 21.1 15.5 18.6 18"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </KineticPop>

        <TouchCursor
          fromX={640}
          fromY={1280}
          toX={928}
          toY={1738}
          moveStartSec={4.2}
          tapAtSec={tapSpeakerSec}
          exitAtSec={6.0}
          ringColor={COLORS.tealBright}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
