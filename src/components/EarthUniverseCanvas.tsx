import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { ORBIT_DESTINATIONS, OrbitDestination } from '../data/portfolioData';
import {
  useInViewport,
  usePrefersReducedMotion,
  useWebGLAvailable,
} from '../hooks/useCapabilities';

interface EarthUniverseProps {
  mode?: 'hero' | 'horizon';
  converged?: boolean;
  onSelectOrbit?: (destination: OrbitDestination) => void;
  className?: string;
}

const OUTER_HALO_VERTEX = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const OUTER_HALO_FRAGMENT = `
  uniform vec3 glowColor;
  varying vec3 vNormal;
  void main() {
    float rim = clamp(0.72 + dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
    float intensity = pow(rim, 3.2) * 0.95;
    gl_FragColor = vec4(glowColor, intensity);
  }
`;

const INNER_RIM_VERTEX = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const INNER_RIM_FRAGMENT = `
  uniform vec3 glowColor;
  varying vec3 vNormal;
  void main() {
    float fresnel = pow(1.0 - clamp(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 3.4);
    gl_FragColor = vec4(glowColor, fresnel * 0.72);
  }
`;

const SatelliteModel: React.FC<{
  radius: number;
  speed: number;
  phase: number;
  tiltX: number;
  tiltZ: number;
  reducedMotion: boolean;
}> = ({ radius, speed, phase, tiltX, tiltZ, reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = reducedMotion ? phase : clock.elapsedTime * speed + phase;
    groupRef.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius);
    groupRef.current.rotation.y = -t + Math.PI / 2;
  });

  return (
    <group rotation={[tiltX, 0, tiltZ]}>
      <group ref={groupRef} scale={0.085}>
        <mesh>
          <cylinderGeometry args={[0.45, 0.45, 1.1, 12]} />
          <meshStandardMaterial color="#EAF5FF" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.48, 0.48, 0.35, 12]} />
          <meshStandardMaterial color="#d4a24e" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[1.45, 0, 0]}>
          <boxGeometry args={[1.9, 0.04, 0.72]} />
          <meshStandardMaterial
            color="#123a7a"
            emissive="#4B8DFF"
            emissiveIntensity={0.45}
            metalness={0.65}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[-1.45, 0, 0]}>
          <boxGeometry args={[1.9, 0.04, 0.72]} />
          <meshStandardMaterial
            color="#123a7a"
            emissive="#4B8DFF"
            emissiveIntensity={0.45}
            metalness={0.65}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <sphereGeometry args={[0.18, 10, 10]} />
          <meshBasicMaterial color="#65DDF5" />
        </mesh>
      </group>
    </group>
  );
};

const DeepSpaceStarfield: React.FC<{ converged: boolean; reducedMotion: boolean }> = ({
  converged,
  reducedMotion,
}) => {
  const nearRef = useRef<THREE.Points>(null);
  const farRef = useRef<THREE.Points>(null);

  const { farPositions, nearPositions, dustPositions } = useMemo(() => {
    const createShell = (count: number, minR: number, maxR: number) => {
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const r = minR + (((i * 73) % 100) / 100) * (maxR - minR);
        const theta = i * 2.39996;
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        arr[i * 3 + 2] = r * Math.cos(phi);
      }
      return arr;
    };
    return {
      farPositions: createShell(750, 14, 24),
      nearPositions: createShell(260, 6.5, 12.5),
      dustPositions: createShell(180, 2.6, 5.4),
    };
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (farRef.current) farRef.current.rotation.y += delta * 0.008;
    if (nearRef.current) nearRef.current.rotation.y += delta * (converged ? 0.03 : 0.015);
  });

  return (
    <group>
      <points ref={farRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={farPositions.length / 3}
            array={farPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.045} color="#EAF5FF" transparent opacity={0.78} sizeAttenuation />
      </points>
      <points ref={nearRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={nearPositions.length / 3}
            array={nearPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.06} color="#65DDF5" transparent opacity={0.55} sizeAttenuation />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={dustPositions.length / 3}
            array={dustPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.032} color="#6854B8" transparent opacity={0.45} sizeAttenuation />
      </points>
    </group>
  );
};

interface LoadedEarthTextures {
  colorMap?: THREE.Texture;
  normalMap?: THREE.Texture;
  specularMap?: THREE.Texture;
  cloudsMap?: THREE.Texture;
  lightsMap?: THREE.Texture;
}

const RealisticEarthScene: React.FC<{
  mode: 'hero' | 'horizon';
  converged: boolean;
  onSelectOrbit?: (destination: OrbitDestination) => void;
  reducedMotion: boolean;
}> = ({ mode, converged, onSelectOrbit, reducedMotion }) => {
  const [textures, setTextures] = useState<LoadedEarthTextures>({});
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const rigRef = useRef<THREE.Group>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoomTarget, setZoomTarget] = useState<THREE.Vector3 | null>(null);
  const { camera } = useThree();

  // Load Earth textures asynchronously without suspending initial 3D mount
  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();

    const loadTex = (url: string, key: keyof LoadedEarthTextures, isSRGB = false) => {
      loader.load(url, (tex) => {
        if (!active) return;
        if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
        setTextures((prev) => ({ ...prev, [key]: tex }));
      });
    };

    loadTex('/textures/earth_atmos_2048.jpg', 'colorMap', true);
    loadTex('/textures/earth_normal_2048.jpg', 'normalMap');
    loadTex('/textures/earth_specular_2048.jpg', 'specularMap');
    loadTex('/textures/earth_clouds_1024.png', 'cloudsMap', true);

    return () => {
      active = false;
    };
  }, []);

  const outerHaloUniforms = useMemo(
    () => ({ glowColor: { value: new THREE.Color('#4B8DFF') } }),
    []
  );
  const innerRimUniforms = useMemo(
    () => ({ glowColor: { value: new THREE.Color('#65DDF5') } }),
    []
  );

  const orbitDustPositions = useMemo(() => {
    return ORBIT_DESTINATIONS.map((dest) => {
      const count = 48;
      const arr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        arr[i * 3] = Math.cos(a) * dest.orbitRadius;
        arr[i * 3 + 1] = 0;
        arr[i * 3 + 2] = Math.sin(a) * dest.orbitRadius;
      }
      return arr;
    });
  }, []);

  const handleOrbitClick = (dest: OrbitDestination, worldPos: THREE.Vector3) => {
    setZoomTarget(worldPos.clone().multiplyScalar(0.5));
    setTimeout(() => {
      onSelectOrbit?.(dest);
      setTimeout(() => setZoomTarget(null), 900);
    }, 320);
  };

  useFrame((state, delta) => {
    if (!reducedMotion) {
      if (earthRef.current) earthRef.current.rotation.y += delta * 0.055;
      if (cloudsRef.current) cloudsRef.current.rotation.y += delta * 0.072;
    }

    if (rigRef.current) {
      const targetRotY = state.pointer.x * 0.14;
      const targetRotX = -state.pointer.y * 0.09;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 2.5)
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 2.5)
      );
    }

    const defaultPos = new THREE.Vector3(
      mode === 'hero' ? -0.35 : 0,
      mode === 'hero' ? 0.12 : 0.22,
      mode === 'hero' ? 6.4 : 6.1
    );
    const targetCamPos = zoomTarget
      ? defaultPos.clone().lerp(zoomTarget.clone().add(new THREE.Vector3(0, 0, 3.2)), 0.72)
      : defaultPos;

    camera.position.lerp(targetCamPos, Math.min(1, delta * 3.5));
    camera.lookAt(mode === 'hero' ? -0.35 : 0, 0, 0);
  });

  const earthRadius = mode === 'hero' ? 1.65 : 1.5;

  return (
    <group>
      <DeepSpaceStarfield converged={converged} reducedMotion={reducedMotion} />

      <group ref={rigRef} position={[mode === 'hero' ? 0.55 : 0, 0, 0]}>
        {/* Earth Globe */}
        <mesh ref={earthRef} rotation={[0.24, -2.65, 0.1]}>
          <sphereGeometry args={[earthRadius, 64, 64]} />
          <meshPhongMaterial
            key={
              textures.colorMap && textures.normalMap && textures.specularMap
                ? 'earth-full'
                : textures.colorMap
                  ? 'earth-color'
                  : 'earth-base'
            }
            color={textures.colorMap ? '#ffffff' : '#113a73'}
            map={textures.colorMap ?? null}
            normalMap={textures.normalMap ?? null}
            normalScale={new THREE.Vector2(0.85, 0.85)}
            specularMap={textures.specularMap ?? null}
            specular={new THREE.Color('#65DDF5')}
            shininess={26}
            emissive={new THREE.Color('#07152B')}
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Cloud Cover Layer */}
        {textures.cloudsMap && (
          <mesh ref={cloudsRef} rotation={[0.24, -2.65, 0.1]}>
            <sphereGeometry args={[earthRadius * 1.016, 64, 64]} />
            <meshPhongMaterial
              key="earth-clouds"
              map={textures.cloudsMap}
              transparent
              opacity={0.46}
              depthWrite={false}
            />
          </mesh>
        )}

        {/* Inner Atmospheric Cyan Rim */}
        <mesh scale={1.012}>
          <sphereGeometry args={[earthRadius, 48, 48]} />
          <shaderMaterial
            vertexShader={INNER_RIM_VERTEX}
            fragmentShader={INNER_RIM_FRAGMENT}
            uniforms={innerRimUniforms}
            blending={THREE.AdditiveBlending}
            transparent
            depthWrite={false}
          />
        </mesh>

        {/* Outer Atmospheric Scattering Halo */}
        <mesh scale={1.14}>
          <sphereGeometry args={[earthRadius, 48, 48]} />
          <shaderMaterial
            vertexShader={OUTER_HALO_VERTEX}
            fragmentShader={OUTER_HALO_FRAGMENT}
            uniforms={outerHaloUniforms}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
            transparent
            depthWrite={false}
          />
        </mesh>

        {/* Orbital Paths, Glowing Points & Interactive Destinations */}
        {ORBIT_DESTINATIONS.map((dest, idx) => {
          const isHovered = hoveredId === dest.id;
          const radiusScale = mode === 'horizon' && converged ? 0.8 : mode === 'hero' ? 1.04 : 0.96;
          const r = dest.orbitRadius * radiusScale;
          const localNodePos = new THREE.Vector3(
            Math.cos(dest.angle) * r,
            0,
            Math.sin(dest.angle) * r
          );

          return (
            <group
              key={dest.id}
              rotation={[
                mode === 'horizon' && converged ? dest.tiltX * 0.35 : dest.tiltX,
                0,
                mode === 'horizon' && converged ? dest.tiltZ * 0.35 : dest.tiltZ,
              ]}
            >
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[r, isHovered ? 0.012 : 0.006, 12, 140]} />
                <meshBasicMaterial
                  color={isHovered ? '#65DDF5' : dest.color}
                  transparent
                  opacity={isHovered ? 0.88 : 0.38}
                />
              </mesh>

              <points scale={radiusScale}>
                <bufferGeometry>
                  <bufferAttribute
                    attach="attributes-position"
                    count={orbitDustPositions[idx].length / 3}
                    array={orbitDustPositions[idx]}
                    itemSize={3}
                  />
                </bufferGeometry>
                <pointsMaterial
                  size={0.032}
                  color={dest.color}
                  transparent
                  opacity={isHovered ? 0.88 : 0.45}
                  sizeAttenuation
                />
              </points>

              {mode === 'hero' && (
                <group position={localNodePos.toArray()}>
                  {isHovered && (
                    <Line
                      points={[
                        [0, 0, 0],
                        [-localNodePos.x * 0.34, 0, -localNodePos.z * 0.34],
                      ]}
                      color="#65DDF5"
                      lineWidth={1.4}
                      transparent
                      opacity={0.85}
                    />
                  )}

                  <mesh
                    onPointerOver={(e) => {
                      e.stopPropagation();
                      setHoveredId(dest.id);
                      document.body.style.cursor = 'pointer';
                    }}
                    onPointerOut={() => {
                      setHoveredId(null);
                      document.body.style.cursor = 'auto';
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOrbitClick(dest, localNodePos);
                    }}
                  >
                    <sphereGeometry args={[isHovered ? 0.12 : 0.085, 16, 16]} />
                    <meshBasicMaterial color={isHovered ? '#EAF5FF' : dest.color} />
                  </mesh>

                  <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[0.13, 0.17, 24]} />
                    <meshBasicMaterial
                      color="#65DDF5"
                      side={THREE.DoubleSide}
                      transparent
                      opacity={isHovered ? 0.92 : 0.38}
                    />
                  </mesh>

                  <Html
                    position={[0, 0.2, 0]}
                    center
                    style={{ pointerEvents: 'auto' }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredId(dest.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => handleOrbitClick(dest, localNodePos)}
                      className={`focus-ring hidden whitespace-nowrap rounded-full border px-3 py-1 font-interface text-[11px] font-semibold tracking-[0.16em] transition-all duration-200 lg:inline-flex lg:items-center ${
                        isHovered
                          ? 'scale-110 border-[#65DDF5] bg-[#07152B]/95 text-[#EAF5FF] shadow-[0_0_18px_rgba(101,221,245,0.5)]'
                          : 'border-[#4B8DFF]/50 bg-[#02050C]/85 text-[#EAF5FF]/90 hover:border-[#65DDF5]'
                      }`}
                    >
                      <span className="mr-1.5 text-[#65DDF5]">{dest.code}</span>
                      {dest.label}
                    </button>
                  </Html>
                </group>
              )}
            </group>
          );
        })}

        {/* Realistic Moving 3D Satellites */}
        <SatelliteModel
          radius={2.15}
          speed={0.28}
          phase={0.4}
          tiltX={0.48}
          tiltZ={-0.3}
          reducedMotion={reducedMotion}
        />
        <SatelliteModel
          radius={2.6}
          speed={-0.19}
          phase={2.5}
          tiltX={-0.32}
          tiltZ={0.42}
          reducedMotion={reducedMotion}
        />
        <SatelliteModel
          radius={2.88}
          speed={0.14}
          phase={4.2}
          tiltX={0.22}
          tiltZ={0.55}
          reducedMotion={reducedMotion}
        />
      </group>
    </group>
  );
};

const FallbackCosmos: React.FC<{
  mode: 'hero' | 'horizon';
  onSelectOrbit?: (destination: OrbitDestination) => void;
}> = ({ mode, onSelectOrbit }) => (
  <div className="relative flex h-full w-full items-center justify-center">
    <svg viewBox="0 0 420 420" className="h-full max-h-[420px] w-full max-w-[420px]" aria-hidden="true">
      <defs>
        <radialGradient id="earthFallback" cx="38%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#65DDF5" />
          <stop offset="48%" stopColor="#4B8DFF" />
          <stop offset="100%" stopColor="#07152B" />
        </radialGradient>
      </defs>
      <circle cx="210" cy="210" r="108" fill="url(#earthFallback)" opacity="0.92" />
      <ellipse cx="210" cy="210" rx="172" ry="60" transform="rotate(-22 210 210)" fill="none" stroke="#65DDF5" strokeOpacity="0.45" />
      <ellipse cx="210" cy="210" rx="188" ry="74" transform="rotate(24 210 210)" fill="none" stroke="#4B8DFF" strokeOpacity="0.4" />
    </svg>
    {mode === 'hero' && onSelectOrbit && (
      <div className="absolute bottom-4 flex flex-wrap justify-center gap-2 px-4">
        {ORBIT_DESTINATIONS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => onSelectOrbit(d)}
            className="rounded-full border border-[#4B8DFF]/50 bg-[#07152B]/90 px-3 py-1.5 font-interface text-xs text-[#EAF5FF]"
          >
            {d.code} — {d.label}
          </button>
        ))}
      </div>
    )}
  </div>
);

export const EarthUniverseCanvas: React.FC<EarthUniverseProps> = ({
  mode = 'hero',
  converged = false,
  onSelectOrbit,
  className = '',
}) => {
  const webglAvailable = useWebGLAvailable();
  const reducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInViewport<HTMLDivElement>('350px 0px');

  if (!webglAvailable) {
    return (
      <div className={className}>
        <FallbackCosmos mode={mode} onSelectOrbit={onSelectOrbit} />
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      {inView ? (
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [mode === 'hero' ? -0.35 : 0, 0.12, 6.4], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.42} color="#65DDF5" />
          <directionalLight position={[6, 3, 5]} intensity={1.65} color="#EAF5FF" />
          <pointLight position={[-6, -2, -4]} intensity={0.95} color="#4B8DFF" />
          <RealisticEarthScene
            mode={mode}
            converged={converged}
            onSelectOrbit={onSelectOrbit}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <div className="h-56 w-56 rounded-full bg-gradient-to-br from-[#4B8DFF]/25 via-[#07152B] to-[#02050C] shadow-[0_0_60px_rgba(75,141,255,0.2)]" />
        </div>
      )}
    </div>
  );
};
