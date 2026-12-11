import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, EASE, FONT, FPS, prog, spring01, wobble } from "./theme";
import { BubakanAppIcon, KineticLine, PointerCursor, Sfx } from "./MotionKit";
import { SemiActor } from "./SemiRig";

/**
 * Babak 1 (0:00 – 0:07, 420f):
 * Cold Open Typography interrupted by living SemiRig (pIBtfAdmkJc style)
 * -> Cursor clicks Bubakan Green App Icon -> Icon morphs full-bleed into Brand Green (#4E9440)
 * -> Semi hops out waving + ribbon sweeps under "Bubakan Green" -> clean match-cut into Babak 2 header!
 */
export const Scene01IntroMorph: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  // Background depth numerals drifting gently (like "2020" in Siam Roniee pIBtfAdmkJc)
  const bgDrift = interpolate(t, [0, 3.3], [0, -54], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Phase A (0 - 3.0s): Semi slides in from right at t=2.05s and shoves the unfinished sentence off-screen left!
  const semiShoveIn = spring01(frame, 2.02, 210, 19);
  const shoveOut = prog(frame, 2.48, 2.95, EASE.inOut);
  const textPushX = -shoveOut * 1160;
  const semiPeekX = 1240 - semiShoveIn * 365 - shoveOut * 1160;
  const semiWaveArmL = 95 + Math.sin(t * 14) * 14;

  // Phase B (2.75 - 4.0s): App Icon drops center, cursor clicks at 3.42s, icon squashes then morphs full-bleed!
  const iconDrop = spring01(frame, 2.75, 210, 18);
  const clickAt = 3.42;
  const iconSquash =
    t < clickAt - 0.05 || t > clickAt + 0.25
      ? 1
      : interpolate(t, [clickAt - 0.05, clickAt + 0.03, clickAt + 0.2], [1, 0.84, 1.06], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE.out,
        });

  // Morph circle expanding from the icon center to fill entire 1080×1920 canvas with Brand Green (#4E9440)
  const morphP = prog(frame, 3.56, 4.08, EASE.inOut);
  const morphRadius = morphP * 145;

  // Phase C (3.95 - 7.0s): Hero Semi hops out of morph + kinetic ribbon & Brand lockup
  const heroSemiPop = spring01(frame, 3.88, 200, 16);
  const ribbonDraw = prog(frame, 4.18, 4.82, EASE.out);
  const wavePhase = Math.sin((t - 4.4) * 11);

  // Match-cut prep (6.45 - 7.0s): Title & ribbon glide gracefully out so Brand Green canvas + Semi match Scene 2!
  const handoffP = prog(frame, 6.42, 6.95, EASE.inOut);

  return (
    <AbsoluteFill style={{ background: "#F8FCF6", overflow: "hidden" }}>
      {/* Varied SFX synced 1:1 to every physical beat (ZERO backsound) */}
      <Sfx src="sfx2/slam_1.wav" at={0.18} volume={0.58} />
      <Sfx src="sfx/pop_soft.wav" at={0.95} volume={0.55} />
      <Sfx src="sfx2/swipe.wav" at={2.02} volume={0.7} />
      <Sfx src="sfx2/hop.wav" at={2.08} volume={0.55} />
      <Sfx src="sfx2/swipe.wav" at={2.5} volume={0.62} />
      <Sfx src="sfx2/morph_pop.wav" at={2.78} volume={0.64} />
      <Sfx src="sfx2/tap.wav" at={clickAt} volume={0.82} />
      <Sfx src="sfx2/zoom_in.wav" at={3.54} volume={0.72} />
      <Sfx src="sfx2/hop.wav" at={3.96} volume={0.68} />
      <Sfx src="sfx2/sparkle.wav" at={4.25} volume={0.55} />
      <Sfx src="sfx2/zoom_out.wav" at={6.52} volume={0.6} />

      {/* PHASE A: Clean studio white canvas + giant depth numerals + interrupted kinetic text */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 1 - prog(frame, 3.6, 3.9, EASE.out),
        }}
      >
        {/* Subtle depth numerals ("6" & "32") drifting behind text */}
        <div
          style={{
            position: "absolute",
            left: -24,
            top: 470,
            fontFamily: FONT.display,
            fontSize: 420,
            fontWeight: 800,
            color: "rgba(78, 148, 64, 0.085)",
            letterSpacing: "-0.06em",
            opacity: Math.max(0, 1 - shoveOut * 1.4),
            transform: `translate3d(${(bgDrift + textPushX * 0.65).toFixed(1)}px, 0, 0)`,
            pointerEvents: "none",
          }}
        >
          6·32
        </div>

        {/* Main Opening Sentence pushed off-screen by Semi */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: "0 76px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 14,
            transform: `translate3d(${textPushX.toFixed(1)}px, -24px, 0)`,
          }}
        >
          <KineticLine
            at={0.14}
            dur={0.34}
            style={{
              fontFamily: FONT.display,
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
              color: C.brandInk,
            }}
          >
            Kebun warga
          </KineticLine>
          <KineticLine
            at={0.32}
            dur={0.34}
            style={{
              fontFamily: FONT.display,
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
              color: C.brand,
            }}
          >
            makin hijau...
          </KineticLine>
          <div style={{ height: 14 }} />
          <KineticLine
            at={0.92}
            dur={0.34}
            style={{
              fontFamily: FONT.display,
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: C.text2,
            }}
          >
            tapi belum banyak
          </KineticLine>
          <KineticLine
            at={1.12}
            dur={0.34}
            style={{
              fontFamily: FONT.display,
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: C.brandInk,
            }}
          >
            yang ken—
          </KineticLine>
        </div>

        {/* Rigged Semi bursting in from right, looking straight at "yang ken—", pushing it left! */}
        {t >= 1.98 && t <= 3.15 ? (
          <SemiActor
            x={semiPeekX}
            y={1210}
            size={470}
            rotate={-8 + wobble(frame, 2.04, 6, 3.2, 5)}
            pose={{
              eyes: t > 2.48 ? "happy" : "open",
              mouth: t > 2.48 ? "open" : "smile",
              mouthOpen: 0.75,
              lookX: t < 2.42 ? -0.85 : 0,
              lookY: 0.15,
              brow: 0.4,
              armL: semiWaveArmL,
              armR: 48,
              headTilt: -6,
              sprout: wobble(frame, 2.04, 24, 3.4, 4.2),
              scarf: wobble(frame, 2.04, 20, 3.0, 4.2),
              blinkSeed: 0.3,
            }}
          />
        ) : null}

        {/* PHASE B: App Icon drops center + Vector Pointer clicks it */}
        {t >= 2.72 && t <= 4.15 ? (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              marginLeft: -120,
              marginTop: -120,
              opacity: prog(frame, 2.72, 2.9, EASE.out),
              transform: `translateY(${((1 - iconDrop) * -140).toFixed(1)}px) scale(${(
                (0.88 + 0.12 * iconDrop) *
                iconSquash
              ).toFixed(4)})`,
            }}
          >
            <BubakanAppIcon size={240} blinkSeed={1.1} />
          </div>
        ) : null}

        <PointerCursor
          fromX={770}
          fromY={1260}
          toX={556}
          toY={980}
          moveAt={2.95}
          tapAt={clickAt}
          exitAt={3.72}
          rippleColor={C.brand}
          size={64}
        />
      </div>

      {/* PHASE C: Morphing Brand Green Stage (#4E9440) + Living Semi + Kinetic Ribbon & Wordmark */}
      {morphP > 0.001 ? (
        <AbsoluteFill
          style={{
            background: C.brand,
            clipPath: `circle(${morphRadius.toFixed(2)}% at 50% 50%)`,
            zIndex: 10,
          }}
        >
          {/* Subtle radial light behind Semi */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "42%",
              width: 780,
              height: 780,
              marginLeft: -390,
              marginTop: -390,
              borderRadius: 999,
              background: "radial-gradient(circle, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0) 68%)",
              opacity: 1 - handoffP * 0.6,
            }}
          />

          {/* Living Semi Rig hopping out of the morphed icon, waving enthusiastically! */}
          <SemiActor
            x={540 + handoffP * 140}
            y={1045 - handoffP * 260}
            size={470 - handoffP * 140}
            scale={0.86 + 0.14 * heroSemiPop}
            opacity={prog(frame, 3.85, 4.02, EASE.out) * (1 - prog(frame, 6.65, 6.98, EASE.out))}
            hops={[{ at: 4.0, h: 118 }]}
            pose={{
              eyes: t >= 4.02 && t <= 4.65 ? "happy" : "open",
              mouth: t >= 4.0 && t <= 5.5 ? "open" : "smile",
              mouthOpen: 0.68,
              lookX: 0,
              lookY: 0,
              brow: 0.35,
              armL: 132 + wavePhase * 20,
              armR: 42 + Math.sin(t * 5) * 8,
              headTilt: Math.sin(t * 3.6) * 4,
              sprout: wobble(frame, 4.0, 22, 3.5, 4.5),
              scarf: wobble(frame, 4.0, 18, 3.0, 4.2),
              legL: t >= 3.98 && t <= 4.35 ? 14 : 0,
              legR: t >= 3.98 && t <= 4.35 ? -14 : 0,
              blinkSeed: 0.9,
            }}
          />

          {/* Playful botanical ribbon stroke drawing smoothly below Semi (mAqsLMYLm0I homage) */}
          <svg
            width="640"
            height="120"
            viewBox="0 0 640 120"
            style={{
              position: "absolute",
              left: 220,
              top: 1030,
              opacity: 1 - handoffP,
              transform: `translateY(${(handoffP * 40).toFixed(1)}px)`,
            }}
          >
            <path
              d="M40,68 C140,18 240,104 340,56 C440,8 520,92 600,48"
              fill="none"
              stroke={C.gold}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="680"
              strokeDashoffset={(680 * (1 - ribbonDraw)).toFixed(1)}
            />
          </svg>

          {/* Hero Wordmark + Crisp Commercial Tagline */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 1152,
              textAlign: "center",
              padding: "0 64px",
              opacity: 1 - handoffP,
              transform: `translateY(${(handoffP * 56).toFixed(1)}px)`,
            }}
          >
            <KineticLine
              at={4.3}
              dur={0.38}
              style={{
                fontFamily: FONT.display,
                fontSize: 96,
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.036em",
                color: C.white,
              }}
            >
              Bubakan Green
            </KineticLine>
            <KineticLine
              at={4.6}
              dur={0.38}
              style={{
                marginTop: 18,
                fontFamily: FONT.ui,
                fontSize: 36,
                fontWeight: 600,
                lineHeight: 1.3,
                color: "rgba(255, 255, 255, 0.92)",
              }}
            >
              Satu aplikasi untuk semua kebun warga.
            </KineticLine>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
