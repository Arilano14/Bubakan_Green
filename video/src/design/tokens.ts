import { Easing } from "remotion";

/**
 * Vibrant Commercial App-Ad Palette derived directly from Bubakan Green brand tokens.
 */
export const COLORS = {
  // Bold Duolingo-energy botanical greens
  vividGreen: "#4CA63A",
  primaryDark: "#2E7D32",
  primary: "#5B9B4A",
  primaryLight: "#A8D391",
  forestDeep: "#14311B",
  forestInk: "#18331E",

  // High-energy Sunny Gold & Mandarin Teal
  sunnyGold: "#FFC800",
  gold: "#FFAE0F",
  goldLight: "#FFD86B",
  goldPale: "#FFF2C2",
  goldInk: "#7A4A00",
  teal: "#0E8579",
  tealBright: "#14A395",
  tealPale: "#DFF5F2",

  // Clean surfaces
  cream: "#FFFDF7",
  warmCream: "#FFF8E8",
  mintBg: "#ECF8E7",
  white: "#FFFFFF",
  textSecondary: "#4C6953",
  borderSoft: "#D6E6CE",
} as const;

/**
 * Calibrated Emil Kowalski motion curves (/animate & /review-animations compliant).
 */
export const CURVES = {
  easeOut: Easing.bezier(0.23, 1, 0.32, 1),
  easeInOut: Easing.bezier(0.77, 0, 0.175, 1),
  easeSheet: Easing.bezier(0.32, 0.72, 0, 1),
  springCrisp: Easing.spring({ damping: 24, stiffness: 260, mass: 0.9 }),
  springPlayful: Easing.spring({ damping: 16, stiffness: 220, mass: 0.9 }),
  springSettle: Easing.spring({ damping: 200 }),
  linear: Easing.linear,
} as const;

export const LAYOUT = {
  width: 1080,
  height: 1920,
  padX: 72,
  padY: 108,
} as const;

/**
 * Exact 60.0s @ 60fps (3600 frames) commercial App Ad timeline:
 * Raw = 348 + 330 + 450 + 468 + 510 + 480 + 432 + 360 + 390 = 3768 frames (62.8s)
 * Overlaps = 8 transitions * 21 frames (0.35s) = 168 frames (2.8s)
 * Final Duration = 3768 - 168 = 3600 frames = EXACT 60.00 seconds!
 */
export const AD_TIMELINE = {
  fps: 60,
  transitionFrames: 21,
  totalFrames: 3600,
  frames: {
    s1Intro: 348,       // 5.8s
    s2Hook: 330,        // 5.5s
    s3QrScan: 450,      // 7.5s
    s4Gardens: 468,     // 7.8s
    s5Mandarin: 510,    // 8.5s
    s6Quiz: 480,        // 8.0s
    s7Admin: 432,       // 7.2s
    s8WebOffline: 360,  // 6.0s
    s9Finale: 390,      // 6.5s
  },
} as const;
