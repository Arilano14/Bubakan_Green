import { Easing, interpolate } from "remotion";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

const poppins = loadPoppins("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
const jakarta = loadJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });

export const FONT = {
  display: `${poppins.fontFamily}, "Segoe UI", sans-serif`,
  ui: `${jakarta.fontFamily}, ${poppins.fontFamily}, "Segoe UI", sans-serif`,
  zh: `"Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif`,
} as const;

/** Bubakan Green product palette (taken from the shipped Android app UI). */
export const C = {
  brand: "#4E9440", // app header green = intro canvas green (match-cut)
  brandDeep: "#3F7337",
  brandBtn: "#56954A",
  brandInk: "#1E331B",
  leaf: "#8ED67A",
  mint: "#E7F3DF",
  mintSoft: "#F1F8EC",
  cream: "#FFF9EC",
  creamCard: "#FFFDF7",
  gold: "#FFD45C",
  goldDeep: "#F2B233",
  goldPale: "#FFF2C7",
  goldInk: "#8A5A00",
  teal: "#0F8A7E",
  tealPale: "#DDF2EE",
  white: "#FFFFFF",
  text2: "#5B6B57",
  border: "#E3EAD9",
  red: "#E5484D",
  night: "#14311B",
} as const;

/** Emil Kowalski curves. Never ease-in on entrances. */
export const EASE = {
  out: Easing.bezier(0.23, 1, 0.32, 1),
  inOut: Easing.bezier(0.77, 0, 0.175, 1),
  drawer: Easing.bezier(0.32, 0.72, 0, 1),
  exit: Easing.bezier(0.4, 0, 1, 1),
} as const;

export const FPS = 60;
export const sec = (s: number) => Math.round(s * FPS);

/** 0→1 progress between two times (seconds) with easing, clamped. */
export const prog = (frame: number, a: number, b: number, easing = EASE.out) =>
  interpolate(frame, [a * FPS, b * FPS], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Damped spring 0→1 (overshoots) starting at `at` seconds. Deterministic, frame-based. */
export const spring01 = (frame: number, at: number, stiffness = 170, damping = 14) => {
  const tt = frame / FPS - at;
  if (tt <= 0) return 0;
  const w0 = Math.sqrt(stiffness);
  const zeta = damping / (2 * w0);
  if (zeta >= 1) return 1 - Math.exp(-w0 * tt) * (1 + w0 * tt);
  const wd = w0 * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * w0 * tt) * (Math.cos(wd * tt) + ((zeta * w0) / wd) * Math.sin(wd * tt));
};

/** Decaying oscillation after an impulse (secondary motion: sprout, scarf, label swing). */
export const wobble = (frame: number, at: number, amp = 1, freq = 3.2, decay = 5) => {
  const tt = frame / FPS - at;
  if (tt <= 0) return 0;
  return amp * Math.sin(tt * freq * Math.PI * 2) * Math.exp(-tt * decay);
};

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const mix = (p: number, a: number, b: number) => a + (b - a) * p;
