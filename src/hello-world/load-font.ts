import { useEffect, useState } from "react";
import {
  cancelRender,
  continueRender,
  delayRender,
  staticFile,
} from "remotion";
import { Font, FontLoader } from "three/addons/loaders/FontLoader.js";

const FONT_URL = staticFile("fonts/helvetiker_bold.typeface.json");

export const useHelloFont = (): Font | null => {
  const [font, setFont] = useState<Font | null>(null);
  const [handle] = useState(() => delayRender("Loading 3D typeface"));

  useEffect(() => {
    let cancelled = false;
    const loader = new FontLoader();

    loader.load(
      FONT_URL,
      (loaded) => {
        if (cancelled) {
          return;
        }
        setFont(loaded);
        continueRender(handle);
      },
      undefined,
      (error) => {
        cancelRender(
          error instanceof Error
            ? error
            : new Error("Failed to load the 3D typeface"),
        );
      },
    );

    return () => {
      cancelled = true;
    };
  }, [handle]);

  return font;
};
