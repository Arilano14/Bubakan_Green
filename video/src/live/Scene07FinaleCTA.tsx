import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, EASE, FONT, FPS, prog, spring01, wobble } from "./theme";
import { KineticLine, PopIn, Sfx } from "./MotionKit";
import { SemiActor } from "./SemiRig";

const FLASHES = [
  { word: "Jelajahi.", bg: C.night, fg: C.white, from: 0, to: 0.43 },
  { word: "Pelajari.", bg: C.gold, fg: C.brandInk, from: 0.43, to: 0.86 },
  { word: "Lestarikan.", bg: C.brand, fg: C.white, from: 0.86, to: 1.3 },
] as const;

/**
 * Babak 7 (0:53 – 1:00, 420f):
 * 3 Rapid Apple-style kinetic full-screen flashes (Jelajahi. / Pelajari. / Lestarikan.)
 * -> Circular iris reveal over lush real Bubakan garden photo
 * -> Official campaign headline "AYO WUJUDKAN BUBAKAN YANG HIJAU"
 * -> Scannable QR card with single clean light sheen (no infinite loop!)
 * -> Living SemiRig hops in, points to QR, glances at viewer, blinks & waves!
 */
export const Scene07FinaleCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  const openAt = 1.3;
  const openRadius = prog(frame, openAt, openAt + 0.52, EASE.inOut) * 145;
  const bgScale = interpolate(t, [openAt, 7.0], [1.0, 1.075], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Single purposeful diagonal light sheen across QR card once settled (not an infinite loop!)
  const sheenP = prog(frame, 2.55, 3.25, EASE.inOut);

  // Semi points toward QR card first (2.1 - 3.6s), then looks warmly to viewer & waves (3.6 - 7.0s)
  const wavingNow = t >= 3.6;

  return (
    <AbsoluteFill style={{ background: C.night, overflow: "hidden" }}>
      {/* Rising kinetic slams + open whoosh + clean triumph chord, then quiet hold for scanning */}
      <Sfx src="sfx2/slam_1.wav" at={0.02} volume={0.75} />
      <Sfx src="sfx2/slam_2.wav" at={0.43} volume={0.78} />
      <Sfx src="sfx2/slam_3.wav" at={0.86} volume={0.82} />
      <Sfx src="sfx2/zoom_out.wav" at={openAt} volume={0.74} />
      <Sfx src="sfx2/morph_pop.wav" at={openAt + 0.42} volume={0.72} />
      <Sfx src="sfx2/hop.wav" at={openAt + 0.68} volume={0.62} />
      <Sfx src="sfx2/sparkle.wav" at={2.58} volume={0.52} />
      <Sfx src="sfx/triumph_chord.wav" at={openAt + 0.74} volume={0.76} />

      {/* Rapid 3-Word Kinetic Montage */}
      {FLASHES.map((item) => {
        if (t < item.from || t >= item.to + 0.3) return null;
        const p = spring01(frame, item.from, 240, 20);
        return (
          <AbsoluteFill
            key={item.word}
            style={{ background: item.bg, alignItems: "center", justifyContent: "center" }}
          >
            <div
              style={{
                fontFamily: FONT.display,
                fontSize: 138,
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: item.fg,
                transform: `scale(${(0.9 + 0.1 * p).toFixed(4)})`,
              }}
            >
              {item.word}
            </div>
          </AbsoluteFill>
        );
      })}

      {/* Finale Hero Reveal */}
      {openRadius > 0.01 ? (
        <AbsoluteFill
          style={{
            clipPath: `circle(${openRadius.toFixed(2)}% at 50% 50%)`,
            zIndex: 10,
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile("assets/lahan/lahan_kelurahan_urban_1.webp")}
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${bgScale.toFixed(4)})`,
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
              padding: "136px 72px 104px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              textAlign: "center",
            }}
          >
            {/* Official Campaign Headline */}
            <div>
              <KineticLine
                at={openAt + 0.16}
                dur={0.36}
                style={{
                  fontFamily: FONT.display,
                  fontSize: 82,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                  color: C.white,
                }}
              >
                AYO WUJUDKAN
              </KineticLine>
              <KineticLine
                at={openAt + 0.3}
                dur={0.36}
                style={{
                  fontFamily: FONT.display,
                  fontSize: 86,
                  fontWeight: 800,
                  lineHeight: 1.06,
                  letterSpacing: "-0.03em",
                  color: C.gold,
                }}
              >
                BUBAKAN YANG HIJAU
              </KineticLine>
            </div>

            {/* Scannable QR Card + Living SemiRig Pointing & Waving */}
            <div
              style={{
                position: "relative",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <PopIn at={openAt + 0.38} spring fromY={48} fromScale={0.9}>
                <div
                  style={{
                    width: 580,
                    padding: "34px 36px 32px",
                    borderRadius: 42,
                    background: C.white,
                    boxShadow: "0 30px 72px rgba(0, 0, 0, 0.36)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 24,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Single clean light sheen sweep */}
                  {sheenP > 0.01 && sheenP < 0.99 ? (
                    <div
                      style={{
                        position: "absolute",
                        top: -80,
                        bottom: -80,
                        width: 140,
                        background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)",
                        transform: `translateX(${(-420 + sheenP * 980).toFixed(1)}px) rotate(18deg)`,
                        pointerEvents: "none",
                        zIndex: 4,
                      }}
                    />
                  ) : null}

                  <div
                    style={{
                      width: 436,
                      height: 436,
                      padding: 18,
                      borderRadius: 28,
                      background: C.cream,
                      border: `2px solid ${C.border}`,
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
                      background: C.brand,
                      fontFamily: FONT.display,
                      fontSize: 25,
                      fontWeight: 800,
                      color: C.white,
                      letterSpacing: "0.02em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    SCAN · BUBAKAN-GREEN.WEB.APP
                  </div>
                </div>
              </PopIn>

              {/* Living SemiRig hopping in right beside QR card without touching URL pill! */}
              <SemiActor
                x={868}
                y={640}
                size={320}
                opacity={prog(frame, openAt + 0.58, openAt + 0.82, EASE.out)}
                hops={[{ at: openAt + 0.68, h: 64 }]}
                pose={{
                  eyes: wavingNow && t < 4.5 ? "happy" : "open",
                  mouth: wavingNow ? "open" : "smile",
                  mouthOpen: 0.62,
                  lookX: wavingNow ? 0 : -0.78,
                  lookY: wavingNow ? 0 : -0.1,
                  brow: 0.35,
                  armL: wavingNow ? 34 : 98, // points left directly at QR card first!
                  armR: wavingNow ? 132 + Math.sin(t * 11) * 18 : 26, // then waves warmly!
                  headTilt: wavingNow ? Math.sin(t * 4) * 4 : -5,
                  sprout: wobble(frame, openAt + 0.68, 22, 3.6, 4.2),
                  scarf: wobble(frame, openAt + 0.68, 18, 3.0, 4.0),
                  blinkSeed: 0.5,
                }}
              />
            </div>

            {/* Clean Institutional Lockup */}
            <PopIn at={openAt + 0.72} fromY={22} fromScale={0.95}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "16px 30px",
                  borderRadius: 999,
                  background: "rgba(255, 255, 255, 0.13)",
                  border: "1.5px solid rgba(255, 255, 255, 0.25)",
                }}
              >
                <Img
                  src={staticFile("assets/mascot/brand_logo_bubakan_green.png")}
                  style={{ width: 54, height: 54, objectFit: "contain" }}
                />
                <span style={{ fontFamily: FONT.display, fontSize: 27, fontWeight: 700, color: C.white }}>
                  Kelurahan Bubakan · KKN GIAT 17 UNNES
                </span>
              </div>
            </PopIn>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
