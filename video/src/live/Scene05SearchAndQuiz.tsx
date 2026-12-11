import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, EASE, FONT, FPS, prog, wobble } from "./theme";
import {
  CountUp,
  LeafConfetti,
  LiveBottomNav,
  PointerCursor,
  PopIn,
  Sfx,
  Tactile3DButton,
} from "./MotionKit";
import { SemiActor } from "./SemiRig";

const CATALOG_PLANTS = [
  { id: "cabai", name: "Cabai", latin: "Capsicum annuum", desc: "Sayuran buah kaya vitamin C", img: "assets/plants/plant_cabai.webp", match: false },
  { id: "jahe", name: "Jahe", latin: "Zingiber officinale", desc: "Rimpang herbal kaya gingerol hangat", img: "assets/plants/plant_jahe.webp", match: true },
  { id: "kangkung", name: "Kangkung", latin: "Ipomoea aquatica", desc: "Sayuran daun hijau bergizi tinggi", img: "assets/plants/plant_kangkung.webp", match: false },
  { id: "sereh", name: "Sereh", latin: "Cymbopogon citratus", desc: "Aromatik dapur & herbal tradisional", img: "assets/plants/plant_sereh.webp", match: false },
] as const;

const QUIZ_OPTS = [
  { k: "A", text: "Bunga mahkota kuning", ok: false },
  { k: "B", text: "Rimpang (akar tinggal)", ok: true },
  { k: "C", text: "Biji buah kering", ok: false },
] as const;

/**
 * Babak 5 (0:36 – 0:46, 600f):
 * LIVE Search Bar typing "J-a-h-e" letter-by-letter -> catalog filters smoothly ->
 * Jahe card executes a genuine 3D Card Flip (rotateY 0 -> 180deg) into the LIVE Duolingo-style Quiz!
 * -> Semi thinks & scans options A -> B -> C -> Cursor clicks Option B (3D rim compresses)
 * -> sound_correct.mp3 + green feedback sheet -> Joyful emerald celebration SCORE 100 + leaping SemiRig!
 */
export const Scene05SearchAndQuiz: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  // Phase 1 (0 - 2.65s): Live typing "Jahe" inside Search Bar + smooth collapse of non-matching rows
  const typedCount = t < 0.55 ? 0 : t < 0.78 ? 1 : t < 1.0 ? 2 : t < 1.22 ? 3 : 4;
  const typedText = "Jahe".slice(0, typedCount);
  const caretOn = Math.floor(t * 2.8) % 2 === 0;
  const filterP = prog(frame, 1.32, 1.88, EASE.drawer);

  // Phase 2 (2.45 - 3.35s): True 3D Card Flip from Jahe Catalog Card into Live Interactive Quiz!
  const flipP = prog(frame, 2.45, 3.25, EASE.inOut);
  const flipDeg = flipP * 180;
  const showQuizFace = flipP >= 0.5;

  // Phase 3 (3.3 - 6.6s): Live Quiz Interaction
  const tapOptAt = 5.05;
  const answered = t >= tapOptAt + 0.1;
  const barScaleX = interpolate(t, [tapOptAt + 0.08, tapOptAt + 0.52], [0.67, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE.out,
  });
  const feedbackSheet = prog(frame, tapOptAt + 0.15, tapOptAt + 0.55, EASE.drawer);

  // Semi eye-tracking scans down A -> B -> C while thinking, then turns happy on correct!
  const quizLookY = !answered ? (t < 3.9 ? -0.25 : t < 4.4 ? 0.1 : 0.35) : 0;

  // Phase 4 (6.55 - 10.0s): Joyful Score 100 Celebration Burst!
  const celebAt = 6.55;
  const celebRadius = prog(frame, celebAt, celebAt + 0.48, EASE.inOut) * 145;
  const rayRot = (t - celebAt) * 16;

  return (
    <AbsoluteFill style={{ background: C.cream, overflow: "hidden" }}>
      {/* Varied SFX + real app sound_correct.mp3 (ZERO Mandarin audio, ZERO backsound) */}
      <Sfx src="sfx2/type_key_1.wav" at={0.55} volume={0.72} />
      <Sfx src="sfx2/type_key_2.wav" at={0.78} volume={0.72} />
      <Sfx src="sfx2/type_key_3.wav" at={1.0} volume={0.72} />
      <Sfx src="sfx2/type_key_1.wav" at={1.22} volume={0.76} />
      <Sfx src="sfx2/swipe.wav" at={1.34} volume={0.58} />
      <Sfx src="sfx2/card_flip.wav" at={2.48} volume={0.82} />
      <Sfx src="sfx/pop_soft.wav" at={3.45} volume={0.52} />
      <Sfx src="sfx/pop_soft.wav" at={3.62} volume={0.52} />
      <Sfx src="sfx/pop_soft.wav" at={3.79} volume={0.52} />
      <Sfx src="sfx2/button_3d.wav" at={tapOptAt} volume={0.85} />
      <Sfx src="audio/sound_correct.mp3" at={tapOptAt + 0.1} volume={0.62} />
      <Sfx src="sfx2/sheet_up.wav" at={tapOptAt + 0.18} volume={0.62} />
      <Sfx src="sfx2/morph_pop.wav" at={celebAt} volume={0.75} />
      <Sfx src="sfx2/hop.wav" at={celebAt + 0.28} volume={0.65} />
      <Sfx src="sfx2/sparkle.wav" at={celebAt + 0.34} volume={0.62} />
      <Sfx src="sfx/triumph_chord.wav" at={celebAt + 0.22} volume={0.76} />

      {/* 3D Perspective Stage for Catalog -> 3D Card Flip -> Live Quiz */}
      <div style={{ position: "absolute", inset: 0, perspective: 1600 }}>
        {/* FRONT FACE (0 - 2.85s): LIVE Perpustakaan Botani with Live Typing Search */}
        {!showQuizFace ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: C.cream,
              transform: `rotateY(${flipDeg.toFixed(2)}deg)`,
              backfaceVisibility: "hidden",
            }}
          >
            {/* Header + Live Search Input */}
            <div style={{ padding: "88px 48px 24px" }}>
              <div style={{ fontFamily: FONT.display, fontSize: 52, fontWeight: 800, color: C.brandInk, letterSpacing: "-0.03em" }}>
                Perpustakaan Botani
              </div>
              <div style={{ fontFamily: FONT.ui, fontSize: 25, color: C.text2, marginTop: 4 }}>
                Cari tanaman pangan & obat keluarga
              </div>

              {/* LIVE TYPING SEARCH BAR */}
              <div
                style={{
                  marginTop: 28,
                  padding: "22px 28px",
                  borderRadius: 24,
                  background: C.white,
                  border: `3px solid ${C.brand}`,
                  boxShadow: "0 14px 34px rgba(46, 115, 50, 0.12)",
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="7" stroke={C.brand} strokeWidth="2.6" />
                  <path d="M16.5 16.5L21 21" stroke={C.brand} strokeWidth="2.6" strokeLinecap="round" />
                </svg>
                <div style={{ fontFamily: FONT.display, fontSize: 34, fontWeight: 700, color: C.brandInk, display: "flex", alignItems: "center" }}>
                  <span>{typedText}</span>
                  {typedCount === 0 ? (
                    <span style={{ color: "#9BA997", fontWeight: 500 }}>Cari jahe, kunyit, kencur...</span>
                  ) : null}
                  {caretOn ? (
                    <span
                      style={{
                        display: "inline-block",
                        width: 4,
                        height: 38,
                        background: C.brand,
                        marginLeft: 3,
                        borderRadius: 2,
                      }}
                    />
                  ) : null}
                </div>
              </div>
            </div>

            {/* LIVE FILTERING PLANT LIST (non-matches smoothly collapse & slide away, Jahe glides to top!) */}
            <div style={{ padding: "12px 48px", display: "flex", flexDirection: "column", gap: 20 }}>
              {CATALOG_PLANTS.map((pl) => {
                const collapse = pl.match ? 0 : filterP;
                const h = pl.match ? 220 + filterP * 110 : 210 * (1 - collapse);
                const rowOp = pl.match ? 1 : Math.max(0, 1 - collapse * 1.35);
                if (h < 2 || rowOp <= 0.01) return null;
                return (
                  <div
                    key={pl.id}
                    style={{
                      height: h,
                      borderRadius: 32,
                      background: C.white,
                      border: `2.5px solid ${pl.match && filterP > 0.4 ? C.brand : C.border}`,
                      boxShadow: pl.match && filterP > 0.4 ? "0 20px 48px rgba(46, 115, 50, 0.16)" : "0 8px 22px rgba(30,51,27,0.05)",
                      padding: `${(22 * (1 - collapse)).toFixed(1)}px 26px`,
                      display: "flex",
                      alignItems: "center",
                      gap: 24,
                      overflow: "hidden",
                      opacity: rowOp,
                      transform: `scale(${(1 - collapse * 0.08).toFixed(4)})`,
                    }}
                  >
                    <Img
                      src={staticFile(pl.img)}
                      style={{
                        width: pl.match ? 168 + filterP * 44 : 160,
                        height: pl.match ? 168 + filterP * 44 : 160,
                        borderRadius: 24,
                        objectFit: "cover",
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: FONT.display, fontSize: pl.match ? 38 + filterP * 10 : 34, fontWeight: 800, color: C.brandInk }}>
                        {pl.name}
                      </div>
                      <div style={{ fontFamily: FONT.ui, fontSize: 22, fontStyle: "italic", color: C.text2, marginTop: 2 }}>
                        {pl.latin}
                      </div>
                      <div style={{ fontFamily: FONT.ui, fontSize: 22, color: C.text2, marginTop: 8 }}>{pl.desc}</div>
                      {pl.match && filterP > 0.55 ? (
                        <div
                          style={{
                            display: "inline-block",
                            marginTop: 14,
                            padding: "10px 22px",
                            borderRadius: 999,
                            background: C.brand,
                            fontFamily: FONT.display,
                            fontSize: 22,
                            fontWeight: 800,
                            color: C.white,
                          }}
                        >
                          Uji Kuis Tanaman →
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            <LiveBottomNav active="katalog" />
          </div>
        ) : (
          /* BACK FACE (2.85 - 6.8s): LIVE DUOLINGO-STYLE INTERACTIVE QUIZ! */
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: C.mintSoft,
              transform: `rotateY(${(flipDeg - 180).toFixed(2)}deg)`,
              backfaceVisibility: "hidden",
              padding: "94px 56px 96px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Top Live Quiz Progress Rail */}
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ fontFamily: FONT.display, fontSize: 28, fontWeight: 800, color: C.brandDeep }}>
                  Kuis Tanaman · Jahe
                </span>
                <span style={{ fontFamily: FONT.display, fontSize: 28, fontWeight: 800, color: C.text2, fontVariantNumeric: "tabular-nums" }}>
                  {answered ? "3 / 3" : "2 / 3"}
                </span>
              </div>
              <div style={{ width: "100%", height: 20, borderRadius: 999, background: "#D8E8D0", overflow: "hidden" }}>
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${C.brand}, #67C552)`,
                    transformOrigin: "left center",
                    transform: `scaleX(${barScaleX.toFixed(4)})`,
                  }}
                />
              </div>
            </div>

            {/* Question Stage + Living Thinking SemiRig */}
            <div
              style={{
                position: "relative",
                padding: "42px 38px 46px",
                borderRadius: 42,
                background: C.white,
                border: `2.5px solid ${C.border}`,
                boxShadow: "0 24px 60px rgba(24, 51, 30, 0.09)",
              }}
            >
              {/* Semi thinking right beside the Jahe question! */}
              <div style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 34 }}>
                <div
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: 28,
                    overflow: "hidden",
                    border: `3px solid ${C.gold}`,
                    flexShrink: 0,
                  }}
                >
                  <Img src={staticFile("assets/plants/plant_jahe.webp")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ fontFamily: FONT.display, fontSize: 38, fontWeight: 800, lineHeight: 1.24, color: C.brandInk, paddingRight: 110 }}>
                  Bagian Jahe untuk minuman herbal hangat?
                </div>
              </div>

              <SemiActor
                x={872}
                y={184}
                size={182}
                flip
                hops={[{ at: tapOptAt + 0.12, h: 32 }]}
                pose={{
                  eyes: answered ? "happy" : "open",
                  mouth: answered ? "open" : "flat",
                  mouthOpen: 0.7,
                  lookX: answered ? 0 : 0.45,
                  lookY: quizLookY,
                  brow: answered ? 0.4 : 0.1,
                  browTilt: answered ? 0 : 12,
                  armL: answered ? 132 : 28,
                  armR: answered ? 132 : 52,
                  headTilt: answered ? 0 : -6,
                  sprout: wobble(frame, tapOptAt + 0.1, 20, 3.6, 4.5),
                  blinkSeed: 1.2,
                }}
              />

              {/* 3 Chunky Tactile 3D Option Buttons */}
              <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                {QUIZ_OPTS.map((opt, idx) => {
                  const win = opt.ok && answered;
                  return (
                    <PopIn key={opt.k} at={3.4 + idx * 0.14} fromY={22} fromScale={0.94}>
                      <Tactile3DButton
                        pressAt={opt.ok ? tapOptAt : -99}
                        bg={win ? "#E4F7DD" : C.white}
                        rim={win ? C.brandDeep : "#CFDFC7"}
                        color={C.brandInk}
                        rimHeight={9}
                        radius={26}
                        padding="24px 26px"
                        style={{ border: `3px solid ${win ? C.brand : "#D3E2CB"}` }}
                      >
                        <div style={{ width: "100%", display: "flex", alignItems: "center", gap: 22 }}>
                          <div
                            style={{
                              width: 58,
                              height: 58,
                              borderRadius: 18,
                              background: win ? C.brand : C.mint,
                              color: win ? C.white : C.brandDeep,
                              fontFamily: FONT.display,
                              fontSize: 28,
                              fontWeight: 800,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            {win ? "✓" : opt.k}
                          </div>
                          <span style={{ fontFamily: FONT.display, fontSize: 32, fontWeight: 700, color: C.brandInk }}>
                            {opt.text}
                          </span>
                        </div>
                      </Tactile3DButton>
                    </PopIn>
                  );
                })}
              </div>
            </div>

            {/* Reserved Fixed Bottom Feedback Slot (ZERO layout shift!) */}
            <div style={{ height: 136, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div
                style={{
                  width: "100%",
                  padding: "26px 34px",
                  borderRadius: 30,
                  background: C.brand,
                  color: C.white,
                  boxShadow: "0 20px 44px rgba(46, 115, 50, 0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: feedbackSheet,
                  transform: `translateY(${((1 - feedbackSheet) * 68).toFixed(1)}px)`,
                }}
              >
                <div>
                  <div style={{ fontFamily: FONT.display, fontSize: 34, fontWeight: 800 }}>Tepat Sekali! ✓</div>
                  <div style={{ fontFamily: FONT.ui, fontSize: 22, opacity: 0.92, marginTop: 2 }}>
                    Rimpang jahe kaya senyawa gingerol hangat.
                  </div>
                </div>
                <div
                  style={{
                    padding: "10px 22px",
                    borderRadius: 999,
                    background: C.gold,
                    color: C.brandInk,
                    fontFamily: FONT.display,
                    fontSize: 26,
                    fontWeight: 800,
                  }}
                >
                  +100
                </div>
              </div>
            </div>

            {/* Cursor tapping Option B cleanly dead-center */}
            <PointerCursor
              fromX={790}
              fromY={1420}
              toX={520}
              toY={1000}
              moveAt={4.35}
              tapAt={tapOptAt}
              exitAt={6.15}
              rippleColor={C.brand}
              size={62}
            />
          </div>
        )}
      </div>

      {/* PHASE 4 (6.55 – 10.0s): JOYFUL SCORE 100 CELEBRATION BURST! */}
      {celebRadius > 0.01 ? (
        <AbsoluteFill
          style={{
            background: C.brand,
            clipPath: `circle(${celebRadius.toFixed(2)}% at 50% 54%)`,
            zIndex: 40,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* Soft rotating celebration starburst rays */}
          <svg
            width="1300"
            height="1300"
            viewBox="-500 -500 1000 1000"
            style={{
              position: "absolute",
              opacity: 0.14,
              transform: `rotate(${rayRot.toFixed(1)}deg)`,
              pointerEvents: "none",
            }}
          >
            {Array.from({ length: 12 }, (_, i) => (
              <polygon
                key={i}
                points="0,0 -44,-500 44,-500"
                fill="#FFFFFF"
                transform={`rotate(${i * 30})`}
              />
            ))}
          </svg>

          <LeafConfetti at={celebAt + 0.18} cx={540} cy={830} />

          {/* Leaping Joyful SemiRig with both hands raised! */}
          <SemiActor
            x={540}
            y={940}
            size={455}
            hops={[{ at: celebAt + 0.28, h: 112 }]}
            pose={{
              eyes: "happy",
              mouth: "open",
              mouthOpen: 0.88,
              brow: 0.55,
              armL: 145 + Math.sin(t * 14) * 10,
              armR: 145 + Math.cos(t * 14) * 10,
              legL: 16,
              legR: -16,
              sprout: wobble(frame, celebAt + 0.28, 24, 3.8, 4.0),
              scarf: wobble(frame, celebAt + 0.28, 20, 3.2, 4.0),
              noBlink: true,
            }}
          />

          {/* Crisp Score 100 Card */}
          <PopIn at={celebAt + 0.24} spring fromY={44} fromScale={0.88} style={{ marginTop: 430 }}>
            <div
              style={{
                padding: "36px 76px 40px",
                borderRadius: 46,
                background: C.white,
                boxShadow: "0 30px 70px rgba(15, 50, 18, 0.26)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "10px 28px",
                  borderRadius: 999,
                  background: C.goldPale,
                  fontFamily: FONT.ui,
                  fontSize: 28,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: C.goldInk,
                }}
              >
                SKOR SEMPURNA
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: FONT.display,
                  fontSize: 172,
                  fontWeight: 800,
                  lineHeight: 0.95,
                  letterSpacing: "-0.04em",
                  color: C.brand,
                }}
              >
                <CountUp to={100} at={celebAt + 0.26} dur={0.72} />
              </div>
              <div style={{ marginTop: 10, fontFamily: FONT.display, fontSize: 44, fontWeight: 800, color: C.brandInk }}>
                Luar Biasa!
              </div>
            </div>
          </PopIn>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
