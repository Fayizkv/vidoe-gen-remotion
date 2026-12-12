import { AbsoluteFill, interpolate } from "remotion";
import { SwiftCar } from "../Car";
import { COLORS, TITLES } from "../constants";
import { TitleBlock } from "../Chrome";
import { FONT_LATIN, FONT_ML } from "../fonts";

export const SceneProblem: React.FC<{ frame: number; duration: number }> = ({
  frame,
  duration,
}) => {
  const beat = frame < 70 ? 0 : frame < 140 ? 1 : 2;
  const local = beat === 0 ? frame : beat === 1 ? frame - 70 : frame - 140;

  return (
    <AbsoluteFill style={{ background: "#1a120d", overflow: "hidden" }}>
      {beat === 0 ? <PetrolBeat frame={local} /> : null}
      {beat === 1 ? <BillBeat frame={local} /> : null}
      {beat === 2 ? <MechanicBeat frame={local} /> : null}
      <TitleBlock
        text={TITLES.problem}
        localFrame={frame}
        duration={duration}
        tone="warm"
      />
    </AbsoluteFill>
  );
};

const PetrolBeat: React.FC<{ frame: number }> = ({ frame }) => {
  const fill = interpolate(frame, [0, 60], [18, 86], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #2a1b12, #120d0a)",
        }}
      />
      <div style={{ position: "absolute", left: 40, bottom: 560 }}>
        <SwiftCar look="old" width={700} />
      </div>
      <div
        style={{
          position: "absolute",
          right: 90,
          top: 620,
          width: 220,
          height: 520,
          borderRadius: 28,
          background: "#d9dde2",
          boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
        }}
      >
        <div
          style={{
            margin: 24,
            height: 180,
            borderRadius: 16,
            background: "#1b242c",
            color: COLORS.amber,
            fontFamily: FONT_LATIN,
            fontSize: 42,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ₹ {Math.round(fill * 1.4)}
        </div>
        <div
          style={{
            position: "absolute",
            left: 70,
            bottom: 40,
            width: 80,
            height: 220,
            borderRadius: 18,
            background: "#2f3a44",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 620,
          top: 1040,
          width: 250,
          height: 26,
          background: "#2a3138",
          borderRadius: 12,
          transform: "rotate(-28deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 590,
          top: 1108,
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: COLORS.amber,
        }}
      />
    </AbsoluteFill>
  );
};

const BillBeat: React.FC<{ frame: number }> = ({ frame }) => {
  const amount = Math.round(
    interpolate(frame, [0, 60], [4200, 9800], { extrapolateRight: "clamp" }),
  );
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #241910, #0f0b09)",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 760,
          padding: 48,
          borderRadius: 28,
          background: "#f6efe3",
          color: "#2a2118",
          boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
          transform: `rotate(${interpolate(frame, [0, 60], [-4, 2])}deg)`,
        }}
      >
        <div style={{ fontFamily: FONT_LATIN, fontSize: 28, letterSpacing: 4 }}>
          FUEL BILL
        </div>
        <div
          style={{
            fontFamily: FONT_ML,
            fontSize: 42,
            marginTop: 18,
          }}
        >
          ഈ മാസത്തെ പെട്രോൾ
        </div>
        <div
          style={{
            fontFamily: FONT_LATIN,
            fontSize: 110,
            marginTop: 24,
            color: COLORS.rust,
          }}
        >
          ₹{amount}
        </div>
        <div style={{ marginTop: 28, height: 2, background: "#d8cbb8" }} />
        <div
          style={{
            marginTop: 24,
            fontFamily: FONT_ML,
            fontSize: 34,
            color: "#6a5644",
          }}
        >
          Maintenance + service കൂടി...
        </div>
      </div>
    </AbsoluteFill>
  );
};

const MechanicBeat: React.FC<{ frame: number }> = ({ frame }) => {
  const lean = interpolate(frame, [0, 50], [0, 12], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#16110e" }}>
      <div style={{ position: "absolute", left: 70, bottom: 620 }}>
        <SwiftCar look="old" width={940} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 980,
          width: 280,
          height: 28,
          background: "#3a2a20",
          transform: "rotate(-6deg)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 1080 + lean,
          width: 150,
        }}
      >
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: "50%",
            background: "#c6865a",
            marginLeft: 30,
          }}
        />
        <div
          style={{
            width: 140,
            height: 180,
            background: "#3d4c3a",
            borderRadius: 24,
            marginTop: 8,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: 210,
          top: 1188,
          width: 90,
          height: 16,
          background: COLORS.amber,
          borderRadius: 8,
          boxShadow: `0 0 24px ${COLORS.amber}`,
        }}
      />
    </AbsoluteFill>
  );
};
