import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, EASE, FONT, FPS, prog, spring01, wobble } from "./theme";
import {
  CountUp,
  KineticLine,
  LiveBottomNav,
  PhoneFrame,
  PointerCursor,
  PopIn,
  Sfx,
  Tactile3DButton,
} from "./MotionKit";
import { SemiActor, SemiRig } from "./SemiRig";

/**
 * Babak 2 (0:07 – 0:16, 540f):
 * Match-cut from Brand Green (#4E9440) -> zooms out into LIVE Beranda Screen (rebuilt in code!)
 * -> KPI cards 6 / 3 / 3 count up live -> macro zoom onto "Pindai Label QR" -> physical 3D button depression
 * -> QR icon morphs full-bleed into LIVE Camera Viewfinder panning across physical garden plaque (Cabai)
 * -> laser lock + shutter flash + shared-element expansion into Babak 3!
 */
export const Scene02HomeAndQr: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  // 0.0 - 0.65s: Match-cut zoom-out from full Brand Green canvas into 3D tilted PhoneFrame
  const greenCoverOp = 1 - prog(frame, 0.0, 0.42, EASE.out);
  const phoneEnter = prog(frame, 0.05, 0.72, EASE.drawer);

  // 1.95 - 3.65s: Macro camera zoom directly onto the "Pindai Label QR" button inside Live Beranda!
  const macroZoomP = prog(frame, 2.05, 3.1, EASE.inOut);
  const pressQrAt = 3.22;

  const camScale = 0.92 + 0.08 * phoneEnter + macroZoomP * 0.72;
  const camY = (1 - phoneEnter) * 90 + macroZoomP * 255;
  const camX = macroZoomP * 125;
  const camRotY = (1 - phoneEnter) * -10 + Math.sin(t * 1.1) * 2.5 * (1 - macroZoomP);
  const camRotX = (1 - phoneEnter) * 6 + 3 * (1 - macroZoomP);

  // 3.52 - 4.12s: Live Camera Viewfinder iris expands directly from the pressed QR button!
  const qrExpand = prog(frame, 3.5, 4.02, EASE.inOut);

  // 4.1 - 7.3s: Camera gently pans & settles onto the physical wooden garden QR plaque
  const panX = interpolate(t, [3.9, 5.8], [62, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE.out });
  const panY = interpolate(t, [3.9, 5.8], [-38, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE.out });

  // 5.2 - 6.8s: 4 viewfinder brackets converge & lock tightly onto QR code + laser scan sweeps
  const lockAt = 6.72;
  const bracketTight = prog(frame, 5.1, lockAt, EASE.out);
  const locked = t >= lockAt;
  const boxSize = 440 - bracketTight * 88;
  const scanLineY = ((t - 4.2) * 1.15) % 1;

  // Shutter flash at 6.72s
  const flashOp =
    t >= lockAt && t <= lockAt + 0.28
      ? interpolate(t, [lockAt, lockAt + 0.04, lockAt + 0.28], [0, 0.92, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // 7.9 - 8.95s: Shared-element morph — locked white Cabai preview card expands full-bleed into Babak 3!
  const morphOut = prog(frame, 8.05, 8.88, EASE.inOut);

  return (
    <AbsoluteFill style={{ background: C.mintSoft, overflow: "hidden" }}>
      {/* Varied SFX synced to every beat */}
      <Sfx src="sfx2/counter_tick.wav" at={0.85} volume={0.5} />
      <Sfx src="sfx/pop_soft.wav" at={0.92} volume={0.55} />
      <Sfx src="sfx/pop_soft.wav" at={1.12} volume={0.55} />
      <Sfx src="sfx/pop_bright.wav" at={1.32} volume={0.58} />
      <Sfx src="sfx2/zoom_in.wav" at={2.05} volume={0.65} />
      <Sfx src="sfx2/button_3d.wav" at={pressQrAt} volume={0.85} />
      <Sfx src="sfx2/zoom_in.wav" at={3.5} volume={0.72} />
      <Sfx src="sfx2/scan_beep.wav" at={5.35} volume={0.48} />
      <Sfx src="sfx/shutter-modern.wav" at={lockAt} volume={0.82} />
      <Sfx src="sfx/qr_lock.wav" at={lockAt + 0.14} volume={0.74} />
      <Sfx src="sfx2/toast_in.wav" at={lockAt + 0.34} volume={0.62} />
      <Sfx src="sfx2/morph_pop.wav" at={8.08} volume={0.74} />

      {/* Top concise commercial headline (clears as camera zooms into phone) */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 0,
          right: 0,
          textAlign: "center",
          padding: "0 72px",
          opacity: 1 - macroZoomP * 1.4,
          transform: `translateY(${(-macroZoomP * 40).toFixed(1)}px)`,
        }}
      >
        <KineticLine
          at={0.22}
          dur={0.34}
          style={{
            fontFamily: FONT.display,
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            color: C.brandInk,
          }}
        >
          Semua kebun,
        </KineticLine>
        <KineticLine
          at={0.36}
          dur={0.34}
          style={{
            fontFamily: FONT.display,
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            color: C.brand,
          }}
        >
          cukup satu pindai.
        </KineticLine>
      </div>

      {/* 3D Perspective Stage holding the LIVE Rebuilt Beranda App UI */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 1400,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 185,
        }}
      >
        <div
          style={{
            transform: `translate3d(${camX.toFixed(1)}px, ${camY.toFixed(1)}px, 0) scale(${camScale.toFixed(4)}) rotateY(${camRotY.toFixed(2)}deg) rotateX(${camRotX.toFixed(2)}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          <PhoneFrame width={596} height={1240} screenBg={C.cream} statusColor="light">
            {/* LIVE Green Hero Header */}
            <div
              style={{
                background: `linear-gradient(160deg, #57A447 0%, ${C.brand} 65%, ${C.brandDeep} 100%)`,
                padding: "70px 30px 30px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div style={{ fontFamily: FONT.ui, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", color: "rgba(255,255,255,0.86)" }}>
                BUBAKAN GREEN
              </div>
              <div style={{ fontFamily: FONT.ui, fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,0.78)", marginTop: 2 }}>
                Kelurahan Bubakan, Mijen
              </div>

              <div style={{ marginTop: 18, maxWidth: 320 }}>
                <div style={{ fontFamily: FONT.display, fontSize: 40, fontWeight: 800, lineHeight: 1.08, color: C.white }}>
                  Hai, teman Bubakan!
                </div>
                <div style={{ fontFamily: FONT.ui, fontSize: 18, fontWeight: 500, lineHeight: 1.38, color: "rgba(255,255,255,0.88)", marginTop: 8 }}>
                  Yuk, kenalan dengan tanaman di sekitar kita.
                </div>
              </div>

              {/* Living SemiRig waving right inside the Beranda header! */}
              <div style={{ position: "absolute", right: 16, top: 108 }}>
                <SemiRig
                  size={215}
                  pose={{
                    eyes: "open",
                    mouth: "smile",
                    armL: 120 + Math.sin(t * 9) * 18,
                    armR: 26,
                    headTilt: Math.sin(t * 3) * 3,
                    blinkSeed: 0.4,
                  }}
                />
              </div>

              {/* Two Live Action Buttons */}
              <div style={{ marginTop: 24, width: 325, display: "flex", flexDirection: "column", gap: 12 }}>
                <Tactile3DButton
                  bg={C.gold}
                  rim="#D99B1C"
                  color={C.brandInk}
                  rimHeight={6}
                  radius={999}
                  padding="15px 24px"
                >
                  <span style={{ fontSize: 21 }}>Mulai Jelajah</span>
                </Tactile3DButton>

                <Tactile3DButton
                  pressAt={pressQrAt}
                  bg="rgba(255,255,255,0.22)"
                  rim="rgba(16, 48, 19, 0.35)"
                  color={C.white}
                  rimHeight={6}
                  radius={999}
                  padding="15px 24px"
                  style={{ border: "2px solid rgba(255,255,255,0.65)" }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="#FFF" strokeWidth="2.2" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="#FFF" strokeWidth="2.2" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="#FFF" strokeWidth="2.2" />
                    <rect x="14" y="14" width="3" height="3" fill="#FFF" />
                    <rect x="18" y="18" width="3" height="3" fill="#FFF" />
                  </svg>
                  <span style={{ fontSize: 21 }}>Pindai Label QR</span>
                </Tactile3DButton>
              </div>
            </div>

            {/* LIVE Body: Jelajah Kebun + Counting Rekapitulasi Cards */}
            <div style={{ padding: "26px 26px 110px" }}>
              <div style={{ fontFamily: FONT.display, fontSize: 28, fontWeight: 800, color: C.brandInk }}>
                Jelajah Kebun
              </div>
              <div style={{ fontFamily: FONT.ui, fontSize: 16, fontWeight: 500, color: C.text2, marginTop: 2 }}>
                Temukan kebun pangan & taman toga warga
              </div>

              {/* White Rekapitulasi Card with 3 Live Popping/Counting Stat Tiles */}
              <div
                style={{
                  marginTop: 18,
                  padding: "20px 18px",
                  borderRadius: 26,
                  background: C.white,
                  border: `1.5px solid ${C.border}`,
                  boxShadow: "0 10px 26px rgba(30, 51, 27, 0.06)",
                }}
              >
                <div style={{ fontFamily: FONT.display, fontSize: 20, fontWeight: 800, color: C.brandInk }}>
                  Rekapitulasi Kebun Bubakan
                </div>
                <div style={{ fontFamily: FONT.ui, fontSize: 14, color: C.text2, marginTop: 2 }}>
                  Sebaran kebun aktif kelurahan
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 16 }}>
                  {[
                    { n: 6, lbl: "Total Kebun", bg: C.mint, fg: C.brandDeep, at: 0.85 },
                    { n: 3, lbl: "Urban Farm", bg: "#E3F5E8", fg: "#1D7044", at: 1.05 },
                    { n: 3, lbl: "Taman Toga", bg: C.goldPale, fg: C.goldInk, at: 1.25 },
                  ].map((s) => (
                    <PopIn key={s.lbl} at={s.at} spring fromScale={0.88} fromY={16}>
                      <div
                        style={{
                          padding: "16px 8px",
                          borderRadius: 18,
                          background: s.bg,
                          textAlign: "center",
                        }}
                      >
                        <div style={{ fontFamily: FONT.display, fontSize: 34, fontWeight: 800, color: s.fg, lineHeight: 1 }}>
                          <CountUp to={s.n} at={s.at} dur={0.55} />
                        </div>
                        <div style={{ fontFamily: FONT.ui, fontSize: 14, fontWeight: 700, color: s.fg, marginTop: 6 }}>
                          {s.lbl}
                        </div>
                      </div>
                    </PopIn>
                  ))}
                </div>
              </div>

              {/* Preview Garden Tiles */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 16 }}>
                <div style={{ padding: 18, borderRadius: 22, background: C.mint }}>
                  <div style={{ fontFamily: FONT.display, fontSize: 18, fontWeight: 800, color: C.brandInk }}>Urban Farming</div>
                  <div style={{ fontFamily: FONT.ui, fontSize: 14, color: C.text2, marginTop: 4 }}>RW 01 & RW 03 · Pangan</div>
                </div>
                <div style={{ padding: 18, borderRadius: 22, background: C.goldPale }}>
                  <div style={{ fontFamily: FONT.display, fontSize: 18, fontWeight: 800, color: C.brandInk }}>Taman Toga</div>
                  <div style={{ fontFamily: FONT.ui, fontSize: 14, color: C.goldInk, marginTop: 4 }}>RW 01–03 · Herbal</div>
                </div>
              </div>

              {/* Tips Rawat Kebun Card (matches real Android Beranda layout cleanly) */}
              <div
                style={{
                  marginTop: 16,
                  padding: "16px 20px",
                  borderRadius: 22,
                  background: C.mintSoft,
                  border: `1.5px solid ${C.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT.ui, fontSize: 12, fontWeight: 800, letterSpacing: "0.06em", color: C.brandDeep }}>
                    TIPS RAWAT KEBUN
                  </div>
                  <div style={{ fontFamily: FONT.ui, fontSize: 15, fontWeight: 600, color: C.brandInk, marginTop: 4, lineHeight: 1.35 }}>
                    Kenali manfaat tanaman toga dan sayuran di sekitarmu.
                  </div>
                </div>
                <div style={{ flexShrink: 0 }}>
                  <SemiRig size={86} pose={{ eyes: "happy", mouth: "smile", armL: 45, armR: 45, blinkSeed: 2.2 }} />
                </div>
              </div>
            </div>

            <LiveBottomNav active="beranda" />
          </PhoneFrame>
        </div>
      </div>

      {/* Cursor tapping "Pindai Label QR" once macro zoom finishes */}
      <PointerCursor
        fromX={760}
        fromY={1320}
        toX={475}
        toY={985}
        moveAt={2.55}
        tapAt={pressQrAt}
        exitAt={3.65}
        rippleColor={C.gold}
        size={62}
      />

      {/* Match-cut initial Brand Green veil fading smoothly out in first 0.4s */}
      {greenCoverOp > 0.005 ? (
        <AbsoluteFill style={{ background: C.brand, opacity: greenCoverOp, pointerEvents: "none", zIndex: 25 }} />
      ) : null}

      {/* PHASE B (3.5s – 9.0s): LIVE CAMERA VIEWFINDER expanding from QR button */}
      {qrExpand > 0.001 ? (
        <AbsoluteFill
          style={{
            background: C.night,
            clipPath: `circle(${(qrExpand * 145).toFixed(2)}% at 46% 52%)`,
            zIndex: 50,
            overflow: "hidden",
          }}
        >
          {/* Real Bubakan garden background with subtle live camera handheld pan */}
          <Img
            src={staticFile("assets/lahan/lahan_kelurahan_urban_1.webp")}
            style={{
              position: "absolute",
              width: "118%",
              height: "118%",
              left: "-9%",
              top: "-9%",
              objectFit: "cover",
              transform: `translate3d(${(panX * 0.6).toFixed(1)}px, ${(panY * 0.6).toFixed(1)}px, 0) scale(1.06)`,
              filter: "brightness(0.58) saturate(1.1)",
            }}
          />

          {/* Top minimal live scanner header */}
          <div
            style={{
              position: "absolute",
              top: 112,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                padding: "16px 34px",
                borderRadius: 999,
                background: locked ? C.brand : "rgba(20, 49, 27, 0.72)",
                border: `2px solid ${locked ? "#B6F8C0" : "rgba(255,255,255,0.28)"}`,
                fontFamily: FONT.display,
                fontSize: 30,
                fontWeight: 800,
                color: C.white,
              }}
            >
              {locked ? "Cabai Ditemukan ✓" : "Arahkan ke Label QR Kebun"}
            </div>
          </div>

          {/* Physical Garden Wooden QR Plaque mounted in the bed */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "49%",
              marginLeft: -175,
              marginTop: -215,
              width: 350,
              padding: "26px 26px 24px",
              borderRadius: 34,
              background: C.white,
              boxShadow: "0 28px 70px rgba(0,0,0,0.45)",
              transform: `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) rotate(${(-2.5 * (1 - bracketTight)).toFixed(2)}deg)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                padding: "6px 18px",
                borderRadius: 999,
                background: C.mint,
                fontFamily: FONT.display,
                fontSize: 20,
                fontWeight: 800,
                color: C.brandDeep,
              }}
            >
              LABEL QR · CABAI
            </div>
            <Img
              src={staticFile("assets/qr/qr_plant_cabai.png")}
              style={{ width: 256, height: 256, objectFit: "contain" }}
            />
            <div style={{ fontFamily: FONT.ui, fontSize: 18, fontWeight: 700, color: C.text2 }}>
              Urban Farming RW 01
            </div>
          </div>

          {/* 4 Converging Laser Viewfinder Corners */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "49%",
              width: boxSize,
              height: boxSize,
              marginLeft: -boxSize / 2,
              marginTop: -boxSize / 2,
              pointerEvents: "none",
            }}
          >
            {[
              { top: 0, left: 0, bt: 7, bl: 7, br: "24px 0 0 0" },
              { top: 0, right: 0, bt: 7, brw: 7, br: "0 24px 0 0" },
              { bottom: 0, left: 0, bb: 7, bl: 7, br: "0 0 0 24px" },
              { bottom: 0, right: 0, bb: 7, brw: 7, br: "0 0 24px 0" },
            ].map((c, idx) => (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  width: 64,
                  height: 64,
                  top: c.top,
                  bottom: c.bottom,
                  left: c.left,
                  right: c.right,
                  borderTop: c.bt ? `${c.bt}px solid ${locked ? C.gold : "#A8FF99"}` : undefined,
                  borderBottom: c.bb ? `${c.bb}px solid ${locked ? C.gold : "#A8FF99"}` : undefined,
                  borderLeft: c.bl ? `${c.bl}px solid ${locked ? C.gold : "#A8FF99"}` : undefined,
                  borderRight: c.brw ? `${c.brw}px solid ${locked ? C.gold : "#A8FF99"}` : undefined,
                  borderRadius: c.br,
                }}
              />
            ))}

            {/* Animated Laser Scan Beam (stops cleanly once locked) */}
            {!locked ? (
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  right: 14,
                  top: `${(10 + scanLineY * 80).toFixed(1)}%`,
                  height: 5,
                  borderRadius: 999,
                  background: "linear-gradient(90deg, transparent, #A8FF99, #FFFFFF, #A8FF99, transparent)",
                  boxShadow: "0 0 20px #8BFF7A",
                }}
              />
            ) : null}
          </div>

          {/* Living Semi peeking bottom-left tracking the QR plaque with wide curious eyes! */}
          <SemiActor
            x={168}
            y={1865}
            size={330}
            rotate={10}
            hops={[{ at: lockAt + 0.08, h: 48 }]}
            pose={{
              eyes: locked ? "happy" : "wide",
              mouth: locked ? "open" : "o",
              mouthOpen: 0.65,
              lookX: locked ? 0.5 : 0.72,
              lookY: -0.65,
              brow: 0.45,
              armL: locked ? 115 : 26,
              armR: locked ? 115 : 58,
              sprout: wobble(frame, lockAt, 20, 3.6, 4.5),
              blinkSeed: 1.5,
            }}
          />

          {/* Result Mini-Card popping at bottom right after lock, then expanding full-screen! */}
          {t >= lockAt + 0.25 ? (
            <div
              style={{
                position: "absolute",
                left: 540 - (380 + morphOut * 160),
                top: 1370 - morphOut * 1370,
                width: 760 + morphOut * 320,
                height: 220 + morphOut * 1700,
                borderRadius: 34 * (1 - morphOut),
                background: C.cream,
                boxShadow: "0 24px 64px rgba(0,0,0,0.38)",
                padding: `${(24 + morphOut * 18).toFixed(0)}px`,
                display: "flex",
                alignItems: morphOut > 0.35 ? "flex-start" : "center",
                gap: 24,
                opacity: prog(frame, lockAt + 0.25, lockAt + 0.42, EASE.out),
                transform: `scale(${(0.92 + 0.08 * spring01(frame, lockAt + 0.25, 220, 19)).toFixed(4)})`,
                overflow: "hidden",
                zIndex: 60,
              }}
            >
              <Img
                src={staticFile("assets/plants/plant_cabai.webp")}
                style={{
                  width: 170 + morphOut * 840,
                  height: 170 + morphOut * 540,
                  borderRadius: 24,
                  objectFit: "cover",
                  flexShrink: 0,
                  opacity: 1 - prog(frame, 8.55, 8.95, EASE.out),
                }}
              />
              <div style={{ opacity: 1 - morphOut * 2.2 }}>
                <div style={{ fontFamily: FONT.ui, fontSize: 22, fontWeight: 800, color: C.brand }}>
                  PROFIL TANAMAN TERBUKA
                </div>
                <div style={{ fontFamily: FONT.display, fontSize: 44, fontWeight: 800, color: C.brandInk, marginTop: 4 }}>
                  Cabai
                </div>
                <div style={{ fontFamily: FONT.ui, fontSize: 24, fontStyle: "italic", color: C.text2 }}>
                  Capsicum annuum
                </div>
              </div>
            </div>
          ) : null}

          {/* Crisp Camera Shutter Flash */}
          {flashOp > 0.01 ? (
            <AbsoluteFill style={{ background: C.white, opacity: flashOp, pointerEvents: "none", zIndex: 70 }} />
          ) : null}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
