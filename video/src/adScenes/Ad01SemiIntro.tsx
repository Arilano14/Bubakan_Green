import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, CURVES } from "../design/tokens";
import { FONTS } from "../design/fonts";
import {
  CharacterBounce,
  KineticLine,
  KineticPop,
  SfxCue,
} from "../components/KineticPrimitives";

/**
 * Scene 1 (0:00 – 0:05.8): Duolingo-Style Living Mascot Intro & Circular Color Burst
 * Semi peeks from bottom, hops with squash-and-stretch, bursts vibrant green into clean Cream revealing Bubakan Green.
 */
export const Ad01SemiIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0 - 2.15s): Vibrant Bubakan Green stage with Semi peeking & hopping!
  const semiPeekY = interpolate(frame, [0.18 * fps, 0.72 * fps], [540, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.springPlayful,
  });

  // Phase 2 (2.05s): Expanding Cream circular iris bursts from behind Semi!
  const irisRadius = interpolate(frame, [2.05 * fps, 2.68 * fps], [0, 145], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeInOut,
  });

  // Semi shifts smoothly down-right as the giant title locks in on Cream
  const semiExitOp = interpolate(frame, [2.1 * fps, 2.45 * fps], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.vividGreen, overflow: "hidden" }}>
      {/* Synced tactile Foley SFX (zero background music) */}
      <SfxCue file="sfx/pop_soft.wav" atSec={0.22} volume={0.7} />
      <SfxCue file="sfx/pop_bright.wav" atSec={1.08} volume={0.75} />
      <SfxCue file="sfx/whoosh.wav" atSec={2.05} volume={0.75} />
      <SfxCue file="sfx/kinetic_thump.wav" atSec={2.58} volume={0.7} />
      <SfxCue file="sfx/kinetic_thump.wav" atSec={2.82} volume={0.68} />
      <SfxCue file="sfx/pop_soft.wav" atSec={3.3} volume={0.6} />

      {/* Subtle kinetic geometric rings pulsing on Vibrant Green */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "52%",
          width: 720,
          height: 720,
          marginLeft: -360,
          marginTop: -360,
          borderRadius: 999,
          background: "rgba(255, 255, 255, 0.1)",
          scale: interpolate(frame, [0.2 * fps, 2.0 * fps], [0.85, 1.15], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: CURVES.easeOut,
            output: "perceptual-scale",
          }),
        }}
      />

      {/* Phase 1 Centerpiece: Semi greets & hops excitedly */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: semiExitOp,
        }}
      >
        <div style={{ translate: `0px ${semiPeekY}px` }}>
          <CharacterBounce hopAtSec={1.1} hopHeightPx={68}>
            <Img
              src={staticFile("assets/mascot/semi_greeting.png")}
              style={{ width: 410, height: 660, objectFit: "contain" }}
            />
          </CharacterBounce>
        </div>

        <KineticPop
          delaySec={0.55}
          durationSec={0.35}
          fromY={24}
          fromScale={0.92}
          style={{ marginTop: 18 }}
        >
          <div
            style={{
              padding: "16px 36px",
              borderRadius: 999,
              background: COLORS.white,
              fontFamily: FONTS.display,
              fontSize: 40,
              fontWeight: 800,
              color: COLORS.primaryDark,
              letterSpacing: "-0.02em",
            }}
          >
            Halo, Bubakan!
          </div>
        </KineticPop>
      </div>

      {/* Phase 2: Circular Cream Iris Reveal -> Giant Kinetic Brand Reveal */}
      <AbsoluteFill
        style={{
          background: COLORS.cream,
          clipPath: `circle(${irisRadius.toFixed(2)}% at 50% 52%)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "108px 72px",
        }}
      >
        {/* Official Logo Badge */}
        <KineticPop delaySec={2.35} durationSec={0.42} fromY={24} fromScale={0.9}>
          <div
            style={{
              width: 146,
              height: 146,
              borderRadius: 36,
              background: COLORS.white,
              border: `2px solid ${COLORS.borderSoft}`,
              boxShadow: "0 18px 40px rgba(24, 51, 30, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 42,
            }}
          >
            <Img
              src={staticFile("assets/mascot/brand_logo_bubakan_green.png")}
              style={{ width: 108, height: 108, objectFit: "contain" }}
            />
          </div>
        </KineticPop>

        {/* Massive Duolingo/Apple-scale Kinetic Wordmark */}
        <div style={{ textAlign: "center" }}>
          <KineticLine
            delaySec={2.52}
            durationSec={0.38}
            style={{
              fontFamily: FONTS.display,
              fontSize: 132,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.045em",
              color: COLORS.forestInk,
            }}
          >
            Bubakan
          </KineticLine>
          <KineticLine
            delaySec={2.74}
            durationSec={0.4}
            style={{
              fontFamily: FONTS.display,
              fontSize: 142,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.045em",
              color: COLORS.vividGreen,
            }}
          >
            Green.
          </KineticLine>
        </div>

        {/* Crisp short commercial tagline (PDF Page 1 distilled to punchy ad copy) */}
        <KineticPop
          delaySec={3.18}
          durationSec={0.42}
          fromY={24}
          fromScale={0.95}
          style={{ marginTop: 38, textAlign: "center", maxWidth: 820 }}
        >
          <div
            style={{
              fontFamily: FONTS.body,
              fontSize: 40,
              fontWeight: 700,
              lineHeight: 1.3,
              color: COLORS.textSecondary,
            }}
          >
            Edukasi Tanaman & Kebun Warga
            <br />
            <span style={{ color: COLORS.forestInk }}>dalam Satu Sentuhan.</span>
          </div>
        </KineticPop>

        {/* Semi Flower peeking cheerfully at bottom */}
        <KineticPop
          delaySec={3.4}
          durationSec={0.48}
          fromY={120}
          fromScale={0.92}
          curve="springPlayful"
          style={{
            position: "absolute",
            bottom: 84,
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <CharacterBounce hopAtSec={4.1} hopHeightPx={28}>
            <Img
              src={staticFile("assets/mascot/semi_flower.png")}
              style={{ width: 224, height: 266, objectFit: "contain" }}
            />
          </CharacterBounce>
        </KineticPop>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
