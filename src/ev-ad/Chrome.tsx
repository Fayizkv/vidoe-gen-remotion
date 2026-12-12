import { interpolate, useCurrentFrame } from "remotion";
import { CAPTIONS, COLORS, EV_AD_DURATION } from "./constants";
import { FONT_LATIN, FONT_ML } from "./fonts";

export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  const shift = (frame * 13) % 7;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity: 0.08,
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.55) 0.6px, transparent 0.7px)",
        backgroundSize: "3px 3px",
        transform: `translate(${shift}px, ${-shift}px)`,
        mixBlendMode: "overlay",
      }}
    />
  );
};

export const Vignette: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background:
          "radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,0.55) 100%)",
      }}
    />
  );
};

export const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const width = interpolate(frame, [0, EV_AD_DURATION - 1], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 8,
        background: "rgba(255,255,255,0.08)",
      }}
    >
      <div
        style={{
          width: `${width}%`,
          height: "100%",
          background: `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.cyan})`,
        }}
      />
    </div>
  );
};

export const TitleBlock: React.FC<{
  text: string;
  localFrame: number;
  duration: number;
  tone?: "warm" | "cool" | "light" | "dark";
}> = ({ text, localFrame, duration, tone = "warm" }) => {
  const enter = interpolate(localFrame, [6, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leave = interpolate(localFrame, [duration - 12, duration - 2], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(enter, [0, 1], [28, 0]);
  const color =
    tone === "cool"
      ? COLORS.cyan
      : tone === "light"
        ? COLORS.cream
        : tone === "dark"
          ? "#2a1a10"
          : COLORS.gold;

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        top: 168,
        opacity: enter * leave,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          fontFamily: `${FONT_ML}, ${FONT_LATIN}, sans-serif`,
          fontWeight: 700,
          fontSize: text.length > 28 ? 62 : 74,
          lineHeight: 1.18,
          color,
          textShadow: "0 10px 30px rgba(0,0,0,0.55)",
        }}
      >
        {text}
      </div>
    </div>
  );
};

export const CaptionBar: React.FC<{ frame: number }> = ({ frame }) => {
  const caption = CAPTIONS.find((item) => frame >= item.from && frame <= item.to);
  if (!caption) {
    return null;
  }
  const opacity = interpolate(
    frame,
    [caption.from, caption.from + 8, caption.to - 8, caption.to],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        right: 56,
        bottom: 92,
        opacity,
        padding: "22px 28px",
        borderRadius: 24,
        background: "rgba(6, 10, 14, 0.72)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        style={{
          fontFamily: `${FONT_ML}, ${FONT_LATIN}, sans-serif`,
          fontWeight: 400,
          fontSize: 34,
          lineHeight: 1.35,
          color: COLORS.cream,
          textAlign: "center",
        }}
      >
        {caption.text}
      </div>
    </div>
  );
};
