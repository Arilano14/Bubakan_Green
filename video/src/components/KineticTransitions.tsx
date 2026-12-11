import React from "react";
import type { TransitionPresentationComponentProps } from "@remotion/transitions";
import { CURVES } from "../design/tokens";

/**
 * Duolingo-signature circular iris wipe transition (composite clip-path only).
 */
export const CircularIrisPresentation: React.FC<
  TransitionPresentationComponentProps<{ readonly cx?: string; readonly cy?: string }>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  if (presentationDirection === "exiting") {
    const scaleOut = 1 + presentationProgress * 0.04;
    return (
      <div style={{ position: "absolute", inset: 0, scale: scaleOut }}>
        {children}
      </div>
    );
  }

  const eased = CURVES.easeInOut(presentationProgress);
  const r = eased * 132;
  const cx = passedProps.cx ?? "50%";
  const cy = passedProps.cy ?? "52%";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        clipPath: `circle(${r.toFixed(2)}% at ${cx} ${cy})`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Snappy Apple/Duolingo whip-slide push transition with subtle kinetic scale depth.
 */
export const WhipSlidePresentation: React.FC<
  TransitionPresentationComponentProps<{ readonly direction?: "left" | "up" }>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const dir = passedProps.direction ?? "left";
  const eased = CURVES.easeInOut(presentationProgress);

  if (presentationDirection === "exiting") {
    const shift = dir === "left" ? `${-eased * 100}% 0` : `0 ${-eased * 100}%`;
    const sc = 1 - eased * 0.06;
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          translate: shift,
          scale: sc,
        }}
      >
        {children}
      </div>
    );
  }

  const shift = dir === "left" ? `${(1 - eased) * 100}% 0` : `0 ${(1 - eased) * 100}%`;
  const sc = 0.94 + eased * 0.06;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        translate: shift,
        scale: sc,
      }}
    >
      {children}
    </div>
  );
};
