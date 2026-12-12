import { AbsoluteFill, interpolate } from "remotion";
import { SwiftCar } from "../Car";
import { TITLES } from "../constants";
import { TitleBlock } from "../Chrome";

export const SceneOldCar: React.FC<{ frame: number; duration: number }> = ({
  frame,
  duration,
}) => {
  const push = interpolate(frame, [0, duration], [1, 1.08], {
    extrapolateRight: "clamp",
  });
  const ownerIn = interpolate(frame, [10, 28], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #f0c27a 0%, #d8894a 38%, #6b3d24 100%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${push})`,
          transformOrigin: "50% 62%",
        }}
      >
        <House />
        <Palms />
        <div style={{ position: "absolute", left: 150, bottom: 470 }}>
          <SwiftCar look="old" width={820} />
        </div>
        <Owner x={70} y={1040 + ownerIn} />
      </div>
      <TitleBlock
        text={TITLES.oldCar}
        localFrame={frame}
        duration={duration}
        tone="dark"
      />
    </AbsoluteFill>
  );
};

const House: React.FC = () => {
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 520,
          width: 620,
          height: 430,
          background: "#efe6d4",
          boxShadow: "0 20px 40px rgba(0,0,0,0.18)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 30,
          top: 430,
          width: 0,
          height: 0,
          borderLeft: "350px solid transparent",
          borderRight: "350px solid transparent",
          borderBottom: "130px solid #8b3a2a",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 300,
          top: 700,
          width: 120,
          height: 250,
          background: "#6a4330",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 130,
          top: 640,
          width: 110,
          height: 90,
          background: "#7aa0b5",
          border: "8px solid #d7c7ad",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 470,
          top: 640,
          width: 110,
          height: 90,
          background: "#7aa0b5",
          border: "8px solid #d7c7ad",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 520,
          background: "linear-gradient(180deg, #b08958 0%, #8a6840 100%)",
        }}
      />
    </>
  );
};

const Palms: React.FC = () => {
  return (
    <>
      <Palm x={860} y={430} scale={1.15} />
      <Palm x={40} y={500} scale={0.9} />
    </>
  );
};

const Palm: React.FC<{ x: number; y: number; scale: number }> = ({
  x,
  y,
  scale,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${scale})`,
        transformOrigin: "bottom center",
      }}
    >
      <div
        style={{
          width: 18,
          height: 280,
          background: "#6a4a2a",
          borderRadius: 10,
          marginLeft: 70,
        }}
      />
      {[-50, -20, 10, 40, 70].map((rotate) => (
        <div
          key={rotate}
          style={{
            position: "absolute",
            top: 0,
            left: 20,
            width: 140,
            height: 28,
            background: "#2f6a38",
            borderRadius: 20,
            transform: `rotate(${rotate}deg)`,
            transformOrigin: "left center",
          }}
        />
      ))}
    </div>
  );
};

const Owner: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      <div
        style={{
          width: 78,
          height: 78,
          borderRadius: "50%",
          background: "#c6865a",
          marginLeft: 22,
        }}
      />
      <div
        style={{
          width: 120,
          height: 170,
          background: "#7ea3c9",
          borderRadius: "40px 40px 18px 18px",
          marginTop: 8,
        }}
      />
      <div
        style={{
          width: 120,
          height: 150,
          background: "#2b3340",
          marginTop: -8,
        }}
      />
    </div>
  );
};
