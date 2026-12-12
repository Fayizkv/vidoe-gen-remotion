import { Composition } from "remotion";
import { EvAd } from "./ev-ad/EvAd";
import {
  EV_AD_DURATION,
  EV_AD_FPS,
  EV_AD_HEIGHT,
  EV_AD_WIDTH,
} from "./ev-ad/constants";
import {
  HELLO_WORLD_DURATION,
  HELLO_WORLD_FPS,
  HELLO_WORLD_HEIGHT,
  HELLO_WORLD_WIDTH,
  HelloWorld,
} from "./HelloWorld";

export const MyComposition = () => {
  return (
    <>
      <Composition
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={HELLO_WORLD_DURATION}
        fps={HELLO_WORLD_FPS}
        width={HELLO_WORLD_WIDTH}
        height={HELLO_WORLD_HEIGHT}
      />
      <Composition
        id="EvAd"
        component={EvAd}
        durationInFrames={EV_AD_DURATION}
        fps={EV_AD_FPS}
        width={EV_AD_WIDTH}
        height={EV_AD_HEIGHT}
      />
    </>
  );
};
