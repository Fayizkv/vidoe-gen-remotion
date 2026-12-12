import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";

const GLYPHS =
  "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜ0123456789<>/\\|#$*+-=";

const COLUMNS = 18;
const ROWS = 40;

const seeded = (n: number) => {
  const value = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const glyphAt = (column: number, row: number, tick: number) => {
  const index = Math.floor(
    seeded(column * 19.17 + row * 7.31 + tick * 0.37) * GLYPHS.length,
  );
  return GLYPHS[index] ?? "0";
};

export const HackerBackdrop: React.FC<{ frame: number }> = ({ frame }) => {
  const { width, height } = useVideoConfig();
  const boot = interpolate(frame, [0, 16], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanY = ((frame * 7) % (height + 80)) - 40;
  const terminal = "> boot sequence: hello_world --theme=matrix";
  const typed = Math.floor(
    interpolate(frame, [6, 52], [0, terminal.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        opacity: boot,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 46%, rgba(0, 255, 70, 0.16) 0%, rgba(0, 40, 12, 0.18) 38%, rgba(0, 0, 0, 0.92) 72%)",
        }}
      />

      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 255, 70, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 70, 0.07) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 78%)",
        }}
      />

      {Array.from({ length: COLUMNS }, (_, column) => {
        const speed = 0.28 + seeded(column + 3) * 0.85;
        const head = (frame * speed + seeded(column + 11) * ROWS) % (ROWS + 8);
        const left = (column / COLUMNS) * width + 8;

        return (
          <div
            key={column}
            style={{
              position: "absolute",
              top: 0,
              left,
              width: width / COLUMNS,
              height,
              fontFamily:
                "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
              fontSize: 20,
              lineHeight: `${height / ROWS}px`,
              color: "#00ff41",
              textShadow: "0 0 10px rgba(0, 255, 65, 0.75)",
              opacity: 0.62 + seeded(column + 21) * 0.3,
            }}
          >
            {Array.from({ length: ROWS }, (_, row) => {
              const distance = head - row;
              const glow =
                distance >= 0 && distance < 1
                  ? 1
                  : distance >= 1 && distance < 8
                    ? 0.72 - distance * 0.07
                    : 0.12;
              const tick = Math.floor(frame / 4);

              return (
                <div
                  key={row}
                  style={{
                    opacity: Math.max(0.22, glow),
                    color: distance >= 0 && distance < 1 ? "#d8ffd8" : "#00ff41",
                  }}
                >
                  {glyphAt(column, row, tick)}
                </div>
              );
            })}
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: scanY,
          height: 90,
          background:
            "linear-gradient(to bottom, transparent, rgba(0, 255, 70, 0.10), transparent)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 72,
          left: 48,
          color: "#00ff41",
          fontFamily:
            "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
          fontSize: 22,
          letterSpacing: 1.4,
          textShadow: "0 0 10px rgba(0, 255, 65, 0.7)",
        }}
      >
        SYS://REMOTION
        <div style={{ opacity: 0.7, marginTop: 8, fontSize: 16 }}>
          NODE 0x7F · CHANNEL GREEN
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 48,
          right: 48,
          bottom: 88,
          color: "#7CFF9A",
          fontFamily:
            "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
          fontSize: 22,
          textShadow: "0 0 10px rgba(0, 255, 65, 0.55)",
        }}
      >
        {terminal.slice(0, typed)}
        <span style={{ opacity: frame % 16 < 8 ? 1 : 0 }}>█</span>
      </div>

      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.0) 0px, rgba(0, 0, 0, 0.0) 2px, rgba(0, 0, 0, 0.22) 3px, rgba(0, 0, 0, 0.22) 4px)",
          pointerEvents: "none",
        }}
      />

      <AbsoluteFill
        style={{
          boxShadow: "inset 0 0 140px rgba(0, 0, 0, 0.78)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
