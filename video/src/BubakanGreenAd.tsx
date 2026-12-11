import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { C, sec } from "./live/theme";
import { Scene01IntroMorph } from "./live/Scene01IntroMorph";
import { Scene02HomeAndQr } from "./live/Scene02HomeAndQr";
import { Scene03PlantDetail } from "./live/Scene03PlantDetail";
import { Scene04LiveMapRoutes } from "./live/Scene04LiveMapRoutes";
import { Scene05SearchAndQuiz } from "./live/Scene05SearchAndQuiz";
import { Scene06Cards3D } from "./live/Scene06Cards3D";
import { Scene07FinaleCTA } from "./live/Scene07FinaleCTA";

/**
 * 60.0-Second (3600 frames @ 60fps) Live-Animated Bubakan Green Commercial App Ad.
 * - ZERO static PNG slide decks — Rebuilt Live UI + Vector Rigged SemiRig + Real Bubakan GeoJSON 3D Map.
 * - ZERO background music & ZERO Mandarin voice audio — rich varied SFX matched 1:1 to every physical action.
 *
 * Continuous Match-Cut Timeline (exact 60.00s = 3600f):
 *  Babak 1 (0:00 – 0:07 · 420f): Semi Interrupts Text & App Icon Morph
 *  Babak 2 (0:07 – 0:16 · 540f): Live Beranda + Macro QR Scan Viewfinder
 *  Babak 3 (0:16 – 0:26 · 600f): Shared-Element Morph Detail Cabai + Live Scroll
 *  Babak 4 (0:26 – 0:36 · 600f): Live Tab Switch -> 3D Map 6 Gardens + GPS Route Draw
 *  Babak 5 (0:36 – 0:46 · 600f): Live Search Typing "Jahe" -> 3D Flip Quiz -> Score 100
 *  Babak 6 (0:46 – 0:53 · 420f): 3D Floating Cards (Print QR Label + Offline Scroll)
 *  Babak 7 (0:53 – 1:00 · 420f): Rapid 3-Word Flash -> Scannable QR Grand Finale
 */
export const BubakanGreenAd: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: C.brand }}>
      <Sequence name="01 Intro & Icon Morph" from={sec(0)} durationInFrames={sec(7)}>
        <Scene01IntroMorph />
      </Sequence>
      <Sequence name="02 Live Beranda & QR Scan" from={sec(7)} durationInFrames={sec(9)}>
        <Scene02HomeAndQr />
      </Sequence>
      <Sequence name="03 Live Detail Cabai & Scroll" from={sec(16)} durationInFrames={sec(10)}>
        <Scene03PlantDetail />
      </Sequence>
      <Sequence name="04 Live 3D Map & GPS Route" from={sec(26)} durationInFrames={sec(10)}>
        <Scene04LiveMapRoutes />
      </Sequence>
      <Sequence name="05 Live Search & Quiz 100" from={sec(36)} durationInFrames={sec(10)}>
        <Scene05SearchAndQuiz />
      </Sequence>
      <Sequence name="06 3D Cards Admin & Offline" from={sec(46)} durationInFrames={sec(7)}>
        <Scene06Cards3D />
      </Sequence>
      <Sequence name="07 Finale Flash & QR CTA" from={sec(53)} durationInFrames={sec(7)}>
        <Scene07FinaleCTA />
      </Sequence>
    </AbsoluteFill>
  );
};
