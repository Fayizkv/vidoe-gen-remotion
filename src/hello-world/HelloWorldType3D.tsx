import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Font } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";

const LINES = ["HELLO", "WORLD"];
const SIZE = 0.56;
const DEPTH = 0.2;
const LETTER_GAP = 0.028;
const LINE_HEIGHT = 0.86;

type Glyph = {
  char: string;
  geometry: TextGeometry | null;
  x: number;
  y: number;
  width: number;
};

const seeded = (n: number) => {
  const value = Math.sin(n * 91.7 + 17.3) * 43758.5453;
  return value - Math.floor(value);
};

const makeGlyph = (font: Font, char: string): Glyph => {
  const geometry = new TextGeometry(char, {
    font,
    size: SIZE,
    depth: DEPTH,
    curveSegments: 8,
    bevelEnabled: true,
    bevelThickness: 0.016,
    bevelSize: 0.011,
    bevelSegments: 3,
  });
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  if (!box) {
    throw new Error(`Could not measure 3D glyph "${char}"`);
  }

  const width = box.max.x - box.min.x;
  geometry.translate(-box.min.x, -((box.max.y + box.min.y) / 2), -DEPTH / 2);

  return { char, geometry, x: 0, y: 0, width };
};

const layoutText = (font: Font) => {
  const glyphs: Glyph[] = [];

  LINES.forEach((line, lineIndex) => {
    const lineGlyphs: Glyph[] = [];
    let cursor = 0;

    for (const char of line) {
      const glyph = makeGlyph(font, char);
      glyph.x = cursor;
      lineGlyphs.push(glyph);
      cursor += glyph.width + LETTER_GAP;
    }

    const lineWidth = Math.max(cursor - LETTER_GAP, 0);
    const y = ((LINES.length - 1) / 2 - lineIndex) * LINE_HEIGHT;

    for (const glyph of lineGlyphs) {
      glyph.x -= lineWidth / 2;
      glyph.y = y;
      glyphs.push(glyph);
    }
  });

  return { glyphs };
};

const CameraRig: React.FC = () => {
  const frame = useCurrentFrame();
  const { camera } = useThree();
  const z = interpolate(frame, [0, 70, 240], [9.8, 8.7, 8.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(frame, [0, 240], [0.28, 0.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const x = Math.sin(frame / 78) * 0.16;

  camera.position.set(x, y, z);
  camera.lookAt(0, 0.08, 0);

  return null;
};

const MatrixParticles: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <group>
      {Array.from({ length: 46 }, (_, index) => {
        const x = (seeded(index) - 0.5) * 11;
        const baseY = (seeded(index + 4) - 0.5) * 5.4;
        const z = -1.6 - seeded(index + 9) * 4.2;
        const size = 0.018 + seeded(index + 13) * 0.03;
        const y = baseY + Math.sin(frame / 22 + index) * 0.12;

        return (
          <mesh key={index} position={[x, y, z]}>
            <boxGeometry args={[size, size, size]} />
            <meshStandardMaterial
              color="#00ff41"
              emissive="#00ff41"
              emissiveIntensity={0.8}
              transparent
              opacity={0.35 + seeded(index + 2) * 0.4}
            />
          </mesh>
        );
      })}
    </group>
  );
};

const Letter: React.FC<{
  glyph: Glyph;
  index: number;
}> = ({ glyph, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = 16 + index * 5;
  const progress = spring({
    frame: frame - start,
    fps,
    config: { damping: 13, stiffness: 92, mass: 0.72 },
  });
  const glow = 0.55 + Math.sin((frame + index * 4) / 9) * 0.2;

  if (!glyph.geometry) {
    return null;
  }

  return (
    <mesh
      geometry={glyph.geometry}
      position={[
        glyph.x,
        glyph.y + interpolate(progress, [0, 1], [-0.85, 0]),
        interpolate(progress, [0, 1], [-2.4, 0]),
      ]}
      rotation={[
        interpolate(progress, [0, 1], [0.9, 0]),
        interpolate(progress, [0, 1], [-0.7, 0]),
        0,
      ]}
      scale={interpolate(progress, [0, 1], [0.15, 1])}
    >
      <meshStandardMaterial
        color="#b6ffc4"
        emissive="#00ff41"
        emissiveIntensity={glow}
        metalness={0.38}
        roughness={0.24}
        transparent
        opacity={interpolate(progress, [0, 0.2, 1], [0, 0.7, 1])}
      />
    </mesh>
  );
};

export const HelloWorldType3D: React.FC<{ font: Font }> = ({ font }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { glyphs } = useMemo(() => layoutText(font), [font]);
  const assembled = spring({
    frame: frame - 92,
    fps,
    config: { damping: 18, stiffness: 70 },
  });
  const spin = interpolate(assembled, [0, 1], [0.18, 0]) + Math.sin(frame / 46) * 0.05;
  const tilt = interpolate(frame, [0, 240], [0.16, -0.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  useEffect(() => {
    return () => {
      for (const glyph of glyphs) {
        glyph.geometry?.dispose();
      }
    };
  }, [glyphs]);

  return (
    <>
      <CameraRig />
      <ambientLight intensity={0.28} color="#0b3d16" />
      <directionalLight position={[2.4, 3.4, 4.2]} intensity={1.35} color="#e7ffe9" />
      <pointLight
        position={[-3.1, 1.1, 2.6]}
        intensity={22}
        color="#00ff66"
        distance={14}
      />
      <pointLight
        position={[3.3, -0.8, 2.1]}
        intensity={12}
        color="#39ff14"
        distance={12}
      />

      <gridHelper
        args={[18, 28, "#0a7a2c", "#045018"]}
        position={[0, -2.15, 0]}
      />
      <MatrixParticles />

      <group position={[0, 0.18, 0]} rotation={[tilt, spin, 0]}>
        {glyphs.map((glyph, index) => (
          <Letter key={`${glyph.char}-${index}`} glyph={glyph} index={index} />
        ))}
      </group>
    </>
  );
};
