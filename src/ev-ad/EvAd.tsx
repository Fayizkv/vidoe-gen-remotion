import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { CaptionBar, Grain, ProgressBar, Vignette } from "./Chrome";
import {
  EV_AD_SOURCE_DURATION,
  EV_AD_SPEED,
  SCENES,
  VOICEOVER_END_FRAME,
} from "./constants";
import { useAdFonts } from "./fonts";
import { SceneBrand } from "./scenes/SceneBrand";
import { SceneFuture } from "./scenes/SceneFuture";
import { SceneOldCar } from "./scenes/SceneOldCar";
import { SceneProblem } from "./scenes/SceneProblem";
import { SceneQuestion } from "./scenes/SceneQuestion";
import { SceneResult } from "./scenes/SceneResult";
import { SceneSolution } from "./scenes/SceneSolution";

const SOUNDTRACK = staticFile("audio/interstellar-space.mp3");
const VOICEOVER = staticFile("audio/voiceover.mp3");

export const EvAd: React.FC = () => {
  const compositionFrame = useCurrentFrame();
  const frame = Math.min(
    EV_AD_SOURCE_DURATION - 1,
    compositionFrame * EV_AD_SPEED,
  );
  const fontsReady = useAdFonts();
  const musicVolume = interpolate(
    frame,
    [
      0,
      16,
      VOICEOVER_END_FRAME,
      VOICEOVER_END_FRAME + 18,
      EV_AD_SOURCE_DURATION - 30,
      EV_AD_SOURCE_DURATION - 1,
    ],
    [0, 0.12, 0.12, 0.32, 0.32, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const voiceVolume = interpolate(
    frame,
    [0, 6, VOICEOVER_END_FRAME - 8, VOICEOVER_END_FRAME],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  if (!fontsReady) {
    return <AbsoluteFill style={{ backgroundColor: "#070b10" }} />;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#070b10" }}>
      <Audio
        src={SOUNDTRACK}
        volume={musicVolume}
        playbackRate={EV_AD_SPEED}
        preservePitch
      />
      <Audio
        src={VOICEOVER}
        volume={voiceVolume}
        playbackRate={EV_AD_SPEED}
        preservePitch
      />
      <Sequence
        from={SCENES.oldCar.from / EV_AD_SPEED}
        durationInFrames={SCENES.oldCar.duration / EV_AD_SPEED}
      >
        <SceneOldCar frame={frame - SCENES.oldCar.from} duration={SCENES.oldCar.duration} />
      </Sequence>
      <Sequence
        from={SCENES.problem.from / EV_AD_SPEED}
        durationInFrames={SCENES.problem.duration / EV_AD_SPEED}
      >
        <SceneProblem
          frame={frame - SCENES.problem.from}
          duration={SCENES.problem.duration}
        />
      </Sequence>
      <Sequence
        from={SCENES.future.from / EV_AD_SPEED}
        durationInFrames={SCENES.future.duration / EV_AD_SPEED}
      >
        <SceneFuture
          frame={frame - SCENES.future.from}
          duration={SCENES.future.duration}
        />
      </Sequence>
      <Sequence
        from={SCENES.question.from / EV_AD_SPEED}
        durationInFrames={SCENES.question.duration / EV_AD_SPEED}
      >
        <SceneQuestion
          frame={frame - SCENES.question.from}
          duration={SCENES.question.duration}
        />
      </Sequence>
      <Sequence
        from={SCENES.solution.from / EV_AD_SPEED}
        durationInFrames={SCENES.solution.duration / EV_AD_SPEED}
      >
        <SceneSolution
          frame={frame - SCENES.solution.from}
          duration={SCENES.solution.duration}
        />
      </Sequence>
      <Sequence
        from={SCENES.result.from / EV_AD_SPEED}
        durationInFrames={SCENES.result.duration / EV_AD_SPEED}
      >
        <SceneResult
          frame={frame - SCENES.result.from}
          duration={SCENES.result.duration}
        />
      </Sequence>
      <Sequence
        from={SCENES.brand.from / EV_AD_SPEED}
        durationInFrames={SCENES.brand.duration / EV_AD_SPEED}
      >
        <SceneBrand
          frame={frame - SCENES.brand.from}
          duration={SCENES.brand.duration}
        />
      </Sequence>
      <CaptionBar frame={frame} />
      <Vignette />
      <Grain />
      <ProgressBar />
    </AbsoluteFill>
  );
};
