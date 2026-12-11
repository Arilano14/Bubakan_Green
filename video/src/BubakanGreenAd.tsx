import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { AD_TIMELINE } from "./design/tokens";
import {
  CircularIrisPresentation,
  WhipSlidePresentation,
} from "./components/KineticTransitions";
import { Ad01SemiIntro } from "./adScenes/Ad01SemiIntro";
import { Ad02KineticHook } from "./adScenes/Ad02KineticHook";
import { Ad03QrLiveScan } from "./adScenes/Ad03QrLiveScan";
import { Ad04GardensFan } from "./adScenes/Ad04GardensFan";
import { Ad05MandarinWave } from "./adScenes/Ad05MandarinWave";
import { Ad06QuizCelebration } from "./adScenes/Ad06QuizCelebration";
import { Ad07AdminEase } from "./adScenes/Ad07AdminEase";
import { Ad08WebOffline } from "./adScenes/Ad08WebOffline";
import { Ad09GrandFinale } from "./adScenes/Ad09GrandFinale";

/**
 * 60-Second (3600 frames @ 60fps) Duolingo x Apple Kinetic Commercial App Ad.
 * - ZERO background music — strictly tactile scene-synced Foley & UI Sound Effects.
 * - ZERO PPT chrome, ZERO chapter numbers, ZERO developer jargon.
 */
export const BubakanGreenAd: React.FC = () => {
  const tr = AD_TIMELINE.transitionFrames;
  const f = AD_TIMELINE.frames;

  return (
    <AbsoluteFill style={{ backgroundColor: "#4CA63A" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence name="01 Semi Logo Intro" durationInFrames={f.s1Intro}>
          <Ad01SemiIntro />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={{ component: WhipSlidePresentation, props: { direction: "left" } }}
          timing={linearTiming({ durationInFrames: tr })}
        />

        <TransitionSeries.Sequence name="02 Kinetic Hook & Home Tap" durationInFrames={f.s2Hook}>
          <Ad02KineticHook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={{ component: CircularIrisPresentation, props: { cx: "44%", cy: "38%" } }}
          timing={linearTiming({ durationInFrames: tr })}
        />

        <TransitionSeries.Sequence name="03 Live QR Scan Morph" durationInFrames={f.s3QrScan}>
          <Ad03QrLiveScan />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={{ component: WhipSlidePresentation, props: { direction: "up" } }}
          timing={linearTiming({ durationInFrames: tr })}
        />

        <TransitionSeries.Sequence name="04 6 Kebun Fan & GPS" durationInFrames={f.s4Gardens}>
          <Ad04GardensFan />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={{ component: WhipSlidePresentation, props: { direction: "left" } }}
          timing={linearTiming({ durationInFrames: tr })}
        />

        <TransitionSeries.Sequence name="05 Mandarin Audio Wave" durationInFrames={f.s5Mandarin}>
          <Ad05MandarinWave />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={{ component: CircularIrisPresentation, props: { cx: "50%", cy: "50%" } }}
          timing={linearTiming({ durationInFrames: tr })}
        />

        <TransitionSeries.Sequence name="06 Duolingo Quiz & 100" durationInFrames={f.s6Quiz}>
          <Ad06QuizCelebration />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={{ component: WhipSlidePresentation, props: { direction: "left" } }}
          timing={linearTiming({ durationInFrames: tr })}
        />

        <TransitionSeries.Sequence name="07 Admin Semudah Ini" durationInFrames={f.s7Admin}>
          <Ad07AdminEase />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={{ component: WhipSlidePresentation, props: { direction: "up" } }}
          timing={linearTiming({ durationInFrames: tr })}
        />

        <TransitionSeries.Sequence name="08 Web & Siap Offline" durationInFrames={f.s8WebOffline}>
          <Ad08WebOffline />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={{ component: WhipSlidePresentation, props: { direction: "left" } }}
          timing={linearTiming({ durationInFrames: tr })}
        />

        <TransitionSeries.Sequence name="09 Grand Finale CTA" durationInFrames={f.s9Finale}>
          <Ad09GrandFinale />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
