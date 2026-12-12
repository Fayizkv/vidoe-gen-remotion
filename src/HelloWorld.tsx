import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { HackerBackdrop } from "./hello-world/HackerBackdrop";
import { HelloWorldType3D } from "./hello-world/HelloWorldType3D";
import { useHelloFont } from "./hello-world/load-font";

export const HELLO_WORLD_FPS = 30;
export const HELLO_WORLD_DURATION_SECONDS = 8;
export const HELLO_WORLD_DURATION =
  HELLO_WORLD_FPS * HELLO_WORLD_DURATION_SECONDS;
export const HELLO_WORLD_WIDTH = 1080;
export const HELLO_WORLD_HEIGHT = 1920;

export const HelloWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const font = useHelloFont();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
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
