import React from "react";
import { interpolate, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { C, EASE, FONT, FPS, prog, sec, spring01 } from "./theme";
import { SemiRig } from "./SemiRig";

/**
 * One-shot tactile SFX cue (strictly SFX-only — ZERO backsound, ZERO Mandarin audio).
 * Pass path relative to `public/assets/`, e.g. `sfx2/tap.wav`, `sfx/shutter-modern.wav`, `audio/sound_correct.mp3`.
 */
export const Sfx: React.FC<{
  readonly src: string;
  readonly at: number;
  readonly volume?: number;
}> = ({ src, at, volume = 0.72 }) => (
  <Audio src={staticFile(`assets/${src}`)} from={Math.max(0, sec(at))} volume={volume} />
);

/**
 * Crisp masked kinetic text line (zero layout shift: reserves exact box height up-front).
 */
export const KineticLine: React.FC<{
  readonly at: number;
  readonly dur?: number;
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
}> = ({ at, dur = 0.34, style, children }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, at, at + dur, EASE.out);
  const op = prog(frame, at, at + Math.min(dur * 0.45, 0.14), EASE.out);
  return (
    <div style={{ overflow: "hidden", display: "block" }}>
      <div
        style={{
          ...style,
          transform: `translateY(${((1 - p) * 108).toFixed(2)}%)`,
          opacity: op,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Clean pop entrance obeying /review-animations: never starts at scale(0), uses 0.90-0.95 + opacity.
 */
export const PopIn: React.FC<{
  readonly at: number;
  readonly dur?: number;
  readonly fromY?: number;
  readonly fromX?: number;
  readonly fromScale?: number;
  readonly spring?: boolean;
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
}> = ({
  at,
  dur = 0.36,
  fromY = 28,
  fromX = 0,
  fromScale = 0.92,
  spring = false,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const p = spring ? spring01(frame, at, 220, 20) : prog(frame, at, at + dur, EASE.out);
  const op = prog(frame, at, at + Math.min(dur * 0.5, 0.14), EASE.out);
  const sc = fromScale + (1 - fromScale) * p;
  return (
    <div
      style={{
        ...style,
        opacity: op,
        transform: `translate3d(${((1 - p) * fromX).toFixed(1)}px, ${((1 - p) * fromY).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Authentic 3D Tactile Button matching Bubakan Green's Android TactileButton.kt:
 * Bottom 3D rim visibly compresses as the top face depresses on tap.
 */
export const Tactile3DButton: React.FC<{
  readonly pressAt?: number;
  readonly bg: string;
  readonly rim: string;
  readonly color?: string;
  readonly rimHeight?: number;
  readonly radius?: number;
  readonly padding?: string;
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
}> = ({
  pressAt = -99,
  bg,
  rim,
  color = C.white,
  rimHeight = 8,
  radius = 24,
  padding = "18px 28px",
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS - pressAt;
  const press =
    t < -0.04 || t > 0.28
      ? 0
      : interpolate(t, [-0.04, 0.02, 0.11, 0.24], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE.out,
        });

  return (
    <div
      style={{
        position: "relative",
        paddingBottom: rimHeight,
        borderRadius: radius,
        background: rim,
        transform: `scale(${(1 - press * 0.022).toFixed(4)})`,
        ...style,
      }}
    >
      <div
        style={{
          padding,
          borderRadius: radius - 2,
          background: bg,
          color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          fontFamily: FONT.display,
          fontWeight: 800,
          transform: `translateY(${(press * (rimHeight - 1)).toFixed(1)}px)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Crisp vector pointer cursor (Apple/Duolingo SaaS style) with smooth cubic path + press squash + tap ripple.
 */
export const PointerCursor: React.FC<{
  readonly fromX: number;
  readonly fromY: number;
  readonly toX: number;
  readonly toY: number;
  readonly moveAt: number;
  readonly tapAt: number;
  readonly exitAt?: number;
  readonly rippleColor?: string;
  readonly size?: number;
}> = ({
  fromX,
  fromY,
  toX,
  toY,
  moveAt,
  tapAt,
  exitAt = tapAt + 0.55,
  rippleColor = C.gold,
  size = 58,
}) => {
  const frame = useCurrentFrame();
  const moveP = prog(frame, moveAt, Math.max(moveAt + 0.18, tapAt - 0.08), EASE.inOut);
  const x = fromX + (toX - fromX) * moveP;
  const y = fromY + (toY - fromY) * moveP;

  const op =
    prog(frame, moveAt, moveAt + 0.12, EASE.out) *
    (1 - prog(frame, exitAt - 0.18, exitAt, EASE.exit));
  if (op <= 0.005) return null;

  const tTap = frame / FPS - tapAt;
  const press =
    tTap < -0.05 || tTap > 0.28
      ? 0
      : interpolate(tTap, [-0.05, 0.01, 0.1, 0.24], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE.out,
        });
  const ripP = prog(frame, tapAt, tapAt + 0.42, EASE.out);
  const ripOp =
    tTap >= 0 && tTap <= 0.44
      ? interpolate(tTap, [0, 0.06, 0.42], [0, 0.85, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`,
        opacity: op,
        pointerEvents: "none",
        zIndex: 90,
      }}
    >
      {/* Tap ripple centered at pointer tip (0,0) */}
      {ripOp > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: -34,
            top: -34,
            width: 68,
            height: 68,
            borderRadius: 999,
            border: `4.5px solid ${rippleColor}`,
            opacity: ripOp,
            transform: `scale(${(0.45 + ripP * 1.45).toFixed(3)})`,
          }}
        />
      ) : null}
      {/* Crisp vector pointer arrow whose tip sits at (0,0) */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        style={{
          overflow: "visible",
          transformOrigin: "4px 4px",
          transform: `translate(-4px, -4px) scale(${(1 - press * 0.14).toFixed(3)}) rotate(${(-press * 6).toFixed(1)}deg)`,
          filter: "drop-shadow(0 6px 12px rgba(15, 36, 18, 0.28))",
        }}
      >
        <path
          d="M6 4 L6 37 L15.5 28.5 L21.5 41 L27 38.5 L21 26 L33.5 25.5 Z"
          fill="#FFFFFF"
          stroke="#18331E"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

/**
 * Tabular count-up number (zero horizontal width jitter).
 */
export const CountUp: React.FC<{
  readonly to: number;
  readonly at: number;
  readonly dur?: number;
  readonly from?: number;
  readonly style?: React.CSSProperties;
}> = ({ to, at, dur = 0.65, from = 0, style }) => {
  const frame = useCurrentFrame();
  const p = prog(frame, at, at + dur, EASE.out);
  const val = Math.round(from + (to - from) * p);
  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{val}</span>;
};

/**
 * Clean realistic modern smartphone shell for Live Rebuilt UI screens.
 * Supports subtle 3D camera perspective & zoom without static PNG screenshots.
 */
export const PhoneFrame: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly screenBg?: string;
  readonly statusColor?: "light" | "dark";
  readonly showWifiOff?: boolean;
  readonly children: React.ReactNode;
}> = ({
  width = 580,
  height = 1220,
  screenBg = C.cream,
  statusColor = "dark",
  showWifiOff = false,
  children,
}) => {
  const fg = statusColor === "light" ? "#FFFFFF" : C.brandInk;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 68,
        padding: 15,
        background: "linear-gradient(155deg, #323D34 0%, #171F19 52%, #29332B 100%)",
        boxShadow: "0 38px 90px rgba(18, 42, 22, 0.28), inset 0 0 0 2px rgba(255,255,255,0.12)",
        position: "relative",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 54,
          background: screenBg,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {children}

        {/* Status Bar Overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 54,
            padding: "0 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 40,
            pointerEvents: "none",
          }}
        >
          <span style={{ fontFamily: FONT.ui, fontSize: 19, fontWeight: 700, color: fg }}>09:41</span>
          {/* Subtle punch-hole camera */}
          <div style={{ width: 22, height: 22, borderRadius: 999, background: "#141A15" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {showWifiOff ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M2 8.8C7.5 4.2 16.5 4.2 22 8.8" stroke={C.red} strokeWidth="2.4" strokeLinecap="round" opacity="0.45" />
                <path d="M5.5 12.6C9.2 9.5 14.8 9.5 18.5 12.6" stroke={C.red} strokeWidth="2.4" strokeLinecap="round" opacity="0.45" />
                <circle cx="12" cy="18" r="2" fill={C.red} />
                <line x1="3" y1="3" x2="21" y2="21" stroke={C.red} strokeWidth="2.6" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M2 8.8C7.5 4.2 16.5 4.2 22 8.8" stroke={fg} strokeWidth="2.2" strokeLinecap="round" />
                <path d="M5.5 12.6C9.2 9.5 14.8 9.5 18.5 12.6" stroke={fg} strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="12" cy="18" r="2" fill={fg} />
              </svg>
            )}
            <div
              style={{
                width: 28,
                height: 15,
                borderRadius: 4,
                border: `2px solid ${fg}`,
                padding: 2,
                display: "flex",
                alignItems: "center",
              }}
            >
              <div style={{ width: "80%", height: "100%", borderRadius: 1.5, background: fg }} />
            </div>
          </div>
        </div>

        {/* Bottom Home Indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 10,
            left: "50%",
            marginLeft: -72,
            width: 144,
            height: 6,
            borderRadius: 999,
            background: "rgba(30, 51, 27, 0.25)",
            zIndex: 50,
            pointerEvents: "none",
          }}
        />
      </div>
    </div>
  );
};

/**
 * Rounded squircle Bubakan Green App Icon (with live Semi peeking inside!) for Scene 1 App Icon Morph.
 */
export const BubakanAppIcon: React.FC<{
  readonly size?: number;
  readonly blinkSeed?: number;
}> = ({ size = 210, blinkSeed = 0.6 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      background: `linear-gradient(150deg, #5EB749 0%, ${C.brand} 55%, ${C.brandDeep} 100%)`,
      boxShadow: "0 26px 60px rgba(46, 115, 50, 0.34), inset 0 2px 0 rgba(255,255,255,0.28)",
      overflow: "hidden",
      position: "relative",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.24) 0%, transparent 62%)",
      }}
    />
    <div style={{ transform: "translateY(16%)" }}>
      <SemiRig
        size={size * 1.02}
        pose={{ eyes: "open", mouth: "smile", armL: 28, armR: 28, blinkSeed }}
      />
    </div>
  </div>
);

/**
 * Playful botanical confetti reserved strictly for the rare Score 100 celebration burst.
 */
const PETALS = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.14;
  const speed = 360 + ((i * 79) % 420);
  const palette = ["#D8FFBE", C.gold, "#3BD9C6", "#FF8652", "#FFFFFF"];
  return {
    id: i,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - 300,
    rotSpeed: (i % 2 === 0 ? 1 : -1) * (170 + ((i * 53) % 240)),
    size: 16 + ((i * 11) % 14),
    color: palette[i % palette.length],
    leaf: i % 2 === 0,
  };
});

export const LeafConfetti: React.FC<{
  readonly at: number;
  readonly cx?: number;
  readonly cy?: number;
}> = ({ at, cx = 540, cy = 860 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS - at;
  if (t < 0 || t > 2.9) return null;
  const g = 740;
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 35 }}>
      {PETALS.map((p) => {
        const px = cx + p.vx * t * Math.exp(-t * 0.72);
        const py = cy + p.vy * t + 0.5 * g * t * t;
        const rot = p.rotSpeed * t;
        const op = interpolate(t, [0, 0.08, 1.9, 2.8], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: p.size,
              height: p.leaf ? p.size * 1.45 : p.size,
              borderRadius: p.leaf ? "999px 4px 999px 4px" : 999,
              background: p.color,
              transform: `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`,
              opacity: op,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * Clean minimal bottom navigation bar matching the real Bubakan Green Android app.
 */
export const LiveBottomNav: React.FC<{
  readonly active: "beranda" | "lokasi" | "katalog" | "kelola";
}> = ({ active }) => {
  const items = [
    { key: "beranda", label: "Beranda" },
    { key: "lokasi", label: "Lokasi" },
    { key: "katalog", label: "Katalog" },
    { key: "kelola", label: "Kelola" },
  ] as const;

  const icon = (k: (typeof items)[number]["key"], on: boolean) => {
    const col = on ? C.brandDeep : "#7C8C78";
    if (k === "beranda")
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M4 11L12 4L20 11V20H14.5V14.5H9.5V20H4V11Z" fill={on ? col : "none"} stroke={col} strokeWidth="2.1" strokeLinejoin="round" />
        </svg>
      );
    if (k === "lokasi")
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke={col} strokeWidth="2.1" />
          <polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" fill={col} />
        </svg>
      );
    if (k === "katalog")
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 4C16.5 4 20 7.5 20 12C20 16.5 16.5 20 12 20C7.5 20 4 16.5 4 12C4 7.5 7.5 4 12 4Z" stroke={col} strokeWidth="2.1" />
          <path d="M9 14C9 10.5 12 8.5 15.5 8.5C15.5 12 13.5 15 10 15" stroke={col} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.8" stroke={col} strokeWidth="2.1" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8" stroke={col} strokeWidth="2.1" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8" stroke={col} strokeWidth="2.1" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8" stroke={col} strokeWidth="2.1" />
      </svg>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 92,
        padding: "8px 18px 22px",
        background: C.white,
        borderTop: `1.5px solid ${C.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        zIndex: 35,
      }}
    >
      {items.map((it) => {
        const on = active === it.key;
        return (
          <div key={it.key} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div
              style={{
                width: 58,
                height: 34,
                borderRadius: 999,
                background: on ? C.mint : "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {icon(it.key, on)}
            </div>
            <span
              style={{
                fontFamily: FONT.ui,
                fontSize: 14,
                fontWeight: on ? 800 : 600,
                color: on ? C.brandDeep : "#7C8C78",
              }}
            >
              {it.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
