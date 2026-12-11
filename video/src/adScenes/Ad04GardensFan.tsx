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
  TabularCounter,
  TouchCursor,
} from "../components/KineticPrimitives";

/**
 * Scene 4 (0:18.1 – 0:25.6): Bold Sunny Gold Kinetic Counter -> 6 Gardens Fan-Out & Google Maps Tap
 */
export const Ad04GardensFan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // At t=2.15s, Sunny Gold punch cuts cleanly via circular iris into Cream Garden Stage
  const stageRadius = interpolate(frame, [2.1 * fps, 2.6 * fps], [0, 145], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeInOut,
  });

  // Real garden photos fan out playfully behind the phone at t=3.3s
  const fanProgress = interpolate(frame, [3.25 * fps, 3.85 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.springCrisp,
  });

  const tapGpsSec = 6.15;
  const tapF = tapGpsSec * fps;
  const gpsBtnScale = interpolate(
    frame,
    [tapF - 3, tapF, tapF + 6, tapF + 14],
    [1, 0.93, 0.93, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CURVES.easeOut,
      output: "perceptual-scale",
    },
  );
  const gpsConfirmed = frame >= tapF + 8;

  return (
    <AbsoluteFill style={{ background: COLORS.sunnyGold, overflow: "hidden" }}>
      {/* Tactile SFX */}
      <SfxCue file="sfx/kinetic_thump.wav" atSec={0.12} volume={0.72} />
      <SfxCue file="sfx/pop_soft.wav" atSec={0.88} volume={0.68} />
      <SfxCue file="sfx/pop_bright.wav" atSec={1.25} volume={0.68} />
      <SfxCue file="sfx/whoosh.wav" atSec={2.1} volume={0.7} />
      <SfxCue file="sfx/page-turn.wav" atSec={3.25} volume={0.7} />
      <SfxCue file="sfx/pop_soft.wav" atSec={3.5} volume={0.55} />
      <SfxCue file="sfx/mouse-click.wav" atSec={tapGpsSec} volume={0.85} />
      <SfxCue file="sfx/ding.wav" atSec={tapGpsSec + 0.14} volume={0.6} />

      {/* BEAT 1 (0 – 2.2s): High-Energy Sunny Gold Stat Slam */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "140px 72px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <KineticPop delaySec={0.08} durationSec={0.42} fromY={30} fromScale={0.9}>
          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: 230,
              fontWeight: 800,
              lineHeight: 0.9,
              letterSpacing: "-0.05em",
              color: COLORS.forestInk,
            }}
          >
            <TabularCounter target={6} delaySec={0.12} durationSec={0.65} />
          </div>
        </KineticPop>

        <KineticLine
          delaySec={0.35}
          durationSec={0.34}
          style={{
            fontFamily: FONTS.display,
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
            color: COLORS.forestInk,
          }}
        >
          Kebun Warga
        </KineticLine>

        <div style={{ display: "flex", gap: 22, marginTop: 48 }}>
          <KineticPop delaySec={0.85} durationSec={0.36} fromY={24} fromScale={0.92}>
            <div
              style={{
                padding: "20px 36px",
                borderRadius: 999,
                background: COLORS.forestInk,
                fontFamily: FONTS.display,
                fontSize: 34,
                fontWeight: 800,
                color: COLORS.white,
              }}
            >
              3 Urban Farming
            </div>
          </KineticPop>

          <KineticPop delaySec={1.2} durationSec={0.36} fromY={24} fromScale={0.92}>
            <div
              style={{
                padding: "20px 36px",
                borderRadius: 999,
                background: COLORS.white,
                fontFamily: FONTS.display,
                fontSize: 34,
                fontWeight: 800,
                color: COLORS.primaryDark,
              }}
            >
              3 Taman Toga
            </div>
          </KineticPop>
        </div>
      </div>

      {/* BEAT 2 (2.1s – 7.8s): Cream Stage with Phone + Real Garden Photo Cards Fanning Out */}
      <AbsoluteFill
        style={{
          background: COLORS.cream,
          clipPath: `circle(${stageRadius.toFixed(2)}% at 50% 50%)`,
          padding: "118px 64px 90px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <KineticLine
            delaySec={2.45}
            durationSec={0.36}
            style={{
              fontFamily: FONTS.display,
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: COLORS.forestInk,
            }}
          >
            Jelajah Kebun
          </KineticLine>
          <KineticLine
            delaySec={2.6}
            durationSec={0.36}
            style={{
              fontFamily: FONTS.display,
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: COLORS.vividGreen,
            }}
          >
            Antar-RW Bubakan.
          </KineticLine>
        </div>

        {/* Center Interactive Stage: Phone flanked by fanning authentic garden photos */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 1060,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Left Fanned Garden Card: RW 01 Taman Toga */}
          <div
            style={{
              position: "absolute",
              left: -26,
              top: 215,
              width: 266,
              padding: 12,
              borderRadius: 26,
              background: COLORS.white,
              border: `2px solid ${COLORS.borderSoft}`,
              boxShadow: "0 18px 40px rgba(24, 51, 30, 0.14)",
              translate: `${(1 - fanProgress) * 190}px ${(1 - fanProgress) * 40}px`,
              rotate: `${-7 * fanProgress}deg`,
              opacity: fanProgress,
              zIndex: 1,
            }}
          >
            <Img
              src={staticFile("assets/lahan/lahan_rw1_toga_1.webp")}
              style={{ width: "100%", height: 196, objectFit: "cover", borderRadius: 16 }}
            />
            <div style={{ marginTop: 10, fontFamily: FONTS.display, fontSize: 20, fontWeight: 800, color: COLORS.forestInk, textAlign: "left" }}>
              Taman Toga RW 01
            </div>
          </div>

          {/* Right Fanned Garden Card: RW 03 Taman Toga */}
          <div
            style={{
              position: "absolute",
              right: -26,
              bottom: 195,
              width: 266,
              padding: 12,
              borderRadius: 26,
              background: COLORS.white,
              border: `2px solid ${COLORS.borderSoft}`,
              boxShadow: "0 18px 40px rgba(24, 51, 30, 0.14)",
              translate: `${-(1 - fanProgress) * 190}px ${-(1 - fanProgress) * 40}px`,
              rotate: `${7 * fanProgress}deg`,
              opacity: fanProgress,
              zIndex: 1,
            }}
          >
            <Img
              src={staticFile("assets/lahan/lahan_rw3_toga_1.webp")}
              style={{ width: "100%", height: 196, objectFit: "cover", borderRadius: 16 }}
            />
            <div style={{ marginTop: 10, fontFamily: FONTS.display, fontSize: 20, fontWeight: 800, color: COLORS.forestInk, textAlign: "right" }}>
              Taman Toga RW 03
            </div>
          </div>

          {/* Center Phone */}
          <KineticPop
            delaySec={2.65}
            durationSec={0.48}
            fromY={60}
            fromScale={0.93}
            fromRotateDeg={-3}
            curve="easeSheet"
            style={{ zIndex: 3 }}
          >
            <Img
              src={staticFile("assets/app/mockup-app-location.png")}
              style={{ width: 462, height: 978, objectFit: "contain" }}
            />
          </KineticPop>

          {/* Green Robo Helper peeking cleanly top-right */}
          <KineticPop
            delaySec={3.65}
            durationSec={0.4}
            fromY={24}
            fromScale={0.9}
            curve="springPlayful"
            style={{ position: "absolute", right: 16, top: 44, zIndex: 4 }}
          >
            <Img
              src={staticFile("assets/mascot/side_mascot_green_robo.png")}
              style={{ width: 160, height: 210, objectFit: "contain" }}
            />
          </KineticPop>
        </div>

        {/* Bottom Tactile GPS Route Button getting tapped */}
        <KineticPop delaySec={4.1} durationSec={0.4} fromY={30} fromScale={0.94} style={{ width: "100%" }}>
          <div
            style={{
              width: "100%",
              padding: "26px 36px",
              borderRadius: 28,
              background: gpsConfirmed ? COLORS.vividGreen : COLORS.forestDeep,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
              scale: gpsBtnScale,
            }}
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z"
                fill={COLORS.sunnyGold}
              />
              <circle cx="12" cy="9" r="2.8" fill={COLORS.forestDeep} />
            </svg>
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 34,
                fontWeight: 800,
                color: COLORS.white,
              }}
            >
              {gpsConfirmed ? "Rute Google Maps Terbuka ✓" : "Buka Rute di Google Maps"}
            </span>
          </div>
        </KineticPop>

        <TouchCursor
          fromX={780}
          fromY={1320}
          toX={540}
          toY={1782}
          moveStartSec={5.4}
          tapAtSec={tapGpsSec}
          exitAtSec={7.3}
          ringColor={COLORS.sunnyGold}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
