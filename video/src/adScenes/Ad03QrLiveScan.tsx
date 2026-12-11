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
} from "../components/KineticPrimitives";

/**
 * Scene 3 (0:11.0 – 0:18.1): Live Phygital QR Camera Scanner -> Instant App & Web Morph
 * Viewfinder locks onto physical Cabai QR tag -> camera flash & lock chime -> morphs into live App & Web preview!
 */
export const Ad03QrLiveScan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lockSec = 2.15;
  const lockF = lockSec * fps;
  const morphStart = 2.75 * fps;
  const morphEnd = 3.35 * fps;

  // Viewfinder brackets snap tight onto QR tag at lockSec
  const bracketScale = interpolate(
    frame,
    [0.3 * fps, lockF - 0.15 * fps, lockF, lockF + 0.18 * fps],
    [1.22, 1.12, 0.96, 1.0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CURVES.springCrisp,
      output: "perceptual-scale",
    },
  );
  const bracketColor = frame >= lockF ? "#4ADE80" : "#FFFFFF";

  // Smooth laser sweep inside QR frame before lock
  const laserY = interpolate(frame, [0.4 * fps, lockF], [36, 384], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeInOut,
  });
  const laserOp = interpolate(frame, [0.4 * fps, 0.65 * fps, lockF - 4, lockF], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Brief clean camera flash on lock
  const flashOp = interpolate(frame, [lockF, lockF + 4, lockF + 16], [0, 0.42, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Morph transition from Camera Scanner view -> Clean Result Stage
  const resultSlideY = interpolate(frame, [morphStart, morphEnd], [1920, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeSheet,
  });

  return (
    <AbsoluteFill style={{ background: "#0F2414", overflow: "hidden" }}>
      {/* Synced SFX: shutter + lock beep + detail pop + web switch */}
      <SfxCue file="sfx/whoosh.wav" atSec={0.05} volume={0.65} />
      <SfxCue file="sfx/shutter-modern.wav" atSec={lockSec - 0.04} volume={0.75} />
      <SfxCue file="sfx/qr_lock.wav" atSec={lockSec + 0.06} volume={0.8} />
      <SfxCue file="sfx/whoosh.wav" atSec={2.75} volume={0.65} />
      <SfxCue file="sfx/pop_bright.wav" atSec={3.45} volume={0.7} />
      <SfxCue file="sfx/switch.wav" atSec={4.55} volume={0.7} />

      {/* PHASE 1 (0 – 2.8s): Full-Bleed Live Camera Viewfinder over Real Garden Cabai Photo */}
      <AbsoluteFill>
        <Img
          src={staticFile("assets/plants/plant_cabai.webp")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "blur(8px) brightness(0.48)",
            scale: interpolate(frame, [0, 3 * fps], [1.08, 1.0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: CURVES.easeOut,
              output: "perceptual-scale",
            }),
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: "150px 72px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <KineticLine
              delaySec={0.12}
              durationSec={0.34}
              style={{
                fontFamily: FONTS.display,
                fontSize: 82,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: COLORS.white,
              }}
            >
              Pindai Label QR
            </KineticLine>
            <KineticLine
              delaySec={0.28}
              durationSec={0.34}
              style={{
                fontFamily: FONTS.display,
                fontSize: 82,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: COLORS.sunnyGold,
              }}
            >
              langsung di kebun.
            </KineticLine>
          </div>

          {/* Physical QR Card inside Animated Corner Scanner Brackets */}
          <div
            style={{
              position: "relative",
              width: 520,
              height: 520,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* 4 Corner Viewfinder Brackets */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                scale: bracketScale,
              }}
            >
              {[
                { top: 0, left: 0, borderTop: `9px solid ${bracketColor}`, borderLeft: `9px solid ${bracketColor}`, borderTopLeftRadius: 34 },
                { top: 0, right: 0, borderTop: `9px solid ${bracketColor}`, borderRight: `9px solid ${bracketColor}`, borderTopRightRadius: 34 },
                { bottom: 0, left: 0, borderBottom: `9px solid ${bracketColor}`, borderLeft: `9px solid ${bracketColor}`, borderBottomLeftRadius: 34 },
                { bottom: 0, right: 0, borderBottom: `9px solid ${bracketColor}`, borderRight: `9px solid ${bracketColor}`, borderBottomRightRadius: 34 },
              ].map((st, idx) => (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    width: 82,
                    height: 82,
                    ...st,
                  }}
                />
              ))}
            </div>

            {/* White QR Label Tag */}
            <div
              style={{
                position: "relative",
                width: 420,
                height: 420,
                padding: 28,
                borderRadius: 34,
                background: COLORS.white,
                boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)",
                overflow: "hidden",
              }}
            >
              <Img
                src={staticFile("assets/qr/qr_plant_cabai.png")}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
              {/* Scan beam */}
              <div
                style={{
                  position: "absolute",
                  left: 16,
                  right: 16,
                  top: 0,
                  height: 6,
                  borderRadius: 999,
                  background: "#4ADE80",
                  translate: `0px ${laserY}px`,
                  opacity: laserOp,
                }}
              />
            </div>
          </div>

          {/* Lock Status Pill */}
          <div
            style={{
              padding: "18px 36px",
              borderRadius: 999,
              background: frame >= lockF ? COLORS.vividGreen : "rgba(255,255,255,0.16)",
              border: "2px solid rgba(255,255,255,0.3)",
              fontFamily: FONTS.display,
              fontSize: 32,
              fontWeight: 800,
              color: COLORS.white,
            }}
          >
            {frame >= lockF ? "✓ Cabai Ditemukan!" : "Memindai kode tanaman..."}
          </div>
        </div>

        {/* Camera Lock Flash */}
        <AbsoluteFill style={{ background: COLORS.white, opacity: flashOp, pointerEvents: "none" }} />
      </AbsoluteFill>

      {/* PHASE 2 (2.75s – 7.5s): Seamless Result Sheet — Instant App + Web Browser Card */}
      <AbsoluteFill
        style={{
          background: COLORS.cream,
          translate: `0px ${resultSlideY}px`,
          padding: "120px 64px 90px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <KineticLine
            delaySec={3.1}
            durationSec={0.36}
            style={{
              fontFamily: FONTS.display,
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: COLORS.forestInk,
            }}
          >
            Langsung terbuka
          </KineticLine>
          <KineticLine
            delaySec={3.26}
            durationSec={0.36}
            style={{
              fontFamily: FONTS.display,
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: COLORS.vividGreen,
            }}
          >
            di App & Browser.
          </KineticLine>
        </div>

        {/* Layered App Phone + Floating Web QR Card */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 1120,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <KineticPop
            delaySec={3.35}
            durationSec={0.48}
            fromY={60}
            fromX={-30}
            fromScale={0.93}
            curve="easeSheet"
            style={{ position: "absolute", left: 20, top: 20 }}
          >
            <Img
              src={staticFile("assets/app/mockup-app-plant-detail.png")}
              style={{ width: 510, height: 1078, objectFit: "contain" }}
            />
          </KineticPop>

          {/* Floating Browser Card for visitors without the app */}
          <KineticPop
            delaySec={4.45}
            durationSec={0.48}
            fromY={44}
            fromX={60}
            fromScale={0.92}
            curve="springCrisp"
            style={{
              position: "absolute",
              right: -12,
              bottom: 110,
              width: 560,
              padding: "22px 22px 26px",
              borderRadius: 32,
              background: COLORS.white,
              border: `2.5px solid ${COLORS.sunnyGold}`,
              boxShadow: "0 24px 56px rgba(24, 51, 30, 0.18)",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "8px 18px",
                borderRadius: 999,
                background: COLORS.goldPale,
                fontFamily: FONTS.body,
                fontSize: 22,
                fontWeight: 800,
                color: COLORS.goldInk,
                marginBottom: 14,
              }}
            >
              Belum pasang app? Tetap terbuka!
            </div>
            <Img
              src={staticFile("assets/web/mockup-web-desktop-plant-qr.png")}
              style={{ width: "100%", height: 300, objectFit: "contain" }}
            />
          </KineticPop>
        </div>

        <KineticPop delaySec={4.75} durationSec={0.38} fromY={18} fromScale={0.95}>
          <div
            style={{
              padding: "18px 34px",
              borderRadius: 999,
              background: COLORS.mintBg,
              fontFamily: FONTS.display,
              fontSize: 30,
              fontWeight: 800,
              color: COLORS.primaryDark,
            }}
          >
            Tanpa ribet. Cukup arahkan kamera.
          </div>
        </KineticPop>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
