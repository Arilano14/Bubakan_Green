import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, EASE, FONT, FPS, prog, spring01, wobble } from "./theme";
import { PopIn, Sfx, Tactile3DButton } from "./MotionKit";
import { SemiActor } from "./SemiRig";

/**
 * Babak 3 (0:16 – 0:26, 600f):
 * Shared-Element Morph lands into FULL-BLEED LIVE Profil Tanaman — Cabai!
 * - ZERO Mandarin speech audio (per user instruction!) — displays clean bilingual badge silently
 * - Smooth LIVE touch scroll down with `scroll.wav` revealing Khasiat, Panduan Tanam & interactive checklist!
 * - Macro focus on practical care highlights + living Semi nodding & eye-tracking each check!
 */
export const Scene03PlantDetail: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  // 0.0 - 0.55s: Smooth settle from Babak 2 shared-element morph
  const enterP = prog(frame, 0.0, 0.55, EASE.out);
  const heroPhotoScale = interpolate(t, [0, 4.5], [1.08, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });

  // 3.1 - 5.1s: REAL LIVE UI SCROLL downward (revealing Khasiat, Panduan Tanam, & checklist!)
  const scrollP = prog(frame, 3.1, 4.85, EASE.drawer);
  const scrollY = -scrollP * 435;

  // Touch swipe-up indicator during scroll (3.0 - 3.9s)
  const touchSwipeP = prog(frame, 2.95, 3.85, EASE.out);
  const touchOp =
    t >= 2.85 && t <= 4.05
      ? interpolate(t, [2.85, 3.05, 3.7, 4.05], [0, 0.9, 0.9, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // 5.2 - 7.8s: 3 crisp interactive benefit/care badges check off one-by-one!
  const checks = [
    { at: 5.25, title: "Kaya Vitamin C & Kapsaisin", sub: "Antioksidan alami & penambah selera makan" },
    { at: 6.1, title: "Mudah Tumbuh di Polybag", sub: "Campuran tanah & kompos 1:1, sinar matahari cukup" },
    { at: 6.95, title: "Siap Panen di Pekarangan", sub: "Mendukung pangan mandiri keluarga warga Bubakan" },
  ];

  // Semi eye-tracking looks down progressively as each check pops in
  const semiLookY =
    t < 5.1 ? -0.25 : t < 6.0 ? -0.05 : t < 6.9 ? 0.2 : 0.45;

  // 9.15 - 10.0s: 3D perspective swing exit into Babak 4
  const exitP = prog(frame, 9.2, 9.95, EASE.inOut);

  return (
    <AbsoluteFill style={{ background: C.cream, overflow: "hidden" }}>
      {/* Varied SFX — ZERO Mandarin audio! */}
      <Sfx src="sfx/pop_soft.wav" at={1.05} volume={0.55} />
      <Sfx src="sfx/pop_soft.wav" at={1.28} volume={0.55} />
      <Sfx src="sfx/pop_bright.wav" at={1.52} volume={0.58} />
      <Sfx src="sfx2/scroll.wav" at={3.08} volume={0.78} />
      <Sfx src="sfx2/tap.wav" at={5.25} volume={0.72} />
      <Sfx src="sfx2/tap.wav" at={6.1} volume={0.72} />
      <Sfx src="sfx2/tap.wav" at={6.95} volume={0.76} />
      <Sfx src="sfx2/sparkle.wav" at={7.15} volume={0.62} />
      <Sfx src="sfx2/swipe.wav" at={9.22} volume={0.72} />

      {/* Entire Full-Bleed Live App Detail Viewport (rotates gracefully in 3D on exit) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 1400,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: C.cream,
            transform: `translate3d(${(-exitP * 240).toFixed(1)}px, 0, 0) scale(${(
              (0.95 + 0.05 * enterP) *
              (1 - exitP * 0.14)
            ).toFixed(4)}) rotateY(${(-exitP * 24).toFixed(2)}deg)`,
            opacity: 1 - prog(frame, 9.55, 9.98, EASE.out),
          }}
        >
          {/* Sticky Clean App Top Bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 152,
              padding: "64px 48px 16px",
              background: C.cream,
              borderBottom: `2px solid ${C.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 30,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 999,
                  background: C.white,
                  border: `2px solid ${C.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path d="M15 6L9 12L15 18" stroke={C.brandInk} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span style={{ fontFamily: FONT.display, fontSize: 34, fontWeight: 800, color: C.brandInk }}>
                Profil Tanaman
              </span>
            </div>
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 999,
                background: C.mint,
                fontFamily: FONT.display,
                fontSize: 22,
                fontWeight: 800,
                color: C.brandDeep,
              }}
            >
              Urban Farming
            </div>
          </div>

          {/* LIVE SCROLLABLE CONTENT LAYER */}
          <div
            style={{
              position: "absolute",
              top: 152,
              left: 0,
              right: 0,
              padding: "28px 48px 180px",
              transform: `translate3d(0, ${scrollY.toFixed(1)}px, 0)`,
            }}
          >
            {/* Hero Real Plant Photo */}
            <div
              style={{
                width: "100%",
                height: 540,
                borderRadius: 40,
                overflow: "hidden",
                position: "relative",
                boxShadow: "0 20px 50px rgba(30, 51, 27, 0.14)",
              }}
            >
              <Img
                src={staticFile("assets/plants/plant_cabai.webp")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${heroPhotoScale.toFixed(4)})`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 24,
                  right: 24,
                  padding: "12px 24px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.92)",
                  fontFamily: FONT.ui,
                  fontSize: 24,
                  fontWeight: 800,
                  color: C.teal,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span style={{ fontFamily: FONT.zh, fontSize: 28 }}>辣椒</span>
                <span>· Làjiāo</span>
              </div>
            </div>

            {/* Title + Scientific Name */}
            <div style={{ marginTop: 32 }}>
              <div style={{ fontFamily: FONT.display, fontSize: 66, fontWeight: 800, lineHeight: 1.05, color: C.brandInk }}>
                Cabai
              </div>
              <div style={{ fontFamily: FONT.ui, fontSize: 32, fontStyle: "italic", fontWeight: 500, color: C.text2, marginTop: 6 }}>
                Capsicum annuum
              </div>
            </div>

            {/* 3 Staggered Crisp Benefit Chips */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 28 }}>
              {[
                { label: "Sayuran Pangan", bg: C.mint, fg: C.brandDeep, at: 1.02 },
                { label: "Kaya Vitamin C", bg: C.goldPale, fg: C.goldInk, at: 1.24 },
                { label: "Mudah Dirawat", bg: C.tealPale, fg: C.teal, at: 1.48 },
              ].map((chip) => (
                <PopIn key={chip.label} at={chip.at} spring fromScale={0.88} fromY={16}>
                  <div
                    style={{
                      padding: "14px 28px",
                      borderRadius: 999,
                      background: chip.bg,
                      fontFamily: FONT.display,
                      fontSize: 26,
                      fontWeight: 800,
                      color: chip.fg,
                    }}
                  >
                    {chip.label}
                  </div>
                </PopIn>
              ))}
            </div>

            {/* Kenalan Lebih Dekat Card */}
            <div
              style={{
                marginTop: 36,
                padding: "32px 34px",
                borderRadius: 34,
                background: C.white,
                border: `2px solid ${C.border}`,
                boxShadow: "0 14px 36px rgba(30, 51, 27, 0.06)",
              }}
            >
              <div style={{ fontFamily: FONT.display, fontSize: 34, fontWeight: 800, color: C.brandDeep }}>
                Kenalan Lebih Dekat
              </div>
              <div style={{ fontFamily: FONT.ui, fontSize: 26, lineHeight: 1.48, color: C.text2, marginTop: 12 }}>
                Tanaman sayur pekarangan warga yang produktif, berbuah cerah, dan kaya vitamin C serta kapsaisin alami.
              </div>
            </div>

            {/* Panduan & Manfaat Checklist (animates live after scroll completes!) */}
            <div
              style={{
                marginTop: 28,
                padding: "34px 34px 38px",
                borderRadius: 36,
                background: C.white,
                border: `2.5px solid ${C.brand}`,
                boxShadow: "0 18px 46px rgba(46, 115, 50, 0.11)",
              }}
            >
              <div style={{ fontFamily: FONT.display, fontSize: 34, fontWeight: 800, color: C.brandInk, marginBottom: 24 }}>
                Manfaat & Cara Rawat
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {checks.map((item) => {
                  const done = t >= item.at;
                  const pop = spring01(frame, item.at, 230, 19);
                  return (
                    <div
                      key={item.title}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 22,
                        padding: "20px 22px",
                        borderRadius: 24,
                        background: done ? C.mintSoft : "#F7F8F5",
                        border: `2px solid ${done ? C.brand : C.border}`,
                        transform: `scale(${(0.95 + 0.05 * (done ? pop : 0)).toFixed(4)})`,
                      }}
                    >
                      <div
                        style={{
                          width: 54,
                          height: 54,
                          borderRadius: 18,
                          background: done ? C.brand : "#DDE5D7",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M5 12.5L10 17.5L19 7.5"
                            stroke={done ? C.white : "#96A692"}
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <div>
                        <div style={{ fontFamily: FONT.display, fontSize: 28, fontWeight: 800, color: C.brandInk }}>
                          {item.title}
                        </div>
                        <div style={{ fontFamily: FONT.ui, fontSize: 22, fontWeight: 500, color: C.text2, marginTop: 3 }}>
                          {item.sub}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom CTA Button inside scrolled page */}
            <div style={{ marginTop: 28 }}>
              <Tactile3DButton bg={C.brandBtn} rim={C.brandDeep} rimHeight={8} radius={26} padding="24px 32px">
                <span style={{ fontSize: 30 }}>32 Koleksi Tanaman Lengkap di Aplikasi</span>
              </Tactile3DButton>
            </div>

            {/* Compact Kebun Location Strip filling bottom cleanly beside Semi */}
            <div
              style={{
                marginTop: 24,
                maxWidth: 740,
                padding: "22px 26px",
                borderRadius: 28,
                background: C.mintSoft,
                border: `2px solid ${C.border}`,
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 18,
                  background: C.brand,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.1 2 5 5.1 5 9C5 14.3 12 22 12 22C12 22 19 14.3 19 9C19 5.1 15.9 2 12 2Z" fill={C.gold} />
                  <circle cx="12" cy="9" r="2.8" fill={C.brand} />
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: FONT.ui, fontSize: 18, fontWeight: 800, color: C.brandDeep }}>
                  TERSEDIA DI KEBUN WARGA
                </div>
                <div style={{ fontFamily: FONT.display, fontSize: 25, fontWeight: 800, color: C.brandInk, marginTop: 2 }}>
                  Urban Farming Kelurahan & RW 01
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Touch-Drag Pill visual cue during live vertical scroll */}
          {touchOp > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 540 - 30,
                top: 1380 - touchSwipeP * 440,
                width: 60,
                height: 60,
                borderRadius: 999,
                background: "rgba(255, 255, 255, 0.88)",
                border: `4px solid ${C.brand}`,
                boxShadow: "0 10px 26px rgba(24, 51, 30, 0.24)",
                opacity: touchOp,
                pointerEvents: "none",
                zIndex: 45,
              }}
            />
          ) : null}

          {/* Living SemiRig reacting bottom-right as care checklist lights up! */}
          <SemiActor
            x={922}
            y={1868}
            size={310}
            flip
            hops={[{ at: 6.98, h: 46 }]}
            opacity={prog(frame, 4.7, 5.05, EASE.out)}
            pose={{
              eyes: t >= 7.05 ? "happy" : "open",
              mouth: t >= 7.0 ? "open" : "smile",
              mouthOpen: 0.65,
              lookX: 0.65, // flipped so glances left toward the checklist!
              lookY: semiLookY,
              brow: 0.3,
              armL: t >= 7.0 ? 128 : 42,
              armR: 26,
              sprout: wobble(frame, 6.95, 20, 3.5, 4.5),
              blinkSeed: 2.1,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
