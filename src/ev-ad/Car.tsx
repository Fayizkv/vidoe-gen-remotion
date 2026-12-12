import { interpolate } from "remotion";
import { COLORS } from "./constants";

export type CarLook = "old" | "sporty" | "xray";

type CarProps = {
  look: CarLook;
  width?: number;
  transformProgress?: number;
  wheelSpin?: number;
};

const mix = (from: string, to: string, t: number) => {
  const parse = (hex: string) => [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
  const a = parse(from);
  const b = parse(to);
  const channel = (index: number) =>
    Math.round(a[index] + (b[index] - a[index]) * t)
      .toString(16)
      .padStart(2, "0");
  return `#${channel(0)}${channel(1)}${channel(2)}`;
};

export const SwiftCar: React.FC<CarProps> = ({
  look,
  width = 860,
  transformProgress = 0,
  wheelSpin = 0,
}) => {
  const sporty = look === "sporty" ? 1 : look === "xray" ? transformProgress : 0;
  const body = mix("#c5ccd3", "#1b2430", sporty);
  const bodyShadow = mix("#8d97a1", "#0d1218", sporty);
  const glass = mix("#9eb4c4", "#163044", sporty);
  const accent = mix("#6d7680", COLORS.cyan, sporty);
  const wheelFill = mix("#3a3f45", "#11151a", sporty);
  const rim = mix("#b7bec6", "#d7fbff", sporty);
  const opacity = look === "xray" ? 0.92 : 1;

  return (
    <svg
      width={width}
      height={width * 0.42}
      viewBox="0 0 860 360"
      style={{ overflow: "visible", opacity }}
    >
      <ellipse cx="430" cy="318" rx="340" ry="22" fill="rgba(0,0,0,0.28)" />
      <path
        d="M78 228 C92 168 150 138 214 132 L292 96 C338 62 418 50 492 70 L612 108 C668 78 734 96 768 154 C792 196 786 236 770 258 L752 280 L118 280 C90 280 72 258 78 228 Z"
        fill={body}
      />
      <path
        d="M214 132 L292 96 C338 62 418 50 492 70 L612 108 C548 128 450 140 360 136 C300 132 248 128 214 132 Z"
        fill={bodyShadow}
        opacity={0.5}
      />
      <path
        d="M318 100 C356 74 424 66 484 86 L590 118 C536 134 456 140 392 134 C348 130 322 116 318 100 Z"
        fill={glass}
      />
      <path
        d="M236 138 C258 118 292 108 318 118 L314 186 L232 194 Z"
        fill={glass}
        opacity={0.92}
      />
      <path
        d="M612 116 C658 96 716 112 748 156 L668 176 L612 132 Z"
        fill={glass}
        opacity={0.9}
      />
      <path
        d="M104 214 C138 192 186 186 228 196 L220 222 L112 230 Z"
        fill={mix("#f4f7fa", "#9ef3ff", sporty)}
      />
      <path
        d="M736 188 C768 186 786 204 782 230 L734 228 Z"
        fill={mix("#d94b4b", "#ff5d7a", sporty)}
      />
      <path
        d="M742 150 C758 168 766 196 760 228"
        fill="none"
        stroke={bodyShadow}
        strokeWidth="8"
        opacity={0.55}
      />
      <path
        d="M250 206 C360 196 520 196 700 214"
        fill="none"
        stroke={accent}
        strokeWidth={sporty > 0.4 ? 6 : 3}
        opacity={0.85}
      />
      {sporty > 0.35 ? (
        <g>
          <path
            d="M150 248 L710 248"
            stroke={COLORS.cyan}
            strokeWidth="4"
            opacity={0.7}
          />
          <circle cx="430" cy="168" r="22" fill="none" stroke={COLORS.cyan} strokeWidth="4" />
          <path
            d="M430 152 L422 170 L434 170 L426 188"
            fill="none"
            stroke={COLORS.mint}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </g>
      ) : null}
      <Wheel cx={236} cy={268} spin={wheelSpin} fill={wheelFill} rim={rim} sporty={sporty} />
      <Wheel cx={636} cy={268} spin={wheelSpin} fill={wheelFill} rim={rim} sporty={sporty} />
      {look === "xray" ? (
        <Powertrain progress={transformProgress} />
      ) : null}
    </svg>
  );
};

const Wheel: React.FC<{
  cx: number;
  cy: number;
  spin: number;
  fill: string;
  rim: string;
  sporty: number;
}> = ({ cx, cy, spin, fill, rim, sporty }) => {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${spin})`}>
      <circle r={sporty > 0.5 ? 50 : 46} fill={fill} />
      <circle r={sporty > 0.5 ? 30 : 24} fill={rim} />
      <circle r="8" fill={fill} />
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <rect
          key={angle}
          x="-4"
          y={sporty > 0.5 ? -28 : -22}
          width="8"
          height={sporty > 0.5 ? 20 : 14}
          rx="2"
          fill={fill}
          transform={`rotate(${angle})`}
        />
      ))}
    </g>
  );
};

const Powertrain: React.FC<{ progress: number }> = ({ progress }) => {
  const iceOpacity = interpolate(progress, [0, 0.45], [0.95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const evOpacity = interpolate(progress, [0.35, 0.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <g>
      <g opacity={iceOpacity}>
        <rect x="292" y="176" width="92" height="62" rx="8" fill="#5b4638" />
        <rect x="304" y="188" width="18" height="38" rx="3" fill="#c47a45" />
        <rect x="328" y="188" width="18" height="38" rx="3" fill="#c47a45" />
        <rect x="352" y="188" width="18" height="38" rx="3" fill="#c47a45" />
      </g>
      <g opacity={evOpacity}>
        <rect x="286" y="178" width="78" height="58" rx="12" fill="#12343c" stroke={COLORS.cyan} strokeWidth="3" />
        <circle cx="325" cy="207" r="16" fill="none" stroke={COLORS.mint} strokeWidth="4" />
        <rect x="430" y="214" width="168" height="36" rx="8" fill="#0d2a24" stroke={COLORS.mint} strokeWidth="3" />
        <rect
          x="438"
          y="222"
          width={interpolate(progress, [0.4, 1], [20, 150], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          height="20"
          rx="5"
          fill={COLORS.mint}
        />
      </g>
    </g>
  );
};
