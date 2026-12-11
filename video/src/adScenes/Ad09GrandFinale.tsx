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

const FLASH_WORDS = [
  { word: "Jelajahi.", bg: COLORS.forestDeep, fg: COLORS.white, from: 0, to: 0.44 },
  { word: "Pelajari.", bg: COLORS.sunnyGold, fg: COLORS.forestInk, from: 0.44, to: 0.88 },
  { word: "Lestarikan.", bg: COLORS.vividGreen, fg: COLORS.white, from: 0.88, to: 1.32 },
] as const;

/**
 * Scene 9 (0:53.9 – 1:00.0): Rapid 3-Word Apple Kinetic Flash -> Cinematic Closing QR Finale (PDF Page 8)
 */
export const Ad09GrandFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const finaleSec = 1.32;
  const finaleRadius = interpolate(frame, [finaleSec * fps, (finaleSec + 0.48) * fps], [0, 145], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeInOut,
  });

  const bgZoom = interpolate(frame, [finaleSec * fps, durationInFrames], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.linear,
    output: "perceptual-scale",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.forestDeep, overflow: "hidden" }}>
      {/* Rapid kinetic word slams + triumphant closing chime */}
      <SfxCue file="sfx/kinetic_thump.wav" atSec={0.02} volume={0.75} />
      <SfxCue file="sfx/kinetic_thump.wav" atSec={0.44} volume={0.78} />
      <SfxCue file="sfx/kinetic_thump.wav" atSec={0.88} volume={0.82} />
      <SfxCue file="sfx/whoosh.wav" atSec={finaleSec} volume={0.74} />
      <SfxCue file="sfx/pop_bright.wav" atSec={finaleSec + 0.45} volume={0.72} />
      <SfxCue file="sfx/triumph_chord.wav" atSec={finaleSec + 0.72} volume={0.78} />

      {/* Rapid 3-Word Apple-Style Kinetic Cut Montage (0 – 1.32s) */}
      {FLASH_WORDS.map((item) => {
        if (t < item.from || t >= item.to + 0.25) return null;
        const localSc = interpolate(frame, [item.from * fps, (item.from + 0.22) * fps], [0.9, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: CURVES.springCrisp,
          output: "perceptual-scale",
        });
        return (
          <AbsoluteFill
            key={item.word}
            style={{
              background: item.bg,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 138,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: item.fg,
                scale: localSc,
              }}
            >
              {item.word}
            </div>
          </AbsoluteFill>
        );
      })}

      {/* Finale Burst: Lush Bubakan Garden Hero + Scannable QR + Semi Pointing */}
      <AbsoluteFill
        style={{
          clipPath: `circle(${finaleRadius.toFixed(2)}% at 50% 50%)`,
          overflow: "hidden",
          zIndex: 10,
        }}
      >
        <Img
          src={staticFile("assets/lahan/lahan_kelurahan_urban_1.webp")}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            scale: bgZoom,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(175deg, rgba(16, 42, 22, 0.80) 0%, rgba(20, 50, 27, 0.88) 54%, rgba(13, 33, 17, 0.96) 100%)",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: "130px 72px 104px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            textAlign: "center",
          }}
        >
          {/* Official Campaign Headline from PDF Page 8 */}
          <div>
            <KineticLine
              delaySec={finaleSec + 0.16}
              durationSec={0.38}
              style={{
                fontFamily: FONTS.display,
                fontSize: 84,
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: COLORS.white,
              }}
            >
              AYO WUJUDKAN
            </KineticLine>
            <KineticLine
              delaySec={finaleSec + 0.3}
              durationSec={0.38}
              style={{
                fontFamily: FONTS.display,
                fontSize: 88,
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                color: COLORS.sunnyGold,
              }}
            >
              BUBAKAN YANG HIJAU
            </KineticLine>
          </div>

          {/* Center Scannable QR Card + Semi Pointing Right Into It */}
          <div
            style={{
              position: "relative",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <KineticPop
              delaySec={finaleSec + 0.4}
              durationSec={0.48}
              fromY={48}
              fromScale={0.92}
              curve="springCrisp"
            >
              <div
                style={{
                  width: 586,
                  padding: "34px 36px 32px",
                  borderRadius: 42,
                  background: COLORS.white,
                  boxShadow: "0 30px 70px rgba(0, 0, 0, 0.34)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 24,
                }}
              >
                <div
                  style={{
                    width: 440,
                    height: 440,
                    padding: 18,
                    borderRadius: 28,
                    background: COLORS.cream,
                    border: `2px solid ${COLORS.borderSoft}`,
                  }}
                >
                  <Img
                    src={staticFile("assets/qr/qr_bubakan_web.png")}
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </div>

                <div
                  style={{
                    padding: "16px 30px",
                    borderRadius: 999,
                    background: COLORS.vividGreen,
                    fontFamily: FONTS.display,
                    fontSize: 25,
                    fontWeight: 800,
                    color: COLORS.white,
                    letterSpacing: "0.02em",
                    whiteSpace: "nowrap",
                  }}
                >
                  SCAN · BUBAKAN-GREEN.WEB.APP
                </div>
              </div>
            </KineticPop>

            <KineticPop
              delaySec={finaleSec + 0.65}
              durationSec={0.46}
              fromX={40}
              fromY={30}
              fromScale={0.9}
              curve="springPlayful"
              style={{ position: "absolute", right: -42, bottom: -32 }}
            >
              <CharacterBounce hopAtSec={finaleSec + 1.25} hopHeightPx={32}>
                <Img
                  src={staticFile("assets/mascot/semi_pointing.png")}
                  style={{
                    width: 224,
                    height: 334,
                    objectFit: "contain",
                    transform: "scaleX(-1)",
                  }}
                />
              </CharacterBounce>
            </KineticPop>
          </div>

          {/* Clean Minimal Institutional Lockup */}
          <KineticPop delaySec={finaleSec + 0.72} durationSec={0.4} fromY={20} fromScale={0.96}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 30px",
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.12)",
                border: "1.5px solid rgba(255, 255, 255, 0.24)",
              }}
            >
              <Img
                src={staticFile("assets/mascot/brand_logo_bubakan_green.png")}
                style={{ width: 54, height: 54, objectFit: "contain" }}
              />
              <span
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 27,
                  fontWeight: 700,
                  color: COLORS.white,
                }}
              >
                Kelurahan Bubakan · KKN GIAT 17 UNNES
              </span>
            </div>
          </KineticPop>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
