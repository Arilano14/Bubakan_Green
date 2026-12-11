import React from "react";
import {
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import { COLORS, CURVES } from "../design/tokens";

/**
 * Clean one-shot UI Sound Effect player (ZERO backsound — strictly synced tactile Foley).
 */
export const SfxCue: React.FC<{
  readonly file: string;
  readonly atSec: number;
  readonly volume?: number;
}> = ({ file, atSec, volume = 0.65 }) => {
  const { fps } = useVideoConfig();
  return (
    <Audio
      src={staticFile(`assets/${file}`)}
      from={Math.max(0, Math.round(atSec * fps))}
      volume={volume}
    />
  );
};

/**
 * Kinetic masked headline line reveal (Apple / Duolingo kinetic type):
 * Reserves exact line box height up-front (zero layout shift) and slides text out of clean mask.
 */
export const KineticLine: React.FC<{
  readonly delaySec?: number;
  readonly durationSec?: number;
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
}> = ({ delaySec = 0, durationSec = 0.36, style, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = delaySec * fps;
  const e = (delaySec + durationSec) * fps;

  return (
    <div style={{ overflow: "hidden", display: "block" }}>
      <div
        style={{
          ...style,
          translate: interpolate(frame, [s, e], ["0px 108%", "0px 0%"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: CURVES.easeOut,
          }),
          opacity: interpolate(frame, [s, s + Math.min(durationSec * 0.45, 0.14) * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Snappy physical entrance strictly complying with /review-animations:
 * Never scale(0) — enters from scale 0.90-0.95 + opacity 0 + directional translate.
 */
export const KineticPop: React.FC<{
  readonly delaySec?: number;
  readonly durationSec?: number;
  readonly fromY?: number;
  readonly fromX?: number;
  readonly fromScale?: number;
  readonly fromRotateDeg?: number;
  readonly curve?: "easeOut" | "easeSheet" | "springCrisp" | "springPlayful";
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
}> = ({
  delaySec = 0,
  durationSec = 0.38,
  fromY = 36,
  fromX = 0,
  fromScale = 0.92,
  fromRotateDeg = 0,
  curve = "springCrisp",
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = delaySec * fps;
  const e = (delaySec + durationSec) * fps;
  const easing = CURVES[curve];

  return (
    <div
      style={{
        ...style,
        opacity: interpolate(frame, [s, s + Math.min(durationSec * 0.55, 0.18) * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: interpolate(
          frame,
          [s, e],
          [`${fromX}px ${fromY}px`, "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing,
          },
        ),
        scale: interpolate(frame, [s, e], [fromScale, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing,
          output: "perceptual-scale",
        }),
        rotate:
          fromRotateDeg !== 0
            ? interpolate(frame, [s, e], [`${fromRotateDeg}deg`, "0deg"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing,
              })
            : undefined,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Duolingo-style lively character hop with volume-preserving squash & stretch (transform-only).
 */
export const CharacterBounce: React.FC<{
  readonly hopAtSec: number;
  readonly hopHeightPx?: number;
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
}> = ({ hopAtSec, hopHeightPx = 44, style, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps - hopAtSec;

  // Anticipation squash -> launch stretch -> apex -> land squash -> settle
  const sx = interpolate(
    t,
    [-0.12, -0.02, 0.1, 0.24, 0.36, 0.48],
    [1, 1.1, 0.92, 1.0, 1.08, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: CURVES.easeOut },
  );
  const sy = interpolate(
    t,
    [-0.12, -0.02, 0.1, 0.24, 0.36, 0.48],
    [1, 0.9, 1.09, 1.0, 0.93, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: CURVES.easeOut },
  );
  const ty = interpolate(
    t,
    [-0.12, -0.02, 0.16, 0.34, 0.48],
    [0, 10, -hopHeightPx, 6, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: CURVES.easeOut },
  );

  return (
    <div
      style={{
        ...style,
        transformOrigin: "center bottom",
        transform: `translateY(${ty.toFixed(1)}px) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Apple/Duolingo style tactile touch pointer + tap ripple synced to UI button presses.
 * Composite-only translate + scale + opacity.
 */
export const TouchCursor: React.FC<{
  readonly fromX: number;
  readonly fromY: number;
  readonly toX: number;
  readonly toY: number;
  readonly moveStartSec: number;
  readonly tapAtSec: number;
  readonly exitAtSec?: number;
  readonly ringColor?: string;
}> = ({
  fromX,
  fromY,
  toX,
  toY,
  moveStartSec,
  tapAtSec,
  exitAtSec = tapAtSec + 0.55,
  ringColor = COLORS.white,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = moveStartSec * fps;
  const tap = tapAtSec * fps;
  const ex = exitAtSec * fps;

  const x = interpolate(frame, [ms, tap - 0.1 * fps], [fromX, toX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeInOut,
  });
  const y = interpolate(frame, [ms, tap - 0.1 * fps], [fromY, toY], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeInOut,
  });

  const op = interpolate(
    frame,
    [ms, ms + 0.14 * fps, ex - 0.18 * fps, ex],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const dotScale = interpolate(
    frame,
    [tap - 4, tap, tap + 6, tap + 14],
    [1, 0.78, 0.78, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CURVES.easeOut,
      output: "perceptual-scale",
    },
  );

  const rippleScale = interpolate(frame, [tap, tap + 26], [0.85, 2.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: CURVES.easeOut,
    output: "perceptual-scale",
  });
  const rippleOp = interpolate(frame, [tap, tap + 5, tap + 26], [0, 0.75, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 72,
        height: 72,
        marginLeft: -36,
        marginTop: -36,
        translate: `${x}px ${y}px`,
        opacity: op,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      {/* Expanding ripple ring */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 999,
          border: `4px solid ${ringColor}`,
          scale: rippleScale,
          opacity: rippleOp,
        }}
      />
      {/* Crisp Apple-style tactile touch sphere */}
      <div
        style={{
          position: "absolute",
          inset: 10,
          borderRadius: 999,
          background: "rgba(255, 255, 255, 0.92)",
          border: "4px solid rgba(20, 49, 27, 0.45)",
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.22)",
          scale: dotScale,
        }}
      />
    </div>
  );
};

/**
 * Playful geometric botanical leaf/petal confetti burst (reserved strictly for rare 100 quiz celebration).
 * Deterministic pseudo-random particles, GPU-only translate/rotate/opacity.
 */
const CONFETTI_SEEDS = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.14;
  const speed = 350 + ((i * 73) % 380);
  const colors = ["#D4FFBA", COLORS.sunnyGold, COLORS.tealBright, "#FF7A45", "#FFFFFF"];
  return {
    id: i,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed - 290,
    rotSpeed: (i % 2 === 0 ? 1 : -1) * (180 + ((i * 47) % 240)),
    size: 18 + ((i * 11) % 14),
    color: colors[i % colors.length],
    isLeaf: i % 2 === 0,
  };
});

export const BotanicalConfetti: React.FC<{
  readonly burstAtSec: number;
  readonly originX?: number;
  readonly originY?: number;
}> = ({ burstAtSec, originX = 540, originY = 920 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps - burstAtSec;
  if (t < 0 || t > 2.8) return null;

  const gravity = 740;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 35 }}>
      {CONFETTI_SEEDS.map((p) => {
        const px = originX + p.vx * t * Math.exp(-t * 0.7);
        const py = originY + p.vy * t + 0.5 * gravity * t * t;
        const rot = p.rotSpeed * t;
        const op = interpolate(t, [0, 0.1, 1.85, 2.75], [0, 1, 1, 0], {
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
              height: p.isLeaf ? p.size * 1.45 : p.size,
              borderRadius: p.isLeaf ? "999px 4px 999px 4px" : 999,
              background: p.color,
              translate: `${px.toFixed(1)}px ${py.toFixed(1)}px`,
              rotate: `${rot.toFixed(1)}deg`,
              opacity: op,
            }}
          />
        );
      })}
    </div>
  );
};

/**
 * Crisp tabular count-up number (zero horizontal width jitter via tabular-nums).
 */
export const TabularCounter: React.FC<{
  readonly target: number;
  readonly delaySec: number;
  readonly durationSec?: number;
  readonly style?: React.CSSProperties;
}> = ({ target, delaySec, durationSec = 0.65, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = Math.round(
    interpolate(frame, [delaySec * fps, (delaySec + durationSec) * fps], [0, target], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: CURVES.easeOut,
    }),
  );

  return <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>{n}</span>;
};
