export type CameraMode =
  | 'garage'
  | 'chase'
  | 'side'
  | 'front'
  | 'firstPerson'
  | 'aerial'
  | 'sunset';

export type DriveMode = 'track' | 'eco';

export type DriverState =
  | 'idle'
  | 'walk_approach'
  | 'open_door'
  | 'enter_car'
  | 'sit_cockpit'
  | 'ignite_engine'
  | 'driving'
  | 'exit_car'
  | 'walk_beside'
  | 'final_pose';

export type SceneProps = {
  progress: number;
  checkpoint: number;
  sequence: number;
  cameraMode: CameraMode;
  driveMode: DriveMode;
  lowPower: boolean;
  paused: boolean;
  onWebGLFallback: () => void;
};
