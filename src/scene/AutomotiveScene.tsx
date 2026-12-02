import { useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import SceneWorld from './SceneWorld';
import type { SceneProps } from './sceneTypes';

type Props = SceneProps & {
  reducedMotion: boolean;
  webglAvailable: boolean;
};

export default function AutomotiveScene({
  progress,
  checkpoint,
  sequence,
  cameraMode,
  driveMode,
  lowPower,
  paused,
  reducedMotion,
  webglAvailable,
  onWebGLFallback,
}: Props) {
  const [mobile, setMobile] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 760px)');
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvasReady) return;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onWebGLFallback();
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    return () => canvas.removeEventListener('webglcontextlost', handleContextLost);
  }, [canvasReady, onWebGLFallback]);

  if (reducedMotion || lowPower || !webglAvailable) {
    return (
      <div className="scene-fallback" aria-hidden="true">
        <div className="fallback-road" />
        <div className="fallback-car"><span /><i /><b /></div>
        <div className="fallback-light" />
      </div>
    );
  }

  return (
    <Canvas
      className="automotive-canvas"
      dpr={[1, mobile || lowPower ? 1.25 : 1.75]}
      frameloop={paused ? 'never' : 'always'}
      camera={{ position: [0, 2.5, -198], fov: 42, near: 0.1, far: 500 }}
      gl={{
        antialias: !lowPower,
        alpha: false,
        powerPreference: lowPower ? 'low-power' : 'high-performance',
        preserveDrawingBuffer: false,
      }}
      performance={{ min: 0.65, max: 1, debounce: 250 }}
      aria-label="Animated 3D automotive journey scene"
      onCreated={({ gl }) => {
        canvasRef.current = gl.domElement;
        setCanvasReady(true);
      }}
      fallback={
        <div className="scene-fallback" aria-hidden="true">
          <div className="fallback-road" />
          <div className="fallback-car"><span /><i /><b /></div>
          <div className="fallback-light" />
        </div>
      }
    >
      <SceneWorld
        progress={progress}
        checkpoint={checkpoint}
        sequence={sequence}
        cameraMode={cameraMode}
        driveMode={driveMode}
        lowPower={lowPower}
      />
    </Canvas>
  );
}
