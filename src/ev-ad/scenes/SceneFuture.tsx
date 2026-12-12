import { AbsoluteFill, interpolate } from "remotion";
import { COLORS, TITLES } from "../constants";
import { TitleBlock } from "../Chrome";

export const SceneFuture: React.FC<{ frame: number; duration: number }> = ({
  frame,
  duration,
}) => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #04141d 0%, #072430 55%, #031016 100%)",
        overflow: "hidden",
      }}
    >
      <Skyline frame={frame} />
      <Road frame={frame} />
      <EvCar x={interpolate(frame, [0, duration], [-280, 820])} y={1180} hue={COLORS.cyan} />
      <EvCar
        x={interpolate(frame, [0, duration], [980, -200])}
        y={1320}
        hue={COLORS.mint}
        flip
      />
      <TitleBlock
        text={TITLES.future}
        localFrame={frame}
        duration={duration}
        tone="cool"
      />
    </AbsoluteFill>
  );
};

const Skyline: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = interpolate(frame, [0, 180], [0, -80]);
  return (
    <div style={{ position: "absolute", left: drift, top: 520, width: 1400, height: 620 }}>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => {
        const height = 220 + ((index * 73) % 280);
        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: index * 160,
              bottom: 0,
              width: 120,
              height,
              background: "linear-gradient(180deg, #123646, #0a222c)",
              boxShadow: `0 0 24px rgba(60,224,255,0.12)`,
            }}
          >
            {Array.from({ length: 8 }).map((_, row) => (
              <div
                key={row}
                style={{
                  margin: "16px 18px",
                  height: 10,
                  background: row % 2 === 0 ? "rgba(60,224,255,0.45)" : "rgba(125,255,195,0.25)",
                }}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
};

const Road: React.FC<{ frame: number }> = ({ frame }) => {
  const offset = (frame * 18) % 80;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 280,
        height: 420,
        background: "#07151c",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 190,
          left: -offset,
          width: 1400,
          height: 8,
          background:
            "repeating-linear-gradient(90deg, rgba(60,224,255,0.8) 0 36px, transparent 36px 80px)",
        }}
      />
    </div>
  );
};

const EvCar: React.FC<{
  x: number;
  y: number;
  hue: string;
  flip?: boolean;
}> = ({ x, y, hue, flip }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 280,
        height: 90,
        transform: flip ? "scaleX(-1)" : undefined,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 20,
          right: 10,
          bottom: 18,
          height: 48,
          borderRadius: 24,
          background: hue,
          boxShadow: `0 0 28px ${hue}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 70,
          bottom: 48,
          width: 120,
          height: 36,
          borderRadius: "18px 28px 0 0",
          background: "rgba(180, 240, 255, 0.7)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 48,
          bottom: 0,
          width: 42,
          height: 42,
          borderRadius: "50%",
          background: "#081016",
          border: `4px solid ${hue}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 48,
          bottom: 0,
          width: 42,
          height: 42,
          borderRadius: "50%",
          background: "#081016",
          border: `4px solid ${hue}`,
        }}
      />
    </div>
  );
};
