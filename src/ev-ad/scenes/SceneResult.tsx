import { AbsoluteFill, interpolate } from "remotion";
import { SwiftCar } from "../Car";
import { TITLES } from "../constants";
import { TitleBlock } from "../Chrome";

export const SceneResult: React.FC<{ frame: number; duration: number }> = ({
  frame,
  duration,
}) => {
  const driving = frame < 180;
  const roadShift = (frame * 22) % 90;
  const carX = interpolate(frame, [0, 180], [-40, 80], {
    extrapolateRight: "clamp",
  });
  const smile = interpolate(frame, [180, 210], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #7ec8e3 0%, #c8e6b0 48%, #6aa35a 100%)",
        overflow: "hidden",
      }}
    >
      {driving ? (
        <>
          <Hill />
          <PalmRow shift={roadShift} />
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 300,
              height: 360,
              background: "#4d4a46",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 460,
              left: -roadShift,
              width: 1400,
              height: 10,
              background:
                "repeating-linear-gradient(90deg, #f2e7b2 0 40px, transparent 40px 90px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: carX,
              bottom: 318,
              transform: "scaleX(-1)",
            }}
          >
            <SwiftCar look="sporty" width={920} wheelSpin={frame * 14} />
          </div>
        </>
      ) : (
        <SmileCloseup opacity={smile} />
      )}
      <TitleBlock
        text={TITLES.result}
        localFrame={frame}
        duration={duration}
        tone="light"
      />
    </AbsoluteFill>
  );
};

const Hill: React.FC = () => {
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: -80,
          top: 620,
          width: 700,
          height: 420,
          borderRadius: "50%",
          background: "#3f8a4a",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -120,
          top: 680,
          width: 760,
          height: 380,
          borderRadius: "50%",
          background: "#4f9a55",
        }}
      />
    </>
  );
};

const PalmRow: React.FC<{ shift: number }> = ({ shift }) => {
  return (
    <>
      {[0, 1, 2, 3, 4].map((index) => {
        const left = index * 260 - (shift % 260);
        return (
          <div key={index} style={{ position: "absolute", left, top: 700 }}>
            <div
              style={{
                width: 16,
                height: 260,
                background: "#6a4a2a",
                marginLeft: 54,
              }}
            />
            {[-40, -10, 20, 50].map((rotate) => (
              <div
                key={rotate}
                style={{
                  position: "absolute",
                  top: 8,
                  left: 8,
                  width: 110,
                  height: 22,
                  borderRadius: 16,
                  background: "#2f6a38",
                  transform: `rotate(${rotate}deg)`,
                  transformOrigin: "left center",
                }}
              />
            ))}
          </div>
        );
      })}
    </>
  );
};

const SmileCloseup: React.FC<{ opacity: number }> = ({ opacity }) => {
  return (
    <AbsoluteFill
      style={{
        opacity,
        background: "linear-gradient(180deg, #1b2830, #0d1418)",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ position: "relative", width: 520, height: 760 }}>
        <div
          style={{
            position: "absolute",
            left: 70,
            top: 40,
            width: 380,
            height: 300,
            borderRadius: "190px 190px 80px 80px",
            background: "#2a2118",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 120,
            width: 340,
            height: 380,
            borderRadius: "170px 170px 140px 140px",
            background: "#c6865a",
            boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 160,
            top: 270,
            width: 42,
            height: 42,
            borderRadius: "50%",
            background: "#2a2118",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 160,
            top: 270,
            width: 42,
            height: 42,
            borderRadius: "50%",
            background: "#2a2118",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 175,
            top: 360,
            width: 170,
            height: 70,
            borderBottom: "14px solid #7a3d32",
            borderRadius: "0 0 90px 90px",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 80,
            bottom: 0,
            width: 360,
            height: 220,
            borderRadius: "80px 80px 24px 24px",
            background: "#7ea3c9",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
