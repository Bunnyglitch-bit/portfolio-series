import CameraAndPost from './CameraAndPost';
import DriverCharacter from './DriverCharacter';
import MustangVehicle from './MustangVehicle';
import WorldEnvironment from './WorldEnvironment';
import { portfolioConfig } from '../config/portfolioConfig';
import type { SceneProps } from './sceneTypes';

type Props = Pick<SceneProps, 'progress' | 'checkpoint' | 'sequence' | 'cameraMode' | 'driveMode' | 'lowPower'>;

export default function SceneWorld({
  progress,
  checkpoint,
  sequence,
  cameraMode,
  driveMode,
  lowPower,
}: Props) {
  return (
    <>
      <WorldEnvironment progress={progress} driveMode={driveMode} />
      <CameraAndPost progress={progress} mode={cameraMode} sequence={sequence} lowPower={lowPower} />
      <MustangVehicle progress={progress} sequence={sequence} driveMode={driveMode} />
      <DriverCharacter
        progress={progress}
        sequence={sequence}
        modelPath={portfolioConfig.characterModelPath}
      />
      <pointLight
        position={[0, 3.2, -188]}
        color={checkpoint === 0 ? '#e10600' : driveMode === 'track' ? '#e10600' : '#59c9a5'}
        intensity={sequence > 0 ? 1.8 : 0.6}
        distance={18}
        decay={2}
      />
    </>
  );
}
