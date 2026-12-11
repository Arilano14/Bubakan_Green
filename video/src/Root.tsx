import React from "react";
import { Composition } from "remotion";
import { BubakanGreenAd } from "./BubakanGreenAd";
import { AD_TIMELINE, LAYOUT } from "./design/tokens";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BubakanGreenAppAd9x16"
        component={BubakanGreenAd}
        durationInFrames={AD_TIMELINE.totalFrames}
        fps={AD_TIMELINE.fps}
        width={LAYOUT.width}
        height={LAYOUT.height}
      />
    </>
  );
};
