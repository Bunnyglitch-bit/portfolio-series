import { Suspense, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { portfolioConfig } from '../config/portfolioConfig';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { usePortfolioGLTF } from './usePortfolioGLTF';
import { routePoint, routeYaw } from './route';
import type { DriveMode } from './sceneTypes';
import ModelErrorBoundary from './ModelErrorBoundary';

type Props = {
  progress: number;
  sequence: number;
  driveMode: DriveMode;
};

export default function MustangVehicle({ progress, sequence, driveMode }: Props) {
  const fallback = <ProceduralMustang progress={progress} sequence={sequence} driveMode={driveMode} />;
  const modelPath = portfolioConfig.vehicleModelPath;

  return modelPath ? (
    <ModelErrorBoundary key={modelPath} fallback={fallback}>
      <Suspense fallback={fallback}>
        <LicensedMustang progress={progress} sequence={sequence} path={modelPath} />
      </Suspense>
    </ModelErrorBoundary>
  ) : fallback;
}

function ProceduralMustang({ progress, sequence, driveMode }: Props) {
  const car = useRef<THREE.Group>(null);
  const chassis = useRef<THREE.Group>(null);
  const door = useRef<THREE.Group>(null);
  const wheelRefs = useRef<(THREE.Group | null)[]>([]);
  const frontAxle = useRef<THREE.Group>(null);
  const point = useRef(new THREE.Vector3());
  const previousSequence = useRef(sequence);
  const driveStartedAt = useRef(0);
  const stoppedAtViewpoint = progress >= 0.96;

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;
    if (previousSequence.current !== sequence) {
      previousSequence.current = sequence;
      if (sequence >= 6) driveStartedAt.current = time;
    }

    routePoint(progress, point.current);
    if (car.current) {
      car.current.position.set(point.current.x, 0, point.current.z);
      car.current.rotation.y = routeYaw(progress);
      car.current.visible = sequence > 0;
    }

    const launchDistance = sequence >= 6 ? Math.min((time - driveStartedAt.current) * 2.4, 4) : 0;
    if (car.current && !stoppedAtViewpoint && launchDistance > 0) {
      const direction = new THREE.Vector3(Math.sin(car.current.rotation.y), 0, Math.cos(car.current.rotation.y));
      car.current.position.addScaledVector(direction, launchDistance * delta);
    }

    if (chassis.current) {
      chassis.current.position.y = 0.51 + Math.sin(time * 2.1) * (progress > 0.01 && progress < 0.96 ? 0.025 : 0.008);
    }
    if (frontAxle.current) {
      const nextYaw = routeYaw(Math.min(progress + 0.003, 1));
      frontAxle.current.rotation.y = THREE.MathUtils.clamp((nextYaw - routeYaw(progress)) * 7, -0.22, 0.22);
    }

    const doorOpen = sequence === 3 || sequence === 4 || (progress >= 0.88 && progress < 0.92);
    if (door.current) {
      door.current.rotation.y = THREE.MathUtils.damp(door.current.rotation.y, doorOpen ? -0.88 : 0, 4, delta);
    }
    wheelRefs.current.forEach((wheel) => {
      if (wheel) {
        wheel.rotation.x -= delta * (!stoppedAtViewpoint && (progress > 0.01 || sequence >= 6) ? 5 : 0.05);
      }
    });
  });

  const accent = driveMode === 'track' ? '#e10600' : '#59c9a5';
  const ignition = sequence >= 5;

  return (
    <group ref={car}>
      <group ref={chassis}>
        <mesh castShadow receiveShadow position={[0, 0, -0.08]}>
          <boxGeometry args={[2.02, 0.46, 4.65]} />
          <meshPhysicalMaterial color="#111317" metalness={0.88} roughness={0.22} clearcoat={0.95} clearcoatRoughness={0.18} />
        </mesh>
        <mesh castShadow position={[0, 0.17, 1.18]}>
          <boxGeometry args={[1.92, 0.31, 1.82]} />
          <meshPhysicalMaterial color="#17191d" metalness={0.82} roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh castShadow position={[0, 0.28, -0.52]}>
          <boxGeometry args={[1.52, 0.56, 1.7]} />
          <meshPhysicalMaterial color="#080a0d" metalness={0.75} roughness={0.18} clearcoat={0.9} />
        </mesh>
        <mesh position={[0, 0.3, -0.51]}>
          <boxGeometry args={[1.36, 0.38, 1.48]} />
          <meshPhysicalMaterial color="#101923" metalness={0.55} roughness={0.1} transparent opacity={0.78} />
        </mesh>
        <mesh position={[0, 0.02, 2.37]}>
          <boxGeometry args={[1.6, 0.16, 0.12]} />
          <meshStandardMaterial color="#202328" metalness={0.74} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.04, 2.44]}>
          <boxGeometry args={[0.78, 0.15, 0.045]} />
          <meshStandardMaterial color="#08090b" metalness={0.2} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.35, -2.41]}>
          <boxGeometry args={[1.7, 0.12, 0.1]} />
          <meshStandardMaterial color="#17191d" metalness={0.74} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.46, -2.44]}>
          <boxGeometry args={[1.6, 0.08, 0.035]} />
          <meshStandardMaterial color="#a90c09" emissive="#a20b09" emissiveIntensity={1.4} />
        </mesh>
        {[-1, 1].map((side) => (
          <group key={side}>
            <mesh position={[side * 0.69, 0.2, 2.36]}>
              <boxGeometry args={[0.4, 0.16, 0.06]} />
              <meshStandardMaterial
                color="#eaf3ff"
                emissive="#c5e1ff"
                emissiveIntensity={ignition ? 4 : 0.02}
                roughness={0.2}
              />
            </mesh>
            <pointLight
              position={[side * 0.69, 0.22, 3.1]}
              color="#c5e1ff"
              intensity={ignition && !stoppedAtViewpoint ? 6 : 0}
              distance={17}
              decay={2}
            />
            <mesh position={[side * 0.63, 0.45, -2.44]}>
              <boxGeometry args={[0.48, 0.12, 0.05]} />
              <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.3} />
            </mesh>
          </group>
        ))}
        <group ref={frontAxle}>
          <Wheel position={[-0.99, -0.17, 1.48]} wheelRef={(node) => { wheelRefs.current[0] = node; }} />
          <Wheel position={[0.99, -0.17, 1.48]} wheelRef={(node) => { wheelRefs.current[1] = node; }} />
        </group>
        <Wheel position={[-0.99, -0.17, -1.52]} wheelRef={(node) => { wheelRefs.current[2] = node; }} />
        <Wheel position={[0.99, -0.17, -1.52]} wheelRef={(node) => { wheelRefs.current[3] = node; }} />
        <group ref={door} position={[1.01, 0.1, -0.08]}>
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[0.075, 0.47, 1.2]} />
            <meshPhysicalMaterial color="#111317" metalness={0.84} roughness={0.2} clearcoat={0.8} />
          </mesh>
          <mesh position={[0.015, 0.2, 0.01]}>
            <boxGeometry args={[0.025, 0.26, 0.91]} />
            <meshPhysicalMaterial color="#101923" metalness={0.6} roughness={0.12} transparent opacity={0.8} />
          </mesh>
        </group>
        <mesh position={[0, 0.5, -0.86]}>
          <boxGeometry args={[0.48, 0.025, 0.035]} />
          <meshBasicMaterial color={accent} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.48, -0.72]}>
          <boxGeometry args={[0.42, 0.12, 0.025]} />
          <meshBasicMaterial color="#e10600" transparent opacity={ignition ? 0.9 : 0.05} toneMapped={false} />
        </mesh>
        <mesh position={[-1.02, 0.05, 0.55]}>
          <boxGeometry args={[0.035, 0.025, 2.7]} />
          <meshStandardMaterial color="#a9adb3" metalness={0.82} roughness={0.18} />
        </mesh>
      </group>
    </group>
  );
}

function Wheel({
  position,
  wheelRef,
}: {
  position: [number, number, number];
  wheelRef: (node: THREE.Group | null) => void;
}) {
  return (
    <group ref={wheelRef} position={position} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.39, 0.39, 0.25, 28]} />
        <meshStandardMaterial color="#070809" roughness={0.78} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.25, 0.25, 0.26, 24]} />
        <meshStandardMaterial color="#858b92" metalness={0.93} roughness={0.2} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.13, 0.13, 0.27, 16]} />
        <meshStandardMaterial color="#202328" metalness={0.72} roughness={0.3} />
      </mesh>
      {Array.from({ length: 5 }, (_, index) => (
        <mesh key={index} rotation={[0, 0, (index / 5) * Math.PI * 2]}>
          <boxGeometry args={[0.055, 0.2, 0.035]} />
          <meshStandardMaterial color="#c0c3c6" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function LicensedMustang({ progress, sequence, path }: { progress: number; sequence: number; path: string }) {
  const { scene, animations } = usePortfolioGLTF(path);
  const model = useMemo(() => clone(scene), [scene]);
  const wheels = useMemo(() => {
    const candidates: THREE.Object3D[] = [];
    model.traverse((node) => {
      if (/wheel|tire/i.test(node.name)) candidates.push(node);
    });
    return candidates;
  }, [model]);
  const car = useRef<THREE.Group>(null);
  const point = useRef(new THREE.Vector3());
  const mixer = useMemo(() => new THREE.AnimationMixer(model), [model]);

  useFrame((_, delta) => {
    routePoint(progress, point.current);
    if (car.current) {
      car.current.position.set(point.current.x, 0, point.current.z);
      car.current.rotation.y = routeYaw(progress);
      car.current.visible = sequence > 0;
    }
    wheels.forEach((wheel) => { wheel.rotation.x -= delta * 4; });
    mixer.update(delta);
  });

  if (animations.length) {
    animations.forEach((clip) => {
      if (/drive|wheel|idle/i.test(clip.name)) mixer.clipAction(clip).play();
    });
  }

  return (
    <group ref={car}>
      <primitive object={model} scale={portfolioConfig.vehicleModelScale} />
    </group>
  );
}

