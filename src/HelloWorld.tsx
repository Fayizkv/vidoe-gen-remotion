import { Audio } from "@remotion/media";
import { ThreeCanvas } from "@remotion/three";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HackerBackdrop } from "./hello-world/HackerBackdrop";
import { HelloWorldType3D } from "./hello-world/HelloWorldType3D";
import { useHelloFont } from "./hello-world/load-font";

const SOUNDTRACK = staticFile("audio/interstellar-space.mp3");

export const HELLO_WORLD_FPS = 30;
export const HELLO_WORLD_DURATION_SECONDS = 8;
export const HELLO_WORLD_DURATION =
  HELLO_WORLD_FPS * HELLO_WORLD_DURATION_SECONDS;
export const HELLO_WORLD_WIDTH = 1080;
export const HELLO_WORLD_HEIGHT = 1920;

export const HelloWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const font = useHelloFont();
  const volume = interpolate(
    frame,
    [0, 18, durationInFrames - 24, durationInFrames - 1],
    [0, 0.72, 0.72, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Audio src={SOUNDTRACK} volume={volume} />
      <HackerBackdrop frame={frame} />
      {font ? (
        <ThreeCanvas
          width={width}
          height={height}
          camera={{ fov: 40, position: [0, 0.2, 9.2], near: 0.1, far: 80 }}
          gl={{ alpha: true, antialias: true }}
          style={{ backgroundColor: "transparent" }}
        >
          <HelloWorldType3D font={font} />
        </ThreeCanvas>
      ) : null}
      <AbsoluteFill
        style={{
          background:
            "repeating-linear-gradient(to bottom, rgba(0, 255, 70, 0.00) 0px, rgba(0, 255, 70, 0.00) 3px, rgba(0, 20, 0, 0.16) 4px)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
