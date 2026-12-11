import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS } from "./theme";

/**
 * Semi — vector rig rebuilt 1:1 from the approved lineless mascot (semi_default.png, 600×960 space).
 * Every part is independently animatable: eyes (blink, look, happy arcs, wide), brows, mouth,
 * both arms (shoulder pivots), head tilt, sprout + scarf secondary motion, legs.
 * No outlines, no shadows, no extra detail — same silhouette, proportions and colours as the canon art.
 */
export type SemiPose = {
  eyes?: "open" | "happy" | "wide";
  mouth?: "smile" | "open" | "o" | "flat";
  /** 0..1 how wide the open mouth is (for "open") */
  mouthOpen?: number;
  lookX?: number; // -1 (left) .. 1 (right)
  lookY?: number; // -1 (up) .. 1 (down)
  brow?: number; // -1 low .. 1 raised
  browTilt?: number; // degrees, asymmetric (curious)
  armL?: number; // raise degrees for viewer-left arm (0 = hanging)
  armR?: number; // raise degrees for viewer-right arm
  headTilt?: number; // degrees around neck
  sprout?: number; // extra degrees of sprout sway
  scarf?: number; // extra degrees of scarf tail sway
  legL?: number;
  legR?: number;
  /** seconds offset for auto blink schedule so multiple Semis don't blink in sync */
  blinkSeed?: number;
  noBlink?: boolean;
};

const INK = "#5A2214";
const ARM = "#96DD87";

const blinkAmount = (frame: number, seed: number) => {
  // natural irregular blinks: ~every 2.4–3.4s, 0.14s long
  const t = frame / FPS + seed;
  const period = 2.9;
  const local = t % period;
  const jitter = (Math.floor(t / period) % 3) * 0.35;
  const d = Math.abs(local - (1.6 + jitter));
  return d < 0.07 ? 1 - d / 0.07 : 0;
};

const Arm: React.FC<{ sx: number; sy: number; angle: number; len?: number }> = ({ sx, sy, angle, len = 128 }) => (
  <g transform={`rotate(${angle} ${sx} ${sy})`}>
    <line x1={sx} y1={sy} x2={sx} y2={sy + len} stroke={ARM} strokeWidth={62} strokeLinecap="round" />
  </g>
);

export const SemiRig: React.FC<{ size: number; pose?: SemiPose; style?: React.CSSProperties }> = ({
  size,
  pose = {},
  style,
}) => {
  const frame = useCurrentFrame();
  const {
    eyes = "open",
    mouth = "smile",
    mouthOpen = 0.6,
    lookX = 0,
    lookY = 0,
    brow = 0,
    browTilt = 0,
    armL = 18,
    armR = 16,
    headTilt = 0,
    sprout = 0,
    scarf = 0,
    legL = 0,
    legR = 0,
    blinkSeed = 0,
    noBlink = false,
  } = pose;

  // idle life: tiny breathing sway on sprout & scarf so Semi is never a frozen sticker
  const t = frame / FPS;
  const idleSprout = Math.sin(t * 2.1 + blinkSeed) * 3;
  const idleScarf = Math.sin(t * 2.6 + blinkSeed) * 4;
  const blink = noBlink || eyes !== "open" ? 0 : blinkAmount(frame, blinkSeed);
  const eyeOpen = 1 - blink * 0.92;
  const eyeR = eyes === "wide" ? 38 : 33;
  const fx = lookX * 14; // face parallax (fake head turn)
  const fy = lookY * 8;
  const ex = lookX * 7;
  const ey = lookY * 6;
  const browY = -brow * 12 + (eyes === "wide" ? -10 : 0);
  const w = (size * 600) / 960;
  const id = React.useId().replace(/:/g, "");

  const eye = (cx: number, cy: number, side: -1 | 1) => {
    if (eyes === "happy") {
      return (
        <path
          d={`M${cx - 30},${cy + 10} Q${cx},${cy - 30} ${cx + 30},${cy + 10}`}
          stroke={INK}
          strokeWidth={12}
          strokeLinecap="round"
          fill="none"
        />
      );
    }
    return (
      <g transform={`translate(${cx + ex} ${cy + ey}) scale(1 ${eyeOpen})`}>
        <circle r={eyeR} fill={INK} />
        {eyeOpen > 0.35 ? (
          <>
            <circle cx={-12 + lookX * 4} cy={-12 + lookY * 3} r={eyes === "wide" ? 13 : 11} fill="#fff" />
            <circle cx={11 + lookX * 3} cy={11 + lookY * 2} r={5} fill="#fff" />
          </>
        ) : null}
        {side === 1 ? null : null}
      </g>
    );
  };

  const brows = (cx: number, cy: number, side: -1 | 1) => (
    <path
      transform={`rotate(${browTilt * side} ${cx} ${cy - 88})`}
      d={`M${cx - 27},${cy - 78 + browY} Q${cx},${cy - 100 + browY} ${cx + 27},${cy - 78 + browY}`}
      stroke={INK}
      strokeWidth={9}
      strokeLinecap="round"
      fill="none"
    />
  );

  const mouthEl = () => {
    if (mouth === "o") return <ellipse cx={300} cy={490} rx={17} ry={21} fill={INK} />;
    if (mouth === "flat") return <path d="M276,484 Q300,488 324,484" stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none" />;
    if (mouth === "open") {
      const depth = 18 + 46 * mouthOpen;
      return (
        <g>
          <clipPath id={`m${id}`}>
            <path d={`M262,468 Q300,472 338,468 Q334,${468 + depth} 300,${470 + depth} Q266,${468 + depth} 262,468 Z`} />
          </clipPath>
          <path d={`M262,468 Q300,472 338,468 Q334,${468 + depth} 300,${470 + depth} Q266,${468 + depth} 262,468 Z`} fill={INK} />
          <ellipse cx={300} cy={470 + depth} rx={24} ry={14} fill="#F27A70" clipPath={`url(#m${id})`} />
        </g>
      );
    }
    return <path d="M265,470 Q300,503 335,470" stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none" />;
  };

  return (
    <svg width={w} height={size} viewBox="0 0 600 960" style={{ overflow: "visible", ...style }}>
      <defs>
        <linearGradient id={`h${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B6F8C0" />
          <stop offset="1" stopColor="#97E38F" />
        </linearGradient>
        <linearGradient id={`b${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A0E591" />
          <stop offset="1" stopColor="#66B24C" />
        </linearGradient>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FCC851" />
          <stop offset="1" stopColor="#F3A52C" />
        </linearGradient>
      </defs>

      {/* legs */}
      <g transform={`rotate(${legL} 236 840)`}>
        <rect x={200} y={820} width={72} height={104} rx={36} fill="#5FAD47" />
      </g>
      <g transform={`rotate(${legR} 381 840)`}>
        <rect x={345} y={820} width={72} height={104} rx={36} fill="#5FAD47" />
      </g>

      {/* arms (behind body so shoulders blend) */}
      <Arm sx={200} sy={660} angle={armL} />
      <Arm sx={412} sy={655} angle={-armR} />

      {/* body + belly */}
      <path
        d="M192,600 L420,600 C436,700 442,800 426,858 Q416,888 380,888 L236,888 Q200,888 190,858 C174,800 176,700 192,600 Z"
        fill={`url(#b${id})`}
      />
      <ellipse cx={306} cy={748} rx={76} ry={88} fill="#AEEEA0" />

      {/* head group */}
      <g transform={`rotate(${headTilt} 300 610)`}>
        {/* sprout */}
        <g transform={`rotate(${idleSprout + sprout} 300 176)`}>
          <path
            d="M300,178 C306,136 326,112 318,78 C311,48 280,42 278,63 C276,77 293,82 299,70"
            stroke="#8ED67A"
            strokeWidth={21}
            strokeLinecap="round"
            fill="none"
          />
        </g>
        <path
          d="M300,165 C385,200 542,300 542,440 C542,566 432,604 300,604 C168,604 56,566 56,440 C56,300 215,200 300,165 Z"
          fill={`url(#h${id})`}
        />
        {/* flower */}
        <g transform={`translate(${440 + fx * 0.4} 250) rotate(${idleSprout * 2})`}>
          {[0, 1, 2, 3, 4].map((i) => {
            const a = ((-90 + i * 72) * Math.PI) / 180;
            return <circle key={i} cx={Math.cos(a) * 25} cy={Math.sin(a) * 25} r={25} fill="#FFD45C" />;
          })}
          <circle r={17} fill="#F4B53A" />
          <circle r={9} fill="none" stroke="#E39A1F" strokeWidth={4} />
        </g>
        {/* face (parallax) */}
        <g transform={`translate(${fx} ${fy})`}>
          <ellipse cx={150} cy={492} rx={38} ry={22} fill="#FF8C72" />
          <ellipse cx={434} cy={492} rx={38} ry={22} fill="#FF8C72" />
          {brows(195, 418, -1)}
          {brows(390, 418, 1)}
          {eye(195, 418, -1)}
          {eye(390, 418, 1)}
          {mouthEl()}
        </g>
      </g>

      {/* scarf (over neck) */}
      <g transform={`rotate(${idleScarf + scarf} 455 592)`}>
        <path d="M450,584 Q512,552 560,572 Q522,602 452,604 Z" fill="#F2AE36" />
        <path d="M448,598 Q500,610 542,644 Q490,642 446,614 Z" fill="#EFA42E" />
      </g>
      <path d="M138,570 Q300,616 472,566 L458,600 Q382,660 300,692 Q218,660 150,606 Z" fill={`url(#s${id})`} />
    </svg>
  );
};

/** Hop with anticipation squash → stretch → land squash. Returns transform pieces for a wrapper. */
export const hop = (frame: number, at: number, height = 120) => {
  const t = frame / FPS - at;
  if (t < -0.12 || t > 0.62) return { y: 0, sx: 1, sy: 1 };
  const k = (a: number[], b: number[]) => {
    for (let i = 0; i < a.length - 1; i++) {
      if (t >= a[i] && t <= a[i + 1]) {
        const p = (t - a[i]) / (a[i + 1] - a[i]);
        const e = 0.5 - Math.cos(Math.PI * p) / 2;
        return b[i] + (b[i + 1] - b[i]) * e;
      }
    }
    return b[b.length - 1];
  };
  const T = [-0.12, 0, 0.2, 0.4, 0.48, 0.62];
  return {
    y: k(T, [0, 8, -height, 0, 4, 0]),
    sx: k(T, [1, 1.1, 0.92, 1.0, 1.1, 1]),
    sy: k(T, [1, 0.88, 1.1, 1.0, 0.9, 1]),
  };
};

/** Positioned Semi (bottom-center anchored) with hop squash/stretch applied from feet. */
export const SemiActor: React.FC<{
  x: number;
  y: number;
  size: number;
  pose?: SemiPose;
  hops?: { at: number; h?: number }[];
  rotate?: number;
  flip?: boolean;
  opacity?: number;
  scale?: number;
}> = ({ x, y, size, pose, hops = [], rotate = 0, flip = false, opacity = 1, scale = 1 }) => {
  const frame = useCurrentFrame();
  let hy = 0;
  let sx = 1;
  let sy = 1;
  for (const h of hops) {
    const r = hop(frame, h.at, h.h ?? 110);
    hy += r.y;
    sx *= r.sx;
    sy *= r.sy;
  }
  const w = (size * 600) / 960;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - size,
        width: w,
        height: size,
        transformOrigin: "50% 100%",
        transform: `translateY(${hy}px) rotate(${rotate}deg) scale(${sx * scale * (flip ? -1 : 1)}, ${sy * scale})`,
        opacity,
      }}
    >
      <SemiRig size={size} pose={pose} />
    </div>
  );
};
