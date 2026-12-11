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
  TouchCursor,
} from "../components/KineticPrimitives";

/**
 * Scene 8 (0:48.2 – 0:53.9): Responsive Website Combo -> Circular Iris to Offline-Ready Toggle Switch!
 */
export const Ad08WebOffline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle dynamic scale-glide on responsive web combo
  const webScale = interpolate(frame, [0.2 * fps, 2.8 * fps], [0.95, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeOut,
    output: "perceptual-scale",
  });

  // At t=2.75s, circular iris burst switches to Vibrant Green "Tanpa Sinyal? Tetap Jalan."
  const offlineStart = 2.75;
  const offlineRadius = interpolate(frame, [offlineStart * fps, (offlineStart + 0.48) * fps], [0, 145], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeInOut,
  });

  // Giant tactile toggle switch physically flips ON at t=4.25s!
  const toggleSec = 4.25;
  const toggleF = toggleSec * fps;
  const knobX = interpolate(frame, [toggleF, toggleF + 14], [0, 140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.springCrisp,
  });
  const isOfflineOn = frame >= toggleF + 6;

  return (
    <AbsoluteFill style={{ background: COLORS.warmCream, overflow: "hidden" }}>
      {/* Synced SFX */}
      <SfxCue file="sfx/whoosh.wav" atSec={0.05} volume={0.65} />
      <SfxCue file="sfx/pop_soft.wav" atSec={0.5} volume={0.6} />
      <SfxCue file="sfx/whoosh.wav" atSec={offlineStart} volume={0.72} />
      <SfxCue file="sfx/switch.wav" atSec={toggleSec} volume={0.85} />
      <SfxCue file="sfx/ding.wav" atSec={toggleSec + 0.15} volume={0.62} />

      {/* BEAT A (0 – 2.8s): Responsive Web Portal Everywhere */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "140px 56px 110px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          textAlign: "center",
        }}
      >
        <div>
          <KineticLine
            delaySec={0.1}
            durationSec={0.34}
            style={{
              fontFamily: FONTS.display,
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.032em",
              color: COLORS.forestInk,
            }}
          >
            Hadir di Web
          </KineticLine>
          <KineticLine
            delaySec={0.26}
            durationSec={0.34}
            style={{
              fontFamily: FONTS.display,
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.032em",
              color: COLORS.vividGreen,
            }}
          >
            & Ponsel Warga.
          </KineticLine>
        </div>

        <KineticPop delaySec={0.32} durationSec={0.48} fromY={52} fromScale={0.93} curve="easeSheet">
          <div style={{ scale: webScale }}>
            <Img
              src={staticFile("assets/web/mockup-web-responsive-combo.png")}
              style={{ width: 970, height: 600, objectFit: "contain" }}
            />
          </div>
        </KineticPop>

        <KineticPop delaySec={0.58} durationSec={0.36} fromY={20} fromScale={0.95}>
          <div
            style={{
              padding: "20px 38px",
              borderRadius: 999,
              background: COLORS.white,
              border: `2px solid ${COLORS.borderSoft}`,
              fontFamily: FONTS.display,
              fontSize: 34,
              fontWeight: 800,
              color: COLORS.primaryDark,
            }}
          >
            bubakan-green.web.app
          </div>
        </KineticPop>
      </div>

      {/* BEAT B (2.75s – 6.0s): Vibrant Green Offline-First Toggle Demo */}
      <AbsoluteFill
        style={{
          background: COLORS.vividGreen,
          clipPath: `circle(${offlineRadius.toFixed(2)}% at 50% 50%)`,
          padding: "150px 72px 120px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          textAlign: "center",
          zIndex: 15,
        }}
      >
        <div>
          <KineticLine
            delaySec={offlineStart + 0.25}
            durationSec={0.34}
            style={{
              fontFamily: FONTS.display,
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: COLORS.white,
            }}
          >
            Tanpa Sinyal?
          </KineticLine>
          <KineticLine
            delaySec={offlineStart + 0.42}
            durationSec={0.34}
            style={{
              fontFamily: FONTS.display,
              fontSize: 88,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: COLORS.sunnyGold,
            }}
          >
            Tetap Jalan!
          </KineticLine>
        </div>

        {/* Semi reacting when Offline Mode switches ON! */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 460,
              height: 460,
              borderRadius: 999,
              background: "rgba(255, 255, 255, 0.13)",
              pointerEvents: "none",
            }}
          />
          <CharacterBounce hopAtSec={toggleSec + 0.12} hopHeightPx={46}>
            <Img
              src={staticFile(
                isOfflineOn
                  ? "assets/mascot/semi_cta_process.png"
                  : "assets/mascot/semi_warning.png",
              )}
              style={{ width: 380, height: 540, objectFit: "contain" }}
            />
          </CharacterBounce>
        </div>

        {/* Giant Tactile Offline Toggle Pill */}
        <KineticPop delaySec={offlineStart + 0.55} durationSec={0.42} fromY={34} fromScale={0.93}>
          <div
            style={{
              padding: "28px 42px",
              borderRadius: 40,
              background: COLORS.white,
              boxShadow: "0 24px 56px rgba(15, 50, 18, 0.2)",
              display: "flex",
              alignItems: "center",
              gap: 32,
            }}
          >
            {/* Switch Track */}
            <div
              style={{
                width: 248,
                height: 108,
                borderRadius: 999,
                padding: 12,
                background: isOfflineOn ? COLORS.vividGreen : "#D9E5D5",
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 999,
                  background: COLORS.white,
                  boxShadow: "0 6px 16px rgba(0, 0, 0, 0.16)",
                  translate: `${knobX}px 0px`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONTS.display,
                  fontSize: 38,
                  fontWeight: 800,
                  color: isOfflineOn ? COLORS.vividGreen : COLORS.textSecondary,
                }}
              >
                {isOfflineOn ? "✓" : "✕"}
              </div>
            </div>

            <div style={{ textAlign: "left", minWidth: 340 }}>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 38,
                  fontWeight: 800,
                  color: COLORS.forestInk,
                }}
              >
                {isOfflineOn ? "Siap Offline" : "Sinyal Lemah"}
              </div>
              <div
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 25,
                  fontWeight: 600,
                  color: COLORS.textSecondary,
                  marginTop: 4,
                }}
              >
                Gratis & tanpa iklan
              </div>
            </div>
          </div>
        </KineticPop>

        <TouchCursor
          fromX={640}
          fromY={1840}
          toX={354}
          toY={1718}
          moveStartSec={3.65}
          tapAtSec={toggleSec}
          exitAtSec={5.4}
          ringColor={COLORS.sunnyGold}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
