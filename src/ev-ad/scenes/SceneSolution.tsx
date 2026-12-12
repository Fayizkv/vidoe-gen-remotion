import { AbsoluteFill, interpolate } from "remotion";
import { SwiftCar } from "../Car";
import { COLORS, TITLES } from "../constants";
import { TitleBlock } from "../Chrome";
import { FONT_LATIN, FONT_ML } from "../fonts";

export const SceneSolution: React.FC<{ frame: number; duration: number }> = ({
  frame,
  duration,
}) => {
  const lift = interpolate(frame, [20, 120], [0, -280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const motorIn = interpolate(frame, [130, 210], [80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const motorOpacity = interpolate(frame, [130, 170], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #12181f 0%, #0b1016 100%)",
        overflow: "hidden",
      }}
    >
      <WorkshopLights />
      <div style={{ position: "absolute", left: 70, top: 820 }}>
        <SwiftCar look={frame > 150 ? "sporty" : "old"} width={940} />
      </div>
      <EngineBlock
        y={700 + lift}
        opacity={interpolate(frame, [90, 130], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
      />
      <MotorPack y={760 + motorIn} opacity={motorOpacity} />
      <Technician x={120} y={1180} />
      <Technician x={820} y={1200} />
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 1288,
          fontFamily: `${FONT_ML}, ${FONT_LATIN}, sans-serif`,
          color: COLORS.mint,
          fontSize: 34,
          textAlign: "center",
        }}
      >
        Engine out. Motor + battery in.
      </div>
      <TitleBlock
        text={TITLES.solution}
        localFrame={frame}
        duration={duration}
        tone="cool"
      />
    </AbsoluteFill>
  );
};

const WorkshopLights: React.FC = () => {
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 430,
          height: 18,
          background: "linear-gradient(90deg, transparent, #9ad7ff, transparent)",
          opacity: 0.5,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 360,
          height: 280,
          background: "linear-gradient(180deg, #1a222c, #10161c)",
        }}
      />
    </>
  );
};

const EngineBlock: React.FC<{ y: number; opacity: number }> = ({ y, opacity }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 360,
        top: y,
        width: 280,
        height: 150,
        borderRadius: 16,
        background: "#6a4a38",
        opacity,
        boxShadow: "0 16px 30px rgba(0,0,0,0.35)",
      }}
    />
  );
};

const MotorPack: React.FC<{ y: number; opacity: number }> = ({ y, opacity }) => {
  return (
    <div style={{ position: "absolute", left: 300, top: y, opacity }}>
      <div
        style={{
          width: 180,
          height: 120,
          borderRadius: 20,
          background: "#12343c",
          border: `3px solid ${COLORS.cyan}`,
          boxShadow: `0 0 24px rgba(60,224,255,0.35)`,
        }}
      />
      <div
        style={{
          marginTop: 16,
          width: 360,
          height: 54,
          borderRadius: 12,
          background: "#0d2a24",
          border: `3px solid ${COLORS.mint}`,
        }}
      />
    </div>
  );
};

const Technician: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: "50%",
          background: "#c6865a",
          marginLeft: 18,
        }}
      />
      <div
        style={{
          width: 90,
          height: 130,
          background: "#d8e2ea",
          borderRadius: 18,
          marginTop: 6,
        }}
      />
    </div>
  );
};
