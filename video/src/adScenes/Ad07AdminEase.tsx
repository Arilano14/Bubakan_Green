import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, CURVES } from "../design/tokens";
import { FONTS } from "../design/fonts";
import {
  KineticLine,
  KineticPop,
  SfxCue,
} from "../components/KineticPrimitives";

const ADMIN_TASKS = [
  { label: "Tambah & Ubah Tanaman", checkAtSec: 1.55 },
  { label: "Perbarui Data Kebun RW", checkAtSec: 2.35 },
  { label: "Cetak Label QR Resmi", checkAtSec: 3.15 },
] as const;

/**
 * Scene 7 (0:41.4 – 0:48.2): Apple-Style Clean SaaS Explainer for Kelurahan Client
 * Zero technical jargon — shows Admin phone + 3 interactive check-off toggles + Official Verified QR Label Card!
 */
export const Ad07AdminEase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: COLORS.white, overflow: "hidden" }}>
      {/* Synced tactile toggle switches & official QR chime */}
      <SfxCue file="sfx/whip.wav" atSec={0.05} volume={0.65} />
      <SfxCue file="sfx/switch.wav" atSec={1.55} volume={0.75} />
      <SfxCue file="sfx/switch.wav" atSec={2.35} volume={0.75} />
      <SfxCue file="sfx/switch.wav" atSec={3.15} volume={0.75} />
      <SfxCue file="sfx/pop_bright.wav" atSec={3.7} volume={0.72} />
      <SfxCue file="sfx/ding.wav" atSec={4.2} volume={0.55} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "120px 64px 96px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Punchy Client-Focused Headline */}
        <div style={{ textAlign: "center" }}>
          <KineticLine
            delaySec={0.1}
            durationSec={0.34}
            style={{
              fontFamily: FONTS.display,
              fontSize: 80,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.032em",
              color: COLORS.forestInk,
            }}
          >
            Kelola Kebun?
          </KineticLine>
          <KineticLine
            delaySec={0.26}
            durationSec={0.34}
            style={{
              fontFamily: FONTS.display,
              fontSize: 80,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.032em",
              color: COLORS.vividGreen,
            }}
          >
            Semudah Ini.
          </KineticLine>
        </div>

        {/* Center Split: Admin Phone Left + Tactile Toggle Action Stack Right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.95fr 1.05fr",
            gap: 28,
            alignItems: "center",
          }}
        >
          <KineticPop delaySec={0.32} durationSec={0.48} fromX={-44} fromScale={0.93} curve="easeSheet">
            <Img
              src={staticFile("assets/app/mockup-app-admin.png")}
              style={{ width: 424, height: 896, objectFit: "contain" }}
            />
          </KineticPop>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {ADMIN_TASKS.map((task, idx) => {
              const cf = task.checkAtSec * fps;
              const checked = frame >= cf;
              const popScale = interpolate(
                frame,
                [cf - 3, cf, cf + 8, cf + 16],
                [1, 0.96, 1.03, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: CURVES.easeOut,
                  output: "perceptual-scale",
                },
              );

              return (
                <KineticPop
                  key={task.label}
                  delaySec={0.55 + idx * 0.14}
                  durationSec={0.38}
                  fromX={36}
                  fromScale={0.94}
                >
                  <div
                    style={{
                      padding: "26px 26px",
                      borderRadius: 28,
                      background: checked ? COLORS.mintBg : COLORS.cream,
                      border: `2.5px solid ${checked ? COLORS.vividGreen : COLORS.borderSoft}`,
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      scale: popScale,
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 18,
                        background: checked ? COLORS.vividGreen : COLORS.white,
                        border: checked ? "none" : `2px solid ${COLORS.borderSoft}`,
                        color: COLORS.white,
                        fontFamily: FONTS.display,
                        fontSize: 30,
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {checked ? "✓" : idx + 1}
                    </div>
                    <span
                      style={{
                        fontFamily: FONTS.display,
                        fontSize: 28,
                        fontWeight: 800,
                        lineHeight: 1.2,
                        color: COLORS.forestInk,
                      }}
                    >
                      {task.label}
                    </span>
                  </div>
                </KineticPop>
              );
            })}

            {/* Official Printable QR Card pops right after task #3 ticks! */}
            <KineticPop
              delaySec={3.65}
              durationSec={0.46}
              fromY={36}
              fromScale={0.9}
              curve="springPlayful"
            >
              <div
                style={{
                  padding: "24px 24px",
                  borderRadius: 30,
                  background: COLORS.forestDeep,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <div
                  style={{
                    width: 146,
                    height: 146,
                    padding: 10,
                    borderRadius: 20,
                    background: COLORS.white,
                    flexShrink: 0,
                  }}
                >
                  <Img
                    src={staticFile("assets/qr/qr_plant_cabai.png")}
                    style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      borderRadius: 999,
                      background: COLORS.sunnyGold,
                      fontFamily: FONTS.body,
                      fontSize: 17,
                      fontWeight: 800,
                      color: COLORS.forestInk,
                    }}
                  >
                    SIAP CETAK
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: FONTS.display,
                      fontSize: 29,
                      fontWeight: 800,
                      color: COLORS.white,
                      lineHeight: 1.15,
                    }}
                  >
                    Label QR Resmi Kebun
                  </div>
                </div>
              </div>
            </KineticPop>
          </div>
        </div>

        {/* Bottom Client Empowerment Strip */}
        <KineticPop delaySec={4.1} durationSec={0.38} fromY={22} fromScale={0.95}>
          <div
            style={{
              padding: "22px 32px",
              borderRadius: 28,
              background: COLORS.cream,
              border: `2px solid ${COLORS.borderSoft}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
            }}
          >
            <Img
              src={staticFile("assets/mascot/side_mascot_green_robo_goodjob.png")}
              style={{ width: 72, height: 86, objectFit: "contain" }}
            />
            <span
              style={{
                fontFamily: FONTS.display,
                fontSize: 30,
                fontWeight: 800,
                color: COLORS.forestInk,
              }}
            >
              Mandiri dikelola kader & kelurahan.
            </span>
          </div>
        </KineticPop>
      </div>
    </AbsoluteFill>
  );
};
