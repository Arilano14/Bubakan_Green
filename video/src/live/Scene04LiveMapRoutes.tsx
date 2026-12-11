import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { C, EASE, FONT, FPS, prog, spring01, wobble } from "./theme";
import { BOUNDARY_PATH, GARDEN_PINS, MAP_H, MAP_W } from "./mapData";
import {
  KineticLine,
  LiveBottomNav,
  PointerCursor,
  PopIn,
  Sfx,
  Tactile3DButton,
} from "./MotionKit";
import { SemiActor } from "./SemiRig";

/**
 * Babak 4 (0:26 – 0:36, 600f):
 * LIVE Jelajah Kebun -> Tab pill slides smoothly from "Daftar Kebun" to "Peta Sebaran"
 * -> 3D tilted vector map using the REAL Kelurahan Bubakan GeoJSON boundary!
 * -> All 6 verified garden pins drop & bounce onto their real RW coordinates!
 * -> Cursor taps "Taman Toga RW 3" -> camera zooms in -> Bottom Sheet slides up with real RW 3 photo
 * -> Cursor taps "Buka Rute Google Maps" -> dashed emerald GPS route draws live across Bubakan!
 * -> Bottom CTA morphs smoothly upward into the Search Bar of Babak 5!
 */
export const Scene04LiveMapRoutes: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  const enterP = prog(frame, 0.0, 0.45, EASE.out);
  const tabClickAt = 1.28;
  const tabSlide = prog(frame, tabClickAt, tabClickAt + 0.44, EASE.drawer);

  // Pin drop schedule (staggered 0.16s each across 2.0s - 2.8s)
  const pinDropBase = 1.95;

  // Cursor taps "Taman Toga RW 3" pin at t=4.45s
  const pinTapAt = 4.45;
  const mapZoomP = prog(frame, pinTapAt + 0.06, pinTapAt + 0.72, EASE.inOut);
  const sheetUp = prog(frame, pinTapAt + 0.18, pinTapAt + 0.68, EASE.drawer);

  // Cursor taps "Buka Rute Google Maps" at t=6.78s -> route draws live!
  const routeTapAt = 6.78;
  const routeConfirmed = t >= routeTapAt + 0.12;
  const routeDraw = prog(frame, routeTapAt + 0.1, routeTapAt + 1.35, EASE.out);

  // Match-cut morph (9.1 - 10.0s): clean swipe out into Babak 5 Search Bar
  const exitP = prog(frame, 9.22, 9.95, EASE.inOut);

  // RW 3 pin coordinate in 560×700 map space: (376.5, 273.4)
  // Kelurahan center Urban Farming coordinate: (265.8, 315.1)
  // Authentic curved road path from Kelurahan Bubakan center to Taman Toga RW 3
  const routePath = "M265.8,315.1 C295,310 318,288 338,284 C355,280 366,277 376.5,273.4";

  return (
    <AbsoluteFill style={{ background: C.cream, overflow: "hidden" }}>
      {/* Varied SFX matched to every interaction */}
      <Sfx src="sfx/switch.wav" at={tabClickAt} volume={0.78} />
      <Sfx src="sfx2/zoom_in.wav" at={tabClickAt + 0.16} volume={0.62} />
      <Sfx src="sfx2/pin_drop_1.wav" at={pinDropBase} volume={0.6} />
      <Sfx src="sfx2/pin_drop_2.wav" at={pinDropBase + 0.16} volume={0.6} />
      <Sfx src="sfx2/pin_drop_3.wav" at={pinDropBase + 0.32} volume={0.6} />
      <Sfx src="sfx2/pin_drop_1.wav" at={pinDropBase + 0.48} volume={0.6} />
      <Sfx src="sfx2/pin_drop_2.wav" at={pinDropBase + 0.64} volume={0.6} />
      <Sfx src="sfx2/pin_drop_3.wav" at={pinDropBase + 0.8} volume={0.65} />
      <Sfx src="sfx2/tap.wav" at={pinTapAt} volume={0.82} />
      <Sfx src="sfx2/sheet_up.wav" at={pinTapAt + 0.18} volume={0.7} />
      <Sfx src="sfx2/button_3d.wav" at={routeTapAt} volume={0.85} />
      <Sfx src="sfx2/route_draw.wav" at={routeTapAt + 0.12} volume={0.75} />
      <Sfx src="sfx/ding.wav" at={routeTapAt + 1.2} volume={0.62} />
      <Sfx src="sfx2/swipe.wav" at={9.24} volume={0.68} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${(-exitP * 1080).toFixed(1)}px, 0, 0) scale(${(0.96 + 0.04 * enterP).toFixed(4)})`,
          opacity: enterP,
        }}
      >
        {/* Live Top Header: Jelajah Kebun + Segmented Tab Bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            padding: "82px 48px 26px",
            background: C.cream,
            borderBottom: `2px solid ${C.border}`,
            zIndex: 30,
          }}
        >
          <KineticLine
            at={0.08}
            dur={0.32}
            style={{
              fontFamily: FONT.display,
              fontSize: 54,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: C.brandInk,
            }}
          >
            Jelajah 6 Kebun Warga
          </KineticLine>
          <div style={{ fontFamily: FONT.ui, fontSize: 25, fontWeight: 500, color: C.text2, marginTop: 4 }}>
            Kelurahan Bubakan · RW 01 hingga RW 03
          </div>

          {/* LIVE Sliding Segmented Control: Daftar Kebun <-> Peta Sebaran */}
          <div
            style={{
              marginTop: 26,
              padding: 8,
              borderRadius: 24,
              background: C.mintSoft,
              border: `2px solid ${C.border}`,
              position: "relative",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
            }}
          >
            {/* Sliding Active Pill */}
            <div
              style={{
                position: "absolute",
                top: 8,
                bottom: 8,
                left: 8,
                width: "calc(50% - 8px)",
                borderRadius: 18,
                background: C.brand,
                boxShadow: "0 8px 20px rgba(46, 115, 50, 0.24)",
                transform: `translateX(${(tabSlide * 100).toFixed(2)}%)`,
              }}
            />
            <div
              style={{
                position: "relative",
                zIndex: 2,
                padding: "16px 0",
                textAlign: "center",
                fontFamily: FONT.display,
                fontSize: 28,
                fontWeight: 800,
                color: tabSlide < 0.5 ? C.white : C.brandDeep,
              }}
            >
              Daftar Kebun
            </div>
            <div
              style={{
                position: "relative",
                zIndex: 2,
                padding: "16px 0",
                textAlign: "center",
                fontFamily: FONT.display,
                fontSize: 28,
                fontWeight: 800,
                color: tabSlide >= 0.5 ? C.white : C.brandDeep,
              }}
            >
              Peta Sebaran
            </div>
          </div>
        </div>

        {/* STAGE CONTENT: Cross-glides cleanly from Daftar Kebun (tabSlide=0) to Interactive 3D Map (tabSlide=1) */}
        <div style={{ position: "absolute", top: 326, left: 0, right: 0, bottom: 92, overflow: "hidden" }}>
          {/* TAB 1: Daftar Kebun Live List (slides out left) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              padding: "28px 48px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              transform: `translate3d(${(-tabSlide * 1080).toFixed(1)}px, 0, 0)`,
              opacity: 1 - tabSlide * 0.9,
            }}
          >
            {[
              {
                name: "Urban Farming Kelurahan Bubakan",
                rw: "RW 01",
                tag: "Urban Farming",
                bg: C.mint,
                fg: C.brandDeep,
                img: "assets/lahan/lahan_kelurahan_urban_1.webp",
                addr: "Jl. Raya Bubakan No. 1, Mijen",
              },
              {
                name: "Taman Toga RW 3",
                rw: "RW 03",
                tag: "Taman Toga",
                bg: C.goldPale,
                fg: C.goldInk,
                img: "assets/lahan/lahan_rw3_toga_1.webp",
                addr: "Lingkungan RW 03, Kelurahan Bubakan",
              },
              {
                name: "Taman Toga RW 1",
                rw: "RW 01",
                tag: "Taman Toga",
                bg: C.goldPale,
                fg: C.goldInk,
                img: "assets/lahan/lahan_rw1_toga_1.webp",
                addr: "Lingkungan RW 01, Kelurahan Bubakan",
              },
            ].map((g) => (
              <div
                key={g.name}
                style={{
                  borderRadius: 32,
                  background: C.white,
                  border: `2px solid ${C.border}`,
                  overflow: "hidden",
                  boxShadow: "0 12px 30px rgba(30, 51, 27, 0.06)",
                  display: "flex",
                  alignItems: "center",
                  padding: 18,
                  gap: 22,
                }}
              >
                <Img
                  src={staticFile(g.img)}
                  style={{ width: 200, height: 170, borderRadius: 22, objectFit: "cover", flexShrink: 0 }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ padding: "6px 14px", borderRadius: 999, background: g.bg, fontFamily: FONT.ui, fontSize: 18, fontWeight: 800, color: g.fg }}>
                      {g.tag}
                    </span>
                    <span style={{ fontFamily: FONT.ui, fontSize: 18, fontWeight: 700, color: C.text2 }}>{g.rw}</span>
                  </div>
                  <div style={{ fontFamily: FONT.display, fontSize: 28, fontWeight: 800, color: C.brandInk, marginTop: 10, lineHeight: 1.2 }}>
                    {g.name}
                  </div>
                  <div style={{ fontFamily: FONT.ui, fontSize: 20, color: C.text2, marginTop: 6 }}>{g.addr}</div>
                </div>
              </div>
            ))}
          </div>

          {/* TAB 2: LIVE 3D-TILTED VECTOR MAP OF KELURAHAN BUBAKAN */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, #E8F4E3 0%, #D9EED2 100%)",
              transform: `translate3d(${((1 - tabSlide) * 1080).toFixed(1)}px, 0, 0)`,
              overflow: "hidden",
            }}
          >
            {/* Floating Legend Pills */}
            <div
              style={{
                position: "absolute",
                top: 24,
                left: 36,
                right: 36,
                display: "flex",
                justifyContent: "center",
                gap: 18,
                zIndex: 20,
              }}
            >
              <PopIn at={1.75} spring fromY={14} fromScale={0.9}>
                <div
                  style={{
                    padding: "12px 24px",
                    borderRadius: 999,
                    background: C.white,
                    border: `2px solid ${C.brand}`,
                    boxShadow: "0 10px 24px rgba(24,51,30,0.1)",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: FONT.display,
                    fontSize: 24,
                    fontWeight: 800,
                    color: C.brandDeep,
                  }}
                >
                  <div style={{ width: 16, height: 16, borderRadius: 999, background: C.brand }} />
                  3 Urban Farming
                </div>
              </PopIn>
              <PopIn at={1.92} spring fromY={14} fromScale={0.9}>
                <div
                  style={{
                    padding: "12px 24px",
                    borderRadius: 999,
                    background: C.white,
                    border: `2px solid ${C.goldDeep}`,
                    boxShadow: "0 10px 24px rgba(24,51,30,0.1)",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: FONT.display,
                    fontSize: 24,
                    fontWeight: 800,
                    color: C.goldInk,
                  }}
                >
                  <div style={{ width: 16, height: 16, borderRadius: 999, background: C.goldDeep }} />
                  3 Taman Toga
                </div>
              </PopIn>
            </div>

            {/* 3D Tilted Map Plane (zooms smoothly onto Taman Toga RW 3 when tapped!) */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                perspective: 1200,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: MAP_W * 1.68,
                  height: MAP_H * 1.68,
                  position: "relative",
                  transform: `translate3d(${(-mapZoomP * 110).toFixed(1)}px, ${(-70 - mapZoomP * 165).toFixed(1)}px, 0) scale(${(
                    1 +
                    mapZoomP * 0.44
                  ).toFixed(4)}) rotateX(${(22 - mapZoomP * 10).toFixed(2)}deg) rotateZ(${(-4 + mapZoomP * 4).toFixed(2)}deg)`,
                }}
              >
                <svg
                  width="100%"
                  height="100%"
                  viewBox={`0 0 ${MAP_W} ${MAP_H}`}
                  style={{ overflow: "visible" }}
                >
                  {/* Subtle map grid roads */}
                  <g stroke="rgba(46, 115, 50, 0.14)" strokeWidth="2.5" fill="none">
                    <path d="M60,290 C160,305 280,315 470,260" strokeWidth="6" stroke="rgba(255,255,255,0.85)" />
                    <path d="M230,110 C240,240 250,360 220,540" strokeWidth="5.5" stroke="rgba(255,255,255,0.82)" />
                    <path d="M120,420 C240,425 320,395 450,350" strokeWidth="4" stroke="rgba(255,255,255,0.72)" />
                  </g>

                  {/* AUTHENTIC KELURAHAN BUBAKAN POLYGON BOUNDARY FROM GEOJSON */}
                  <path
                    d={BOUNDARY_PATH}
                    fill="rgba(78, 148, 64, 0.17)"
                    stroke={C.brandDeep}
                    strokeWidth="4.2"
                    strokeDasharray="10 7"
                  />

                  {/* Subtle district watermark */}
                  <text
                    x="275"
                    y="380"
                    textAnchor="middle"
                    fill="rgba(30, 51, 27, 0.22)"
                    fontSize="24"
                    fontWeight="800"
                    fontFamily={FONT.display}
                    letterSpacing="4"
                  >
                    KELURAHAN BUBAKAN
                  </text>

                  {/* ANIMATED DASHED GPS ROUTE drawn live when user clicks Google Maps! */}
                  {routeDraw > 0.01 ? (
                    <>
                      <path
                        d={routePath}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray="180"
                        strokeDashoffset={(180 * (1 - routeDraw)).toFixed(1)}
                      />
                      <path
                        d={routePath}
                        fill="none"
                        stroke={C.teal}
                        strokeWidth="6.5"
                        strokeLinecap="round"
                        strokeDasharray="12 10"
                        strokeDashoffset={(180 * (1 - routeDraw)).toFixed(1)}
                      />
                      {/* Start blue GPS dot at Kelurahan center */}
                      <circle cx="265.8" cy="315.1" r="10" fill="#2563EB" stroke="#FFFFFF" strokeWidth="3.5" />
                    </>
                  ) : null}

                  {/* ALL 6 REAL GARDEN PINS dropping onto exact Bubakan coordinates */}
                  {GARDEN_PINS.map((pin, idx) => {
                    const dropAt = pinDropBase + idx * 0.16;
                    const p = spring01(frame, dropAt, 220, 15);
                    const vis = prog(frame, dropAt, dropAt + 0.08, EASE.out);
                    if (vis <= 0.01) return null;
                    const isRw3 = pin.id === "toga_rw3";
                    const selected = isRw3 && t >= pinTapAt;
                    const fill = pin.kind === "uf" ? C.brand : C.goldDeep;
                    const ringP = prog(frame, dropAt + 0.06, dropAt + 0.55, EASE.out);
                    const dropY = (1 - p) * -90;
                    const pinScale = selected ? 1.32 : 1;

                    return (
                      <g key={pin.id} transform={`translate(${pin.x}, ${pin.y})`} opacity={vis}>
                        {/* Ground ripple on landing */}
                        {ringP < 0.98 ? (
                          <ellipse
                            cx="0"
                            cy="0"
                            rx={8 + ringP * 26}
                            ry={4 + ringP * 11}
                            fill="none"
                            stroke={fill}
                            strokeWidth="2.5"
                            opacity={1 - ringP}
                          />
                        ) : null}
                        {/* Ground shadow */}
                        <ellipse cx="0" cy="2" rx={11 * p} ry={4.5 * p} fill="rgba(20,49,27,0.24)" />
                        {/* Pin teardrop */}
                        <g transform={`translate(0, ${dropY.toFixed(1)}) scale(${pinScale})`}>
                          <path
                            d="M0,-36 C-12,-36 -20,-27 -20,-16 C-20,-5 0,0 0,0 C0,0 20,-5 20,-16 C20,-27 12,-36 0,-36 Z"
                            fill={fill}
                            stroke="#FFFFFF"
                            strokeWidth="3.2"
                          />
                          <circle cx="0" cy="-18" r="6.5" fill="#FFFFFF" />
                        </g>
                        {/* Crisp highlight badge above RW 3 when selected */}
                        {selected ? (
                          <g transform="translate(0, -58)">
                            <rect x="-78" y="-22" width="156" height="32" rx="16" fill={C.night} />
                            <text
                              x="0"
                              y="-1"
                              textAnchor="middle"
                              fill="#FFFFFF"
                              fontSize="13.5"
                              fontWeight="800"
                              fontFamily={FONT.display}
                            >
                              Taman Toga RW 3
                            </text>
                          </g>
                        ) : null}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* LIVE BOTTOM SHEET sliding up when Taman Toga RW 3 is tapped */}
            <div
              style={{
                position: "absolute",
                left: 34,
                right: 34,
                bottom: 24,
                borderRadius: 38,
                background: C.white,
                border: `2px solid ${C.border}`,
                boxShadow: "0 26px 64px rgba(18, 42, 22, 0.24)",
                padding: "26px 28px 28px",
                transform: `translate3d(0, ${((1 - sheetUp) * 560).toFixed(1)}px, 0)`,
                zIndex: 28,
              }}
            >
              {/* Drag handle */}
              <div style={{ width: 64, height: 6, borderRadius: 999, background: "#D7E2D2", margin: "0 auto 18px" }} />
              <div style={{ display: "flex", gap: 22, alignItems: "center" }}>
                <Img
                  src={staticFile("assets/lahan/lahan_rw3_toga_1.webp")}
                  style={{ width: 190, height: 158, borderRadius: 24, objectFit: "cover", flexShrink: 0 }}
                />
                <div style={{ flex: 1 }}>
                  <span
                    style={{
                      padding: "6px 16px",
                      borderRadius: 999,
                      background: C.goldPale,
                      fontFamily: FONT.ui,
                      fontSize: 18,
                      fontWeight: 800,
                      color: C.goldInk,
                    }}
                  >
                    Taman Toga · RW 03
                  </span>
                  <div style={{ fontFamily: FONT.display, fontSize: 34, fontWeight: 800, color: C.brandInk, marginTop: 8 }}>
                    Taman Toga RW 3
                  </div>
                  <div style={{ fontFamily: FONT.ui, fontSize: 21, color: C.text2, marginTop: 4 }}>
                    Lingkungan RW 03, Kelurahan Bubakan
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 22 }}>
                <Tactile3DButton
                  pressAt={routeTapAt}
                  bg={routeConfirmed ? C.brand : C.night}
                  rim={routeConfirmed ? C.brandDeep : "#0B1D0F"}
                  rimHeight={8}
                  radius={24}
                  padding="22px 28px"
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C8.1 2 5 5.1 5 9C5 14.3 12 22 12 22C12 22 19 14.3 19 9C19 5.1 15.9 2 12 2Z" fill={C.gold} />
                    <circle cx="12" cy="9" r="2.8" fill={C.night} />
                  </svg>
                  <span style={{ fontSize: 28 }}>
                    {routeConfirmed ? "Rute Google Maps Terbuka ✓" : "Buka Rute Google Maps"}
                  </span>
                </Tactile3DButton>
              </div>
            </div>

            {/* Living Semi peeking right above the bottom sheet, pointing toward the animated GPS route! */}
            {sheetUp > 0.2 ? (
              <SemiActor
                x={145}
                y={1095 + (1 - sheetUp) * 520}
                size={235}
                hops={[{ at: routeTapAt + 0.15, h: 36 }]}
                pose={{
                  eyes: routeConfirmed ? "happy" : "open",
                  mouth: routeConfirmed ? "open" : "smile",
                  mouthOpen: 0.62,
                  lookX: 0.72,
                  lookY: -0.45,
                  armL: 24,
                  armR: routeConfirmed ? 132 : 95,
                  sprout: wobble(frame, routeTapAt, 18, 3.4, 4.5),
                  blinkSeed: 0.7,
                }}
              />
            ) : null}
          </div>
        </div>

        <LiveBottomNav active="lokasi" />

        {/* Cursor 1: clicks "Peta Sebaran" tab */}
        <PointerCursor
          fromX={420}
          fromY={660}
          toX={790}
          toY={260}
          moveAt={0.75}
          tapAt={tabClickAt}
          exitAt={1.85}
          rippleColor={C.gold}
          size={58}
        />

        {/* Cursor 2: taps "Taman Toga RW 3" pin on the 3D Bubakan map */}
        <PointerCursor
          fromX={360}
          fromY={1180}
          toX={705}
          toY={915}
          moveAt={3.75}
          tapAt={pinTapAt}
          exitAt={5.05}
          rippleColor={C.goldDeep}
          size={58}
        />

        {/* Cursor 3: taps "Buka Rute Google Maps" button inside bottom sheet */}
        <PointerCursor
          fromX={790}
          fromY={1260}
          toX={540}
          toY={1712}
          moveAt={6.15}
          tapAt={routeTapAt}
          exitAt={7.6}
          rippleColor={C.gold}
          size={58}
        />
      </div>
    </AbsoluteFill>
  );
};
