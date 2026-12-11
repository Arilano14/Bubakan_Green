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
  BotanicalConfetti,
  CharacterBounce,
  KineticLine,
  KineticPop,
  SfxCue,
  TabularCounter,
  TouchCursor,
} from "../components/KineticPrimitives";

const OPTIONS = [
  { key: "A", label: "Bunga mahkota kuning", correct: false },
  { key: "B", label: "Rimpang (akar tinggal)", correct: true },
  { key: "C", label: "Biji buah kering", correct: false },
] as const;

/**
 * Scene 6 (0:33.7 – 0:41.4): Duolingo-Energy Interactive Quiz -> Tactile Tap -> 100 Celebration Burst!
 */
export const Ad06QuizCelebration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tapOptSec = 2.65;
  const tapF = tapOptSec * fps;
  const answered = frame >= tapF + 6;

  // 3D tactile depression on Option B matching Android TactileButton.kt physics
  const optBPressY = interpolate(
    frame,
    [tapF - 3, tapF, tapF + 7, tapF + 14],
    [0, 6, 6, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: CURVES.easeOut },
  );
  const optBScale = interpolate(
    frame,
    [tapF - 3, tapF, tapF + 7, tapF + 15],
    [1, 0.965, 0.965, 1.02],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CURVES.easeOut,
      output: "perceptual-scale",
    },
  );

  // Celebration iris burst at t=3.85s
  const celebSec = 3.85;
  const celebRadius = interpolate(frame, [celebSec * fps, (celebSec + 0.48) * fps], [0, 145], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeInOut,
  });

  // Animated progress bar width via composite scaleX (67% -> 100%)
  const barScaleX = interpolate(frame, [tapF + 6, tapF + 28], [0.67, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeOut,
  });

  return (
    <AbsoluteFill style={{ background: COLORS.mintBg, overflow: "hidden" }}>
      {/* Synced SFX (zero backsound!) */}
      <SfxCue file="sfx/whoosh.wav" atSec={0.05} volume={0.62} />
      <SfxCue file="sfx/pop_soft.wav" atSec={0.65} volume={0.55} />
      <SfxCue file="sfx/pop_soft.wav" atSec={0.82} volume={0.55} />
      <SfxCue file="sfx/pop_soft.wav" atSec={0.99} volume={0.55} />
      <SfxCue file="sfx/mouse-click.wav" atSec={tapOptSec} volume={0.85} />
      <Audio
        src={staticFile("assets/audio/sound_correct.mp3")}
        from={Math.round((tapOptSec + 0.1) * fps)}
        volume={0.6}
      />
      <SfxCue file="sfx/whoosh.wav" atSec={celebSec} volume={0.68} />
      <SfxCue file="sfx/triumph_chord.wav" atSec={celebSec + 0.15} volume={0.78} />

      {/* PHASE 1 (0 – 4.0s): Chunky Duolingo-Style Tactile Quiz Stage */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "130px 68px 100px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <KineticLine
            delaySec={0.1}
            durationSec={0.34}
            style={{
              fontFamily: FONTS.display,
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.032em",
              color: COLORS.forestInk,
            }}
          >
            Belajar Sambil
          </KineticLine>
          <KineticLine
            delaySec={0.25}
            durationSec={0.34}
            style={{
              fontFamily: FONTS.display,
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.032em",
              color: COLORS.vividGreen,
            }}
          >
            Main Kuis Seru!
          </KineticLine>
        </div>

        {/* Interactive Quiz Card */}
        <KineticPop delaySec={0.35} durationSec={0.44} fromY={48} fromScale={0.94} curve="easeSheet">
          <div
            style={{
              padding: "40px 38px 44px",
              borderRadius: 42,
              background: COLORS.white,
              border: `3px solid ${COLORS.borderSoft}`,
              boxShadow: "0 24px 56px rgba(24, 51, 30, 0.09)",
            }}
          >
            {/* Progress Rail */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontFamily: FONTS.body, fontSize: 24, fontWeight: 800, color: COLORS.primaryDark }}>
                KUIS TANAMAN · JAHE
              </span>
              <span style={{ fontFamily: FONTS.body, fontSize: 24, fontWeight: 800, color: COLORS.textSecondary, fontVariantNumeric: "tabular-nums" }}>
                {answered ? "3 / 3" : "2 / 3"}
              </span>
            </div>
            <div
              style={{
                width: "100%",
                height: 16,
                borderRadius: 999,
                background: COLORS.mintBg,
                overflow: "hidden",
                marginBottom: 34,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 999,
                  background: COLORS.vividGreen,
                  transformOrigin: "left center",
                  transform: `scaleX(${barScaleX})`,
                }}
              />
            </div>

            {/* Question */}
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 40,
                fontWeight: 800,
                lineHeight: 1.25,
                color: COLORS.forestInk,
                marginBottom: 34,
              }}
            >
              Bagian Jahe yang jadi minuman herbal hangat adalah?
            </div>

            {/* 3 Chunky Tactile Options with 3D Bottom Rim */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              {OPTIONS.map((opt, idx) => {
                const isWinner = opt.correct && answered;
                const isTarget = opt.correct;
                const rimColor = isWinner ? COLORS.primaryDark : "#D2E2CA";
                const bg = isWinner ? "#E6F7DF" : COLORS.white;
                const borderColor = isWinner ? COLORS.vividGreen : "#D2E2CA";

                return (
                  <KineticPop
                    key={opt.key}
                    delaySec={0.62 + idx * 0.14}
                    durationSec={0.34}
                    fromY={24}
                    fromScale={0.94}
                  >
                    <div
                      style={{
                        position: "relative",
                        paddingBottom: 8,
                        borderRadius: 26,
                        background: rimColor,
                        scale: isTarget ? optBScale : 1,
                      }}
                    >
                      <div
                        style={{
                          padding: "24px 28px",
                          borderRadius: 24,
                          background: bg,
                          border: `3px solid ${borderColor}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 20,
                          translate: isTarget ? `0px ${optBPressY}px` : undefined,
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                          <div
                            style={{
                              width: 58,
                              height: 58,
                              borderRadius: 18,
                              background: isWinner ? COLORS.vividGreen : COLORS.mintBg,
                              color: isWinner ? COLORS.white : COLORS.primaryDark,
                              fontFamily: FONTS.display,
                              fontSize: 28,
                              fontWeight: 800,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            {isWinner ? "✓" : opt.key}
                          </div>
                          <span
                            style={{
                              fontFamily: FONTS.display,
                              fontSize: 31,
                              fontWeight: 700,
                              color: COLORS.forestInk,
                            }}
                          >
                            {opt.label}
                          </span>
                        </div>
                      </div>
                    </div>
                  </KineticPop>
                );
              })}
            </div>
          </div>
        </KineticPop>

        {/* Bottom feedback slot (fixed height reserved to guarantee ZERO layout shift!) */}
        <div
          style={{
            height: 112,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              padding: "22px 42px",
              borderRadius: 999,
              background: COLORS.vividGreen,
              fontFamily: FONTS.display,
              fontSize: 34,
              fontWeight: 800,
              color: COLORS.white,
              opacity: interpolate(frame, [tapF + 6, tapF + 18], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [tapF + 6, tapF + 22], [0.92, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: CURVES.springCrisp,
                output: "perceptual-scale",
              }),
            }}
          >
            Tepat! Rimpang kaya gingerol ✓
          </div>
        </div>
      </div>

      {/* Tactile cursor gliding onto Option B */}
      <TouchCursor
        fromX={760}
        fromY={1540}
        toX={540}
        toY={1122}
        moveStartSec={1.9}
        tapAtSec={tapOptSec}
        exitAtSec={3.65}
        ringColor={COLORS.vividGreen}
      />

      {/* PHASE 2 (3.85s – 8.0s): Joyful Duolingo-Style 100 Celebration Burst + Semi Happy + Botanical Confetti! */}
      <AbsoluteFill
        style={{
          background: COLORS.vividGreen,
          clipPath: `circle(${celebRadius.toFixed(2)}% at 50% 54%)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "120px 72px",
          textAlign: "center",
          zIndex: 20,
        }}
      >
        {/* Subtle joyous celebratory glow behind Semi & score card */}
        <div
          style={{
            position: "absolute",
            width: 860,
            height: 860,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(255, 255, 255, 0.20) 0%, rgba(255, 200, 0, 0.10) 42%, rgba(255, 255, 255, 0) 70%)",
            pointerEvents: "none",
          }}
        />
        <BotanicalConfetti burstAtSec={celebSec + 0.18} originX={540} originY={860} />

        <KineticPop delaySec={celebSec + 0.14} durationSec={0.46} fromY={40} fromScale={0.88} curve="springPlayful">
          <CharacterBounce hopAtSec={celebSec + 0.55} hopHeightPx={56}>
            <Img
              src={staticFile("assets/mascot/semi_happy.png")}
              style={{ width: 340, height: 486, objectFit: "contain" }}
            />
          </CharacterBounce>
        </KineticPop>

        <KineticPop
          delaySec={celebSec + 0.25}
          durationSec={0.45}
          fromY={36}
          fromScale={0.9}
          curve="springPlayful"
          style={{ marginTop: 20 }}
        >
          <div
            style={{
              padding: "36px 68px",
              borderRadius: 44,
              background: COLORS.white,
              boxShadow: "0 28px 64px rgba(15, 50, 18, 0.24)",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.body,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: COLORS.goldInk,
                background: COLORS.goldPale,
                padding: "10px 26px",
                borderRadius: 999,
                display: "inline-block",
              }}
            >
              SKOR SEMPURNA
            </div>

            <div
              style={{
                marginTop: 14,
                fontFamily: FONTS.display,
                fontSize: 168,
                fontWeight: 800,
                lineHeight: 0.96,
                letterSpacing: "-0.04em",
                color: COLORS.vividGreen,
              }}
            >
              <TabularCounter target={100} delaySec={celebSec + 0.3} durationSec={0.75} />
            </div>

            <div
              style={{
                marginTop: 10,
                fontFamily: FONTS.display,
                fontSize: 44,
                fontWeight: 800,
                color: COLORS.forestInk,
              }}
            >
              Luar Biasa!
            </div>
          </div>
        </KineticPop>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
