import { Gauge, Leaf } from 'lucide-react';
import type { CameraMode, DriveMode } from '../scene/sceneTypes';

type Props = {
  cameraMode: CameraMode;
  driveMode: DriveMode;
  webglAvailable: boolean;
  lowPower: boolean;
  reducedMotion: boolean;
  onCameraChange: (mode: CameraMode) => void;
  onDriveModeChange: (mode: DriveMode) => void;
};

const cameraModes: { value: CameraMode; label: string }[] = [
  { value: 'garage', label: 'GARAGE' },
  { value: 'chase', label: 'CHASE' },
  { value: 'side', label: 'SIDE' },
  { value: 'front', label: 'FRONT' },
  { value: 'firstPerson', label: 'COCKPIT' },
  { value: 'aerial', label: 'AERIAL' },
  { value: 'sunset', label: 'SUNSET' },
];

export default function DriveControls({
  cameraMode,
  driveMode,
  webglAvailable,
  lowPower,
  reducedMotion,
  onCameraChange,
  onDriveModeChange,
}: Props) {
  const handleCameraChange = (value: string) => {
    const selected = cameraModes.find((mode) => mode.value === value);
    if (selected) onCameraChange(selected.value);
  };

  return (
    <aside className="drive-controls" aria-label="Driving scene controls">
      <div className="drive-mode-toggle" role="group" aria-label="Drive theme">
        <button
          type="button"
          className={driveMode === 'track' ? 'is-selected' : ''}
          aria-pressed={driveMode === 'track'}
          onClick={() => onDriveModeChange('track')}
        >
          <Gauge size={13} /> TRACK
        </button>
        <button
          type="button"
          className={driveMode === 'eco' ? 'is-selected' : ''}
          aria-pressed={driveMode === 'eco'}
          onClick={() => onDriveModeChange('eco')}
        >
          <Leaf size={13} /> ECO
        </button>
      </div>
      <label className="camera-mode-select">
        <span>CAMERA</span>
        <select value={cameraMode} onChange={(event) => handleCameraChange(event.currentTarget.value)}>
          {cameraModes.map((mode) => (
            <option key={mode.value} value={mode.value}>{mode.label}</option>
          ))}
        </select>
      </label>
      <span className="scene-mode-status" aria-live="polite">
        {!webglAvailable ? 'WEBGL FALLBACK' : reducedMotion ? 'REDUCED-MOTION MODE' : lowPower ? 'LOW-POWER MODE' : 'REALTIME 3D'}
      </span>
    </aside>
  );
}
