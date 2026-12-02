import { Suspense, forwardRef, useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { portfolioConfig } from '../config/portfolioConfig';
import { usePortfolioGLTF } from './usePortfolioGLTF';
import { routePoint, routeRight, routeYaw } from './route';
import type { DriverState } from './sceneTypes';
import ModelErrorBoundary from './ModelErrorBoundary';

type Props = {
  progress: number;
  sequence: number;
  modelPath: string | null;
};

type MotionProps = Omit<Props, 'modelPath'>;

export default function DriverCharacter({ progress, sequence, modelPath }: Props) {
  const state = driverState(progress, sequence);
  const fallback = <ProceduralDriver progress={progress} sequence={sequence} state={state} />;

  return modelPath ? (
    <ModelErrorBoundary key={modelPath} fallback={fallback}>
      <Suspense fallback={fallback}>
        <RiggedDriver progress={progress} sequence={sequence} state={state} path={modelPath} />
      </Suspense>
    </ModelErrorBoundary>
  ) : (
    fallback
  );
}

function driverState(progress: number, sequence: number): DriverState {
  if (progress >= 0.97) return 'final_pose';
  if (progress >= 0.92) return 'walk_beside';
  if (progress >= 0.88) return 'exit_car';
  if (sequence >= 6) return progress < 0.02 ? 'sit_cockpit' : 'driving';
  if (sequence === 5) return 'ignite_engine';
  if (sequence === 4) return 'enter_car';
  if (sequence === 3) return 'open_door';
  if (sequence === 2) return 'walk_approach';
  return 'idle';
}

function ProceduralDriver({
  progress,
  state,
}: MotionProps & { state: DriverState }) {
  const root = useRef<THREE.Group>(null);
  const torso = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const position = useRef(new THREE.Vector3());
  const side = useRef(new THREE.Vector3());
  const approach = useRef(0);

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;
    const endingProgress = THREE.MathUtils.clamp((progress - 0.88) / 0.09, 0, 1);
    const visible = !['driving', 'sit_cockpit', 'ignite_engine'].includes(state);
    if (!root.current) return;

    routePoint(progress, position.current);
    routeRight(progress, side.current);
    let offset = 4;
    if (state === 'walk_approach') {
      approach.current = Math.min(1, approach.current + delta * 0.8);
      offset = THREE.MathUtils.lerp(4, 2.05, approach.current);
    } else if (state === 'idle') {
      approach.current = 0;
    }
    if (state === 'open_door') offset = 2.05;
    if (state === 'enter_car') offset = THREE.MathUtils.lerp(1.7, 0.78, 0.62);
    if (state === 'exit_car') offset = THREE.MathUtils.lerp(0.7, 2.4, endingProgress);
    if (state === 'walk_beside') offset = THREE.MathUtils.lerp(2.4, 3.2, endingProgress);
    if (state === 'final_pose') offset = 3.2;
    root.current.position.copy(position.current).addScaledVector(side.current, offset);
    root.current.position.y = state === 'enter_car'
      ? -0.22
      : Math.sin(time * 2) * (state === 'idle' || state === 'final_pose' ? 0.012 : 0.035);
    root.current.rotation.y = routeYaw(progress) - Math.PI / 2;
    root.current.visible = visible;

    const walking = state === 'walk_approach' || state === 'exit_car' || state === 'walk_beside';
    const gait = walking ? Math.sin(time * 7) * 0.58 : 0;
    if (leftArm.current) leftArm.current.rotation.x = gait;
    if (rightArm.current) rightArm.current.rotation.x = -gait;
    if (state === 'open_door' && rightArm.current) rightArm.current.rotation.x = -0.85;
    if (leftLeg.current) leftLeg.current.rotation.x = -gait;
    if (rightLeg.current) rightLeg.current.rotation.x = gait;
    if (torso.current) {
      torso.current.rotation.z = state === 'enter_car' ? -0.36 : state === 'ignite_engine' ? 0.14 : 0;
    }

  });

  return (
    <group ref={root}>
      <group ref={torso}>
        <mesh position={[0, 1.43, 0]} castShadow>
          <capsuleGeometry args={[0.22, 0.54, 5, 9]} />
          <meshStandardMaterial color="#25282d" roughness={0.78} />
        </mesh>
        <mesh position={[0, 1.9, 0]} castShadow>
          <sphereGeometry args={[0.16, 16, 12]} />
          <meshStandardMaterial color="#b89f8f" roughness={0.86} />
        </mesh>
        <mesh position={[0, 1.97, 0.04]}>
          <sphereGeometry args={[0.163, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#17191d" roughness={0.86} />
        </mesh>
        <Limb ref={leftArm} position={[-0.24, 1.65, 0]} />
        <Limb ref={rightArm} position={[0.24, 1.65, 0]} />
        <Limb ref={leftLeg} position={[-0.12, 1.15, 0]} isLeg />
        <Limb ref={rightLeg} position={[0.12, 1.15, 0]} isLeg />
      </group>
    </group>
  );
}

const Limb = forwardRef<THREE.Group, { position: [number, number, number]; isLeg?: boolean }>(
  function Limb({ position, isLeg = false }, ref) {
    return (
      <group ref={ref} position={position}>
        <mesh position={[0, isLeg ? -0.27 : -0.24, 0]} castShadow>
          <capsuleGeometry args={[isLeg ? 0.1 : 0.075, isLeg ? 0.45 : 0.36, 4, 8]} />
          <meshStandardMaterial color={isLeg ? '#17191d' : '#25282d'} roughness={0.8} />
        </mesh>
        <mesh position={[0, isLeg ? -0.57 : -0.48, 0.04]} castShadow>
          <capsuleGeometry args={[isLeg ? 0.085 : 0.065, isLeg ? 0.38 : 0.28, 4, 8]} />
          <meshStandardMaterial color={isLeg ? '#111317' : '#202226'} roughness={0.82} />
        </mesh>
      </group>
    );
  },
);

function RiggedDriver({
  progress,
  sequence,
  state,
  path,
}: MotionProps & { state: DriverState; path: string }) {
  const { scene, animations } = usePortfolioGLTF(path);
  const model = useMemo(() => clone(scene), [scene]);
  const mixer = useRef<THREE.AnimationMixer | null>(null);
  const activeAction = useRef<THREE.AnimationAction | null>(null);

  useEffect(() => {
    const animationMixer = new THREE.AnimationMixer(model);
    mixer.current = animationMixer;
    return () => {
      animationMixer.stopAllAction();
      mixer.current = null;
      activeAction.current = null;
    };
  }, [model]);

  useEffect(() => {
    const animationMixer = mixer.current;
    if (!animationMixer) return;
    const normalizedState = state.toLowerCase().replace(/_/g, '');
    const clip = animations.find((item) =>
      item.name.toLowerCase().replace(/[_\s-]/g, '').includes(normalizedState),
    );
    if (!clip) {
      activeAction.current?.fadeOut(0.2);
      activeAction.current = null;
      return;
    }
    const nextAction = animationMixer.clipAction(clip);
    nextAction.reset().play();
    if (activeAction.current && activeAction.current !== nextAction) {
      activeAction.current.crossFadeTo(nextAction, 0.3, true);
    } else {
      nextAction.fadeIn(0.25);
    }
    activeAction.current = nextAction;
  }, [animations, state]);

  useFrame((_, delta) => mixer.current?.update(delta));

  const position = useMemo(() => routePoint(progress), [progress]);
  const side = useMemo(() => routeRight(progress), [progress]);
  const offset = progress > 0.88 ? 3 : sequence >= 2 ? 2.2 : 4;

  return (
    <group
      position={[position.x + side.x * offset, position.y, position.z + side.z * offset]}
      rotation={[0, routeYaw(progress) - Math.PI / 2, 0]}
      visible={!['driving', 'sit_cockpit', 'ignite_engine'].includes(state)}
    >
      <primitive object={model} scale={portfolioConfig.characterModelScale} />
    </group>
  );
}
