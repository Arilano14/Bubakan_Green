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
  KineticLine,
  KineticPop,
  SfxCue,
  TouchCursor,
} from "../components/KineticPrimitives";

/**
 * Scene 2 (0:05.8 – 0:11.0): Apple-Style Kinetic Type Hook + Interactive Home Phone Tap
 * Bold words + circular plant cutouts slam in sync on Deep Forest -> flips to Cream with physical tap on "Mulai Jelajah".
 */
export const Ad02KineticHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // At t=2.35s, crisp horizontal wipe shifts from Deep Forest Hook to Warm Cream App Reveal
  const revealX = interpolate(frame, [2.35 * fps, 2.75 * fps], [1080, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeInOut,
  });

  // Physical phone zoom punch when user taps "Mulai Jelajah" at t=4.25s
  const tapSec = 4.25;
  const tapF = tapSec * fps;
  const phoneScale = interpolate(
    frame,
    [tapF - 4, tapF, tapF + 7, tapF + 24],
    [1, 0.975, 0.975, 1.045],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CURVES.easeOut,
      output: "perceptual-scale",
    },
  );

  return (
    <AbsoluteFill style={{ background: COLORS.forestDeep, overflow: "hidden" }}>
      {/* Tactile SFX synced to kinetic word beats & tap */}
      <SfxCue file="sfx/kinetic_thump.wav" atSec={0.14} volume={0.68} />
      <SfxCue file="sfx/pop_soft.wav" atSec={0.42} volume={0.65} />
      <SfxCue file="sfx/kinetic_thump.wav" atSec={0.68} volume={0.68} />
      <SfxCue file="sfx/pop_bright.wav" atSec={0.96} volume={0.65} />
      <SfxCue file="sfx/kinetic_thump.wav" atSec={1.24} volume={0.72} />
      <SfxCue file="sfx/whip.wav" atSec={2.35} volume={0.7} />
      <SfxCue file="sfx/pop_soft.wav" atSec={2.85} volume={0.62} />
      <SfxCue file="sfx/mouse-click.wav" atSec={tapSec} volume={0.85} />

      {/* PART A (0 - 2.4s): Apple-style Kinetic Wordplay with inline real botanical photos */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "140px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <KineticLine
            delaySec={0.1}
            durationSec={0.34}
            style={{
              fontFamily: FONTS.display,
              fontSize: 112,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              color: COLORS.white,
            }}
          >
            Kenal
          </KineticLine>
          <KineticPop delaySec={0.38} durationSec={0.34} fromScale={0.88} fromRotateDeg={-12}>
            <div
              style={{
                width: 132,
                height: 132,
                borderRadius: 999,
                overflow: "hidden",
                border: `5px solid ${COLORS.sunnyGold}`,
              }}
            >
              <Img
                src={staticFile("assets/plants/plant_cabai.webp")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </KineticPop>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <KineticPop delaySec={0.62} durationSec={0.34} fromScale={0.88} fromRotateDeg={10}>
            <div
              style={{
                width: 132,
                height: 132,
                borderRadius: 34,
                overflow: "hidden",
                border: `5px solid ${COLORS.primaryLight}`,
              }}
            >
              <Img
                src={staticFile("assets/plants/plant_jahe.webp")}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </KineticPop>
          <KineticLine
            delaySec={0.64}
            durationSec={0.34}
            style={{
              fontFamily: FONTS.display,
              fontSize: 108,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              color: COLORS.primaryLight,
            }}
          >
            tanaman
          </KineticLine>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <KineticLine
            delaySec={1.18}
            durationSec={0.36}
            style={{
              fontFamily: FONTS.display,
              fontSize: 104,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              color: COLORS.sunnyGold,
            }}
          >
            di sekitarmu?
          </KineticLine>
        </div>

        {/* 3 SDG impact badges popping briefly below like commercial proof stamps */}
        <div style={{ display: "flex", gap: 16, marginTop: 42 }}>
          {[
            { t: "Lingkungan Hijau", bg: "rgba(168,211,145,0.2)", fg: "#C6F3B4" },
            { t: "Pangan Mandiri", bg: "rgba(255,200,0,0.2)", fg: "#FFE27A" },
            { t: "Herbal TOGA", bg: "rgba(20,163,149,0.25)", fg: "#99F6E4" },
          ].map((b, i) => (
            <KineticPop
              key={b.t}
              delaySec={1.45 + i * 0.1}
              durationSec={0.32}
              fromY={20}
              fromScale={0.92}
            >
              <div
                style={{
                  padding: "14px 24px",
                  borderRadius: 999,
                  background: b.bg,
                  fontFamily: FONTS.body,
                  fontSize: 25,
                  fontWeight: 700,
                  color: b.fg,
                }}
              >
                {b.t}
              </div>
            </KineticPop>
          ))}
        </div>
      </div>

      {/* PART B (2.35s - 5.5s): Crisp Cream Slide-In with Live Home Screen + Tactile Cursor Tap */}
      <AbsoluteFill
        style={{
          background: COLORS.cream,
          translate: `${revealX}px 0px`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "120px 72px 80px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <KineticLine
            delaySec={2.62}
            durationSec={0.36}
            style={{
              fontFamily: FONTS.display,
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.032em",
              color: COLORS.forestInk,
            }}
          >
            Semua ada di
          </KineticLine>
          <KineticLine
            delaySec={2.8}
            durationSec={0.38}
            style={{
              fontFamily: FONTS.display,
              fontSize: 80,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.032em",
              color: COLORS.vividGreen,
            }}
          >
            genggamanmu.
          </KineticLine>
        </div>

        {/* Interactive Phone Mockup */}
        <KineticPop
          delaySec={2.85}
          durationSec={0.5}
          fromY={90}
          fromScale={0.92}
          curve="easeSheet"
          style={{ marginTop: 48 }}
        >
          <div style={{ scale: phoneScale }}>
            <Img
              src={staticFile("assets/app/mockup-app-home.png")}
              style={{ width: 590, height: 1248, objectFit: "contain" }}
            />
          </div>
        </KineticPop>

        {/* Tactile Apple-style cursor gliding cleanly onto the yellow "Mulai Jelajah" button */}
        <TouchCursor
          fromX={790}
          fromY={1260}
          toX={440}
          toY={684}
          moveStartSec={3.45}
          tapAtSec={tapSec}
          exitAtSec={5.2}
          ringColor={COLORS.sunnyGold}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
