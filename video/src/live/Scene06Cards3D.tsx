import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, EASE, FONT, FPS, prog, wobble } from "./theme";
import {
  KineticLine,
  PointerCursor,
  Sfx,
  Tactile3DButton,
} from "./MotionKit";
import { SemiActor } from "./SemiRig";

const OFFLINE_ITEMS = [
  { name: "Cabai", sub: "Capsicum annuum", img: "assets/plants/plant_cabai.webp" },
  { name: "Jahe", sub: "Zingiber officinale", img: "assets/plants/plant_jahe.webp" },
  { name: "Kangkung", sub: "Ipomoea aquatica", img: "assets/plants/plant_kangkung.webp" },
  { name: "Kunyit", sub: "Curcuma longa", img: "assets/plants/plant_kunyit.webp" },
  { name: "Sereh", sub: "Cymbopogon citratus", img: "assets/plants/plant_sereh.webp" },
] as const;

/**
 * Babak 6 (0:46 – 0:53, 420f):
 * Inspired directly by kaGP7tuTmeE 3D Z-axis Floating UI Card Rail!
 * - Card 1 (Kelola Mandiri): Cursor clicks "Cetak Label QR" -> physical QR label smoothly prints/extrudes out of slot!
 * - Z-depth swap -> Card 2 (Mode Offline & Web) glides forward into sharp focus:
 *   Wi-Fi signal cuts out with red slash -> SemiRig gasps looking up -> "Siap Offline" toggle flips ON
 *   -> Semi smiles & waves while the plant list inside Card 2 keeps scrolling smoothly!
 */
export const Scene06Cards3D: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  const enterP = prog(frame, 0.0, 0.5, EASE.out);

  // Beat A (0 - 3.25s): Card 1 (Admin Print QR) in sharp focus; Card 2 behind in 3D depth
  const printTapAt = 1.28;
  const printSlide = prog(frame, printTapAt + 0.14, printTapAt + 1.25, EASE.out);

  // Beat B (3.25 - 7.0s): 3D Camera Rail Swap — Card 1 recedes back-left, Card 2 glides forward!
  const swapAt = 3.2;
  const swapP = prog(frame, swapAt, swapAt + 0.65, EASE.inOut);

  // Inside Card 2: Wi-Fi disconnects at 4.02s, Offline toggle flips ON at 4.78s, list scrolls live!
  const wifiOffAt = 4.02;
  const wifiSlash = prog(frame, wifiOffAt, wifiOffAt + 0.34, EASE.out);
  const toggleAt = 4.78;
  const toggleP = prog(frame, toggleAt, toggleAt + 0.3, EASE.out);
  const offlineOn = t >= toggleAt + 0.08;
  const liveScrollY = -prog(frame, toggleAt + 0.22, 6.65, EASE.out) * 235;

  // Card 1 3D spatial transforms
  const c1X = -swapP * 320;
  const c1Y = (1 - enterP) * 90 - swapP * 220;
  const c1Scale = (0.94 + 0.06 * enterP) * (1 - swapP * 0.24);
  const c1RotY = -6 - swapP * 14;
  const c1RotX = 4 + swapP * 6;
  const c1Op = 1 - swapP * 0.62;

  // Card 2 3D spatial transforms (glides from depth right-top straight into hero center!)
  const c2X = (1 - swapP) * 290;
  const c2Y = (1 - swapP) * -230;
  const c2Scale = 0.76 + swapP * 0.24;
  const c2RotY = (1 - swapP) * 18 - 4 * swapP;
  const c2RotX = (1 - swapP) * 10 + 3 * swapP;
  const c2Op = 0.48 + swapP * 0.52;

  // Semi reacts to Wi-Fi cutting out, then celebrates Offline Mode!
  const semiGasping = t >= wifiOffAt && t < toggleAt + 0.08;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(175deg, #F3FBF0 0%, #E2F4DC 52%, #D7EED0 100%)",
        overflow: "hidden",
      }}
    >
      {/* Varied SFX matched 1:1 to every physical action */}
      <Sfx src="sfx2/zoom_out.wav" at={0.04} volume={0.62} />
      <Sfx src="sfx2/button_3d.wav" at={printTapAt} volume={0.85} />
      <Sfx src="sfx2/print.wav" at={printTapAt + 0.14} volume={0.78} />
      <Sfx src="sfx2/swipe.wav" at={swapAt} volume={0.74} />
      <Sfx src="sfx2/wifi_off.wav" at={wifiOffAt} volume={0.76} />
      <Sfx src="sfx/switch.wav" at={toggleAt} volume={0.85} />
      <Sfx src="sfx/ding.wav" at={toggleAt + 0.12} volume={0.65} />
      <Sfx src="sfx2/scroll.wav" at={toggleAt + 0.26} volume={0.72} />

      {/* Top Crisp Minimal Commercial Headline (swaps cleanly between Beat A & Beat B) */}
      <div style={{ position: "absolute", top: 96, left: 64, right: 64, textAlign: "center", zIndex: 35 }}>
        {swapP < 0.5 ? (
          <div style={{ opacity: 1 - swapP * 2 }}>
            <KineticLine
              at={0.1}
              dur={0.32}
              style={{
                fontFamily: FONT.display,
                fontSize: 72,
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.032em",
                color: C.brandInk,
              }}
            >
              Kelola Mandiri.
            </KineticLine>
            <div style={{ fontFamily: FONT.ui, fontSize: 30, fontWeight: 600, color: C.text2, marginTop: 10 }}>
              Kader kelurahan cetak label QR kapan saja.
            </div>
          </div>
        ) : (
          <div style={{ opacity: (swapP - 0.5) * 2 }}>
            <div
              style={{
                fontFamily: FONT.display,
                fontSize: 70,
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.032em",
                color: C.brandInk,
              }}
            >
              Tanpa Sinyal?
            </div>
            <div
              style={{
                fontFamily: FONT.display,
                fontSize: 70,
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: "-0.032em",
                color: C.brand,
              }}
            >
              Tetap Jalan!
            </div>
          </div>
        )}
      </div>

      {/* 3D FLOATING UI CARD RAIL (kaGP7tuTmeE spatial depth) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 1500,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 140,
        }}
      >
        {/* 3D CARD 1: ADMIN KELURAHAN + LIVE QR LABEL PRINTER */}
        <div
          style={{
            position: "absolute",
            width: 780,
            transform: `translate3d(${c1X.toFixed(1)}px, ${c1Y.toFixed(1)}px, 0) scale(${c1Scale.toFixed(4)}) rotateY(${c1RotY.toFixed(2)}deg) rotateX(${c1RotX.toFixed(2)}deg)`,
            opacity: c1Op,
            zIndex: swapP < 0.5 ? 20 : 10,
          }}
        >
          <div
            style={{
              padding: "36px 36px 34px",
              borderRadius: 42,
              background: C.white,
              border: `2.5px solid ${C.border}`,
              boxShadow: "0 34px 80px rgba(20, 49, 27, 0.16)",
              position: "relative",
              zIndex: 2,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: FONT.ui, fontSize: 20, fontWeight: 800, color: C.brand, letterSpacing: "0.06em" }}>
                  PANEL KELURAHAN
                </div>
                <div style={{ fontFamily: FONT.display, fontSize: 40, fontWeight: 800, color: C.brandInk, marginTop: 4 }}>
                  Manajemen Kebun
                </div>
              </div>
              <div
                style={{
                  padding: "12px 20px",
                  borderRadius: 18,
                  background: C.mint,
                  fontFamily: FONT.display,
                  fontSize: 21,
                  fontWeight: 800,
                  color: C.brandDeep,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                6 Kebun · 32 Tanaman
              </div>
            </div>

            {/* Clean Admin Action Summary */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 26 }}>
              {[
                { t: "Tambah Tanaman", s: "Data botani & foto" },
                { t: "Perbarui Kebun RW", s: "Lokasi & status lahan" },
              ].map((it) => (
                <div key={it.t} style={{ padding: "20px 22px", borderRadius: 24, background: C.mintSoft, border: `1.5px solid ${C.border}` }}>
                  <div style={{ fontFamily: FONT.display, fontSize: 24, fontWeight: 800, color: C.brandInk }}>{it.t}</div>
                  <div style={{ fontFamily: FONT.ui, fontSize: 19, color: C.text2, marginTop: 4 }}>{it.s}</div>
                </div>
              ))}
            </div>

            {/* Live Clickable Print QR Button */}
            <div style={{ marginTop: 26 }}>
              <Tactile3DButton
                pressAt={printTapAt}
                bg={C.brandBtn}
                rim={C.brandDeep}
                rimHeight={8}
                radius={24}
                padding="22px 28px"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <rect x="6" y="3" width="12" height="5" rx="1" stroke="#FFF" strokeWidth="2.2" />
                  <rect x="3" y="8" width="18" height="9" rx="2.5" stroke="#FFF" strokeWidth="2.2" />
                  <rect x="7" y="13" width="10" height="8" rx="1" fill="#FFF" />
                </svg>
                <span style={{ fontSize: 28 }}>Cetak Label QR Resmi</span>
              </Tactile3DButton>
            </div>

            {/* Physical Printer Output Slot at Bottom Rim */}
            <div style={{ height: 10, borderRadius: 999, background: "#1B331F", marginTop: 28, opacity: 0.85 }} />
          </div>

          {/* LIVE EXTRUDING PRINTED QR GARDEN LABEL sliding out of the printer slot! */}
          <div
            style={{
              width: 500,
              margin: "-12px auto 0",
              overflow: "hidden",
              position: "relative",
              zIndex: 1,
            }}
          >
            <div
              style={{
                padding: "24px 28px",
                borderRadius: "0 0 32px 32px",
                background: C.creamCard,
                border: `3px solid ${C.brand}`,
                borderTop: "none",
                boxShadow: "0 24px 50px rgba(20, 49, 27, 0.18)",
                display: "flex",
                alignItems: "center",
                gap: 24,
                transform: `translateY(${((1 - printSlide) * -230).toFixed(1)}px)`,
                opacity: printSlide > 0.02 ? 1 : 0,
              }}
            >
              <Img
                src={staticFile("assets/qr/qr_plant_cabai.png")}
                style={{ width: 136, height: 136, objectFit: "contain", flexShrink: 0 }}
              />
              <div>
                <span style={{ padding: "5px 14px", borderRadius: 999, background: C.gold, fontFamily: FONT.display, fontSize: 16, fontWeight: 800, color: C.brandInk }}>
                  SIAP TEMPEL DI KEBUN
                </span>
                <div style={{ fontFamily: FONT.display, fontSize: 34, fontWeight: 800, color: C.brandInk, marginTop: 8 }}>
                  CABAI
                </div>
                <div style={{ fontFamily: FONT.ui, fontSize: 20, fontWeight: 600, color: C.text2 }}>
                  Capsicum annuum · RW 01
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3D CARD 2: MODE OFFLINE & WEB ACCESS (glides forward into focus!) */}
        <div
          style={{
            position: "absolute",
            width: 800,
            transform: `translate3d(${c2X.toFixed(1)}px, ${c2Y.toFixed(1)}px, 0) scale(${c2Scale.toFixed(4)}) rotateY(${c2RotY.toFixed(2)}deg) rotateX(${c2RotX.toFixed(2)}deg)`,
            opacity: c2Op,
            zIndex: swapP >= 0.5 ? 22 : 8,
          }}
        >
          <div
            style={{
              padding: "34px 36px 36px",
              borderRadius: 44,
              background: C.white,
              border: `3px solid ${offlineOn ? C.brand : C.border}`,
              boxShadow: "0 36px 84px rgba(18, 42, 22, 0.20)",
            }}
          >
            {/* Top Status Bar with Animated Red Wi-Fi Slash! */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 22, borderBottom: `2px solid ${C.border}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 20,
                    background: wifiSlash > 0.2 ? "#FEECEB" : C.mint,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path d="M2 8.8C7.5 4.2 16.5 4.2 22 8.8" stroke={wifiSlash > 0.2 ? C.red : C.brand} strokeWidth="2.4" strokeLinecap="round" opacity={wifiSlash > 0.2 ? 0.45 : 1} />
                    <path d="M5.5 12.6C9.2 9.5 14.8 9.5 18.5 12.6" stroke={wifiSlash > 0.2 ? C.red : C.brand} strokeWidth="2.4" strokeLinecap="round" opacity={wifiSlash > 0.2 ? 0.45 : 1} />
                    <circle cx="12" cy="18" r="2.2" fill={wifiSlash > 0.2 ? C.red : C.brand} />
                    {wifiSlash > 0.01 ? (
                      <line
                        x1="3"
                        y1="3"
                        x2={(3 + 18 * wifiSlash).toFixed(1)}
                        y2={(3 + 18 * wifiSlash).toFixed(1)}
                        stroke={C.red}
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    ) : null}
                  </svg>
                </div>
                <div>
                  <div style={{ fontFamily: FONT.display, fontSize: 28, fontWeight: 800, color: wifiSlash > 0.2 ? C.red : C.brandInk }}>
                    {wifiSlash > 0.2 ? "Sinyal Terputus" : "Terhubung"}
                  </div>
                  <div style={{ fontFamily: FONT.ui, fontSize: 19, color: C.text2 }}>
                    bubakan-green.web.app
                  </div>
                </div>
              </div>

              {/* LIVE TACTILE OFFLINE TOGGLE SWITCH */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "10px 18px 10px 12px",
                  borderRadius: 999,
                  background: offlineOn ? C.mint : "#F1F3EF",
                }}
              >
                <div
                  style={{
                    width: 108,
                    height: 52,
                    borderRadius: 999,
                    padding: 6,
                    background: offlineOn ? C.brand : "#CBD6C7",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 999,
                      background: C.white,
                      boxShadow: "0 4px 10px rgba(0,0,0,0.16)",
                      transform: `translateX(${(toggleP * 56).toFixed(1)}px)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONT.display,
                      fontSize: 22,
                      fontWeight: 800,
                      color: offlineOn ? C.brand : C.text2,
                    }}
                  >
                    {offlineOn ? "✓" : ""}
                  </div>
                </div>
                <span style={{ fontFamily: FONT.display, fontSize: 24, fontWeight: 800, color: offlineOn ? C.brandDeep : C.text2 }}>
                  Siap Offline
                </span>
              </div>
            </div>

            {/* LIVE SCROLLING PLANT FEED INSIDE OFFLINE CARD (proving it still works smoothly!) */}
            <div style={{ height: 390, overflow: "hidden", marginTop: 22, position: "relative" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                  transform: `translate3d(0, ${liveScrollY.toFixed(1)}px, 0)`,
                }}
              >
                {OFFLINE_ITEMS.map((item) => (
                  <div
                    key={item.name}
                    style={{
                      padding: "16px 20px",
                      borderRadius: 24,
                      background: C.cream,
                      border: `1.5px solid ${C.border}`,
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                    }}
                  >
                    <Img
                      src={staticFile(item.img)}
                      style={{ width: 84, height: 84, borderRadius: 18, objectFit: "cover", flexShrink: 0 }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: FONT.display, fontSize: 28, fontWeight: 800, color: C.brandInk }}>{item.name}</div>
                      <div style={{ fontFamily: FONT.ui, fontSize: 20, fontStyle: "italic", color: C.text2 }}>{item.sub}</div>
                    </div>
                    <span style={{ padding: "8px 16px", borderRadius: 999, background: C.mint, fontFamily: FONT.ui, fontSize: 18, fontWeight: 800, color: C.brandDeep }}>
                      Tersedia ✓
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean Free & No Ads Promise Bar */}
            <div style={{ display: "flex", gap: 12, marginTop: 22, justifyContent: "center" }}>
              {["Gratis untuk Warga", "Tanpa Iklan", "Web & Android"].map((tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "11px 18px",
                    borderRadius: 999,
                    background: C.mintSoft,
                    border: `1.5px solid ${C.border}`,
                    fontFamily: FONT.display,
                    fontSize: 19,
                    fontWeight: 800,
                    color: C.brandDeep,
                    whiteSpace: "nowrap",
                  }}
                >
                  ✓ {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Living SemiRig reacting bottom-right to Wi-Fi disconnect -> relieved wave on Offline ON! */}
      {swapP > 0.35 ? (
        <SemiActor
          x={910}
          y={1870}
          size={320}
          flip
          opacity={prog(frame, swapAt + 0.25, swapAt + 0.55, EASE.out)}
          hops={[{ at: toggleAt + 0.1, h: 48 }]}
          pose={{
            eyes: semiGasping ? "wide" : offlineOn ? "happy" : "open",
            mouth: semiGasping ? "o" : offlineOn ? "open" : "smile",
            mouthOpen: 0.72,
            lookX: semiGasping ? 0.8 : 0,
            lookY: semiGasping ? -0.8 : 0,
            brow: semiGasping ? 0.7 : 0.3,
            armL: offlineOn ? 132 + Math.sin(t * 12) * 16 : 36,
            armR: semiGasping ? 72 : 30,
            sprout: wobble(frame, semiGasping ? wifiOffAt : toggleAt, 22, 3.6, 4.4),
            blinkSeed: 1.9,
          }}
        />
      ) : null}

      {/* Cursor 1: taps "Cetak Label QR Resmi" on Card 1 */}
      <PointerCursor
        fromX={790}
        fromY={1290}
        toX={540}
        toY={1068}
        moveAt={0.72}
        tapAt={printTapAt}
        exitAt={2.2}
        rippleColor={C.gold}
        size={60}
      />

      {/* Cursor 2: flips "Siap Offline" toggle on Card 2 */}
      <PointerCursor
        fromX={760}
        fromY={1240}
        toX={655}
        toY={748}
        moveAt={4.2}
        tapAt={toggleAt}
        exitAt={5.6}
        rippleColor={C.brand}
        size={60}
      />
    </AbsoluteFill>
  );
};
