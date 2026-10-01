import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type VisualKind = "projects" | "interview";

interface ScenePalette {
  primary: string;
  secondary: string;
  accent: string;
  surface: string;
  ink: string;
}

function cssColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value ? `hsl(${value})` : fallback;
}

function useScenePalette() {
  const { resolvedTheme } = useTheme();
  const [palette, setPalette] = useState<ScenePalette | null>(null);

  useEffect(() => {
    setPalette({
      primary: cssColor("--primary", "hsl(211 100% 50%)"),
      secondary: cssColor("--accent-purple", "hsl(268 82% 62%)"),
      accent: cssColor("--accent-green", "hsl(155 70% 44%)"),
      surface: cssColor("--card", "hsl(0 0% 100%)"),
      ink: cssColor("--foreground", "hsl(220 24% 12%)"),
    });
  }, [resolvedTheme]);

  return palette;
}

function ProjectFolder({ palette, reduceMotion }: { palette: ScenePalette; reduceMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const files = useRef<THREE.Group>(null);

  useFrame(({ clock }, rawDelta) => {
    if (reduceMotion) return;
    const delta = Math.min(rawDelta, 0.05);
    const time = clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y += delta * 0.18;
      group.current.position.y = Math.sin(time * 0.85) * 0.09;
    }
    if (files.current) files.current.position.y = 0.18 + Math.sin(time * 1.15) * 0.07;
  });

  return (
    <group ref={group} rotation={[-0.1, -0.35, 0.04]} scale={0.92}>
      <RoundedBox args={[3.4, 0.34, 2.35]} radius={0.14} smoothness={4} position={[0, -0.5, 0]} castShadow>
        <meshStandardMaterial color={palette.primary} roughness={0.28} metalness={0.12} />
      </RoundedBox>
      <RoundedBox args={[1.5, 0.3, 0.75]} radius={0.12} smoothness={4} position={[-0.78, -0.22, -0.76]} castShadow>
        <meshStandardMaterial color={palette.primary} roughness={0.3} />
      </RoundedBox>
      <group ref={files} position={[0, 0.18, 0]}>
        {[-0.78, 0, 0.78].map((x, index) => (
          <group key={x} position={[x, index * 0.12, index === 1 ? 0.04 : 0]} rotation={[0.06, 0, (index - 1) * 0.05]}>
            <RoundedBox args={[1.08, 1.45, 0.09]} radius={0.08} smoothness={3} castShadow>
              <meshStandardMaterial color={index === 1 ? palette.surface : palette.secondary} roughness={0.42} />
            </RoundedBox>
            {[0.32, 0.04, -0.24].map((y, line) => (
              <mesh key={y} position={[-0.08, y, 0.06]}>
                <boxGeometry args={[line === 1 ? 0.62 : 0.72, 0.055, 0.025]} />
                <meshStandardMaterial color={index === 1 ? palette.primary : palette.surface} roughness={0.5} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
      <mesh position={[1.25, 0.82, 0.35]} rotation={[Math.PI / 2, 0, 0.2]}>
        <torusGeometry args={[0.22, 0.045, 12, 28]} />
        <meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={0.28} />
      </mesh>
    </group>
  );
}

function InterviewOrb({ palette, reduceMotion }: { palette: ScenePalette; reduceMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const rings = useRef<THREE.Group>(null);

  useFrame(({ clock }, rawDelta) => {
    if (reduceMotion) return;
    const delta = Math.min(rawDelta, 0.05);
    const time = clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y += delta * 0.24;
      group.current.position.y = Math.sin(time) * 0.08;
    }
    if (rings.current) rings.current.rotation.z -= delta * 0.32;
  });

  const bars = useMemo(() => [0.38, 0.68, 1.02, 0.78, 0.48], []);

  return (
    <group ref={group} rotation={[-0.08, -0.24, 0]}>
      <mesh castShadow>
        <icosahedronGeometry args={[0.9, 3]} />
        <meshStandardMaterial color={palette.primary} roughness={0.18} metalness={0.28} emissive={palette.primary} emissiveIntensity={0.12} />
      </mesh>
      <mesh position={[0, 0, 0.82]}>
        <sphereGeometry args={[0.37, 24, 18]} />
        <meshStandardMaterial color={palette.surface} roughness={0.25} />
      </mesh>
      <group ref={rings} rotation={[Math.PI / 2.45, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.35, 0.035, 12, 54]} />
          <meshStandardMaterial color={palette.secondary} emissive={palette.secondary} emissiveIntensity={0.32} />
        </mesh>
        <mesh rotation={[0.55, 0.2, 0.35]}>
          <torusGeometry args={[1.65, 0.022, 10, 54]} />
          <meshStandardMaterial color={palette.accent} emissive={palette.accent} emissiveIntensity={0.25} />
        </mesh>
      </group>
      <group position={[0, -1.35, 0.48]}>
        {bars.map((height, index) => (
          <RoundedBox key={index} args={[0.15, height, 0.15]} radius={0.06} smoothness={3} position={[(index - 2) * 0.26, 0, 0]}>
            <meshStandardMaterial color={index === 2 ? palette.secondary : palette.ink} roughness={0.35} />
          </RoundedBox>
        ))}
      </group>
    </group>
  );
}

function Scene({ kind, palette, reduceMotion }: { kind: VisualKind; palette: ScenePalette; reduceMotion: boolean }) {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} castShadow />
      <pointLight position={[-4, 1, 3]} intensity={1.4} color={palette.secondary} />
      <Environment>
        <Lightformer intensity={2} position={[0, 5, 2]} scale={[8, 4, 1]} color={palette.surface} />
        <Lightformer intensity={1.2} position={[-4, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} color={palette.primary} />
      </Environment>
      {kind === "projects" ? (
        <ProjectFolder palette={palette} reduceMotion={reduceMotion} />
      ) : (
        <InterviewOrb palette={palette} reduceMotion={reduceMotion} />
      )}
    </>
  );
}

export function FeaturedCardVisual3D({ kind }: { kind: VisualKind }) {
  const palette = useScenePalette();
  const [mounted, setMounted] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setMounted(true);
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (!mounted || !palette) return <div className="featured-card-3d-placeholder" aria-hidden="true" />;

  return (
    <div className={`featured-card-3d featured-card-3d-${kind}`} aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.8, 5.8], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Scene kind={kind} palette={palette} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}