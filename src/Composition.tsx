import { Composition } from "remotion";
import {
  HELLO_WORLD_DURATION,
  HELLO_WORLD_FPS,
  HELLO_WORLD_HEIGHT,
  HELLO_WORLD_WIDTH,
  HelloWorld,
} from "./HelloWorld";

export const MyComposition = () => {
  return (
    <Composition
      id="HelloWorld"
      component={HelloWorld}
      durationInFrames={HELLO_WORLD_DURATION}
      fps={HELLO_WORLD_FPS}
      width={HELLO_WORLD_WIDTH}
      height={HELLO_WORLD_HEIGHT}
    />
  );
};
