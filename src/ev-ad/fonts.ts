import { useEffect, useState } from "react";
import {
  cancelRender,
  continueRender,
  delayRender,
  staticFile,
} from "remotion";

export const FONT_ML = "NotoSansMalayalam";
export const FONT_LATIN = "NotoSansAd";

export const useAdFonts = (): boolean => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender("Loading ad fonts"));

  useEffect(() => {
    let cancelled = false;

    const faces = [
      new FontFace(
        FONT_ML,
        `url(${staticFile("fonts/NotoSansMalayalam-Bold.ttf")})`,
        { weight: "700" },
      ),
      new FontFace(
        FONT_ML,
        `url(${staticFile("fonts/NotoSansMalayalam-Regular.ttf")})`,
        { weight: "400" },
      ),
      new FontFace(FONT_LATIN, `url(${staticFile("fonts/NotoSans-Bold.ttf")})`, {
        weight: "700",
      }),
    ];

    Promise.all(faces.map((face) => face.load()))
      .then((loaded) => {
        if (cancelled) {
          return;
        }
        loaded.forEach((face) => {
          document.fonts.add(face);
        });
        setReady(true);
        continueRender(handle);
      })
      .catch((error: unknown) => {
        cancelRender(
          error instanceof Error
            ? error
            : new Error("Failed to load advertisement fonts"),
        );
      });

    return () => {
      cancelled = true;
    };
  }, [handle]);

  return ready;
};
