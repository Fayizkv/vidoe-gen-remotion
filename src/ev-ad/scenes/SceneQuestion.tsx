import { AbsoluteFill, interpolate } from "remotion";
import { SwiftCar } from "../Car";
import { COLORS, TITLES } from "../constants";
import { TitleBlock } from "../Chrome";
import { FONT_LATIN } from "../fonts";

export const SceneQuestion: React.FC<{ frame: number; duration: number }> = ({
  frame,
  duration,
}) => {
  const progress = interpolate(frame, [24, duration - 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glow = interpolate(progress, [0, 1], [0.1, 0.8]);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 55%, #16303a 0%, #070b10 70%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 620,
          height: 520,
          borderRadius: 40,
          border: `1px solid rgba(60,224,255,${0.15 + glow * 0.4})`,
          boxShadow: `0 0 ${40 + glow * 80}px rgba(60,224,255,${glow * 0.35})`,
        }}
      />
      <div style={{ position: "absolute", left: 90, top: 760 }}>
        <SwiftCar look="xray" width={900} transformProgress={progress} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 1280,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: FONT_LATIN,
          fontSize: 28,
          letterSpacing: 2,
          color: COLORS.cyan,
          opacity: interpolate(progress, [0.45, 0.7], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span>ELECTRIC MOTOR</span>
        <span>BATTERY PACK</span>
      </div>
      <TitleBlock
        text={TITLES.question}
        localFrame={frame}
        duration={duration}
        tone="cool"
      />
    </AbsoluteFill>
  );
};
