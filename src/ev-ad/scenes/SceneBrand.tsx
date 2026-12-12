import { AbsoluteFill, interpolate } from "remotion";
import { SwiftCar } from "../Car";
import { BRAND_NAME, COLORS, TITLES } from "../constants";
import { TitleBlock } from "../Chrome";
import { FONT_LATIN, FONT_ML } from "../fonts";

export const SceneBrand: React.FC<{ frame: number; duration: number }> = ({
  frame,
  duration,
}) => {
  const carIn = interpolate(frame, [0, 24], [80, 0], {
    extrapolateRight: "clamp",
  });
  const logoIn = interpolate(frame, [18, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaIn = interpolate(frame, [48, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 42%, #163844 0%, #070b10 62%, #04070a 100%)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 620 + carIn,
          filter: "drop-shadow(0 0 40px rgba(60,224,255,0.28))",
        }}
      >
        <SwiftCar look="sporty" width={940} wheelSpin={frame * 2} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1080,
          textAlign: "center",
          opacity: logoIn,
        }}
      >
        <div
          style={{
            fontFamily: FONT_LATIN,
            fontSize: 86,
            letterSpacing: 10,
            color: COLORS.cream,
          }}
        >
          {BRAND_NAME}
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: FONT_LATIN,
            fontSize: 28,
            letterSpacing: 4,
            color: COLORS.cyan,
          }}
        >
          OLD CAR. NEW ELECTRIC LIFE.
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 180,
          right: 180,
          bottom: 280,
          height: 110,
          borderRadius: 999,
          background: `linear-gradient(90deg, ${COLORS.cyan}, ${COLORS.mint})`,
          color: "#062028",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: `${FONT_ML}, ${FONT_LATIN}, sans-serif`,
          fontSize: 40,
          fontWeight: 700,
          opacity: ctaIn,
          transform: `translateY(${(1 - ctaIn) * 24}px)`,
        }}
      >
        കൂടുതൽ അറിയാൻ
      </div>
      <TitleBlock
        text={TITLES.brand}
        localFrame={frame}
        duration={duration}
        tone="light"
      />
    </AbsoluteFill>
  );
};
