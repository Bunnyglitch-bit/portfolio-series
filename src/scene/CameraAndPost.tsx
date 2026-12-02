import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import {
  Bloom,
  ChromaticAberration,
  DepthOfField,
  EffectComposer,
  Vignette,
} from '@react-three/postprocessing';
import { AdaptiveDpr, PerformanceMonitor as DreiPerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import { routePoint, routeRight, routeTangent } from './route';
import type { CameraMode } from './sceneTypes';

type Props = {
  progress: number;
  mode: CameraMode;
  sequence: number;
  lowPower: boolean;
};

const cameraOffsets: Record<CameraMode, { side: number; height: number; back: number }> = {
  garage: { side: -4.4, height: 2.5, back: 9.5 },
  chase: { side: 0, height: 2.3, back: 8.5 },
  side: { side: 8.5, height: 2.8, back: 0.4 },
  front: { side: 0, height: 2.1, back: -8.5 },
  firstPerson: { side: 0, height: 1.28, back: -0.55 },
  aerial: { side: 0, height: 15, back: 5.2 },
  sunset: { side: -1.5, height: 5.2, back: 13 },
};

export default function CameraAndPost({ progress, mode, sequence, lowPower }: Props) {
  const destination = useRef(new THREE.Vector3());
  const lookAt = useRef(new THREE.Vector3());
  const routePosition = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());
  const tangent = useRef(new THREE.Vector3());

  useFrame(({ camera, clock }, delta) => {
    const offset = cameraOffsets[mode];
    const garageOrbit = mode === 'garage' && progress < 0.025 && sequence < 6;
    routePoint(progress, routePosition.current);
    routeRight(progress, right.current);
    routeTangent(progress, tangent.current);
    destination.current
      .copy(routePosition.current)
      .addScaledVector(right.current, offset.side + (garageOrbit ? Math.sin(clock.elapsedTime * 0.24) * 1.1 : 0))
      .addScaledVector(tangent.current, -(offset.back + (garageOrbit ? Math.cos(clock.elapsedTime * 0.24) * 0.65 : 0)));
    destination.current.y += offset.height + (garageOrbit ? Math.sin(clock.elapsedTime * 0.3) * 0.18 : 0);

    const ignitionShake = sequence === 5 && progress < 0.02 ? 0.035 : 0;
    destination.current.x += Math.sin(clock.elapsedTime * 38) * ignitionShake;
    camera.position.lerp(destination.current, 1 - Math.exp(-delta * (mode === 'firstPerson' ? 3.8 : 1.7)));
    lookAt.current.copy(routePosition.current).addScaledVector(
      tangent.current,
      mode === 'firstPerson' ? 16 : mode === 'front' ? -2 : 5,
    );
    lookAt.current.y += mode === 'aerial' ? -1.5 : 0.8;
    camera.lookAt(lookAt.current);
  });

  const chromaticOffset = useMemo(() => new THREE.Vector2(0.00045, 0.00045), []);

  if (lowPower) return null;

  return (
    <>
      <AdaptiveResolution />
      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.78} luminanceSmoothing={0.2} intensity={0.32} mipmapBlur />
        <DepthOfField focusDistance={0.018} focalLength={0.024} bokehScale={0.5} height={480} />
        <ChromaticAberration offset={chromaticOffset} radialModulation={false} modulationOffset={0} />
        <Vignette eskil={false} offset={0.16} darkness={0.62} />
      </EffectComposer>
    </>
  );
}

function AdaptiveResolution() {
  const regress = useThree((state) => state.performance.regress);
  return (
    <>
      <DreiPerformanceMonitor onDecline={() => regress()} />
      <AdaptiveDpr />
    </>
  );
}
