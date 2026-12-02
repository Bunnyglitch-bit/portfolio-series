import { useMemo } from 'react';
import { AudioLines, Pause, Play, SkipForward } from 'lucide-react';
import { useProgress } from '@react-three/drei';
import { useCinematicAudio } from '../hooks/useCinematicAudio';

type Props = {
  sequence: number;
  active: boolean;
  paused: boolean;
  audioOn: boolean;
  onPause: () => void;
  onSkip: () => void;
  onAudioToggle: () => void;
};

const scenes = [
  'The world goes quiet.',
  'Designed to move.',
  'Every legend has a first step.',
  'Fearless by design.',
  'Systems coming alive.',
  'When the lights come on...',
  'EVERY JOURNEY HAS A STARTING POINT.',
];

const titleCards = [
  { kicker: 'BEFORE THE IGNITION', lines: ['THE WORLD', 'GOES QUIET.'], note: 'A new voltage is building.' },
  { kicker: 'FIRST LIGHT', lines: ['DESIGNED', 'TO MOVE.'], note: 'Engineering meets the open road.' },
  { kicker: 'THE DRIVER', lines: ['EVERY LEGEND', 'HAS A FIRST STEP.'], note: 'A vision takes the wheel.' },
  { kicker: 'THE CHOICE', lines: ['FEARLESS', 'BY DESIGN.'], note: 'One decision changes everything.' },
  { kicker: 'POWER UP', lines: ['SYSTEMS', 'COMING ALIVE.'], note: 'Current. Control. Courage.' },
  { kicker: 'FULL THROTTLE', lines: ['WHEN THE LIGHTS', 'COME ON...'], note: 'The road is waiting.' },
  { kicker: 'SHIKHAR / ORIGINAL MOTION', lines: ['EVERY JOURNEY', 'HAS A STARTING POINT.'], note: 'Electrical engineering. Automotive ambition.' },
];

export default function JourneyIntro({
  sequence,
  active,
  paused,
  audioOn,
  onPause,
  onSkip,
  onAudioToggle,
}: Props) {
  const sequenceProgress = useMemo(() => (active ? Math.min((sequence / 6) * 100, 100) : 100), [active, sequence]);
  const { active: assetsLoading, progress: assetProgress } = useProgress();
  const progress = assetsLoading ? assetProgress : sequenceProgress;
  const audioAvailable = typeof window !== 'undefined' && 'AudioContext' in window;
  useCinematicAudio(audioOn && audioAvailable && !paused, sequence);

  if (!active) return null;

  const titleCard = titleCards[Math.min(sequence, titleCards.length - 1)];

  return (
    <>
      <div
        key={sequence}
        className={`trailer-title-card${sequence === 6 ? ' trailer-title-finale' : ''}`}
        aria-hidden="true"
      >
        <span className="trailer-title-kicker">{titleCard.kicker}</span>
        <p className="trailer-title-lines">
          {titleCard.lines.map((line) => <span key={line}>{line}</span>)}
        </p>
        <span className="trailer-title-note">{titleCard.note}</span>
      </div>
      <aside className="intro-console" aria-label="Cinematic opening controls">
        <div className="intro-console-top">
          <span className="eyebrow"><i /> CINEMATIC LOAD / OPENING SEQUENCE</span>
          <span className="intro-scene-count">SCENE {String(Math.min(sequence + 1, 6)).padStart(2, '0')} / 06</span>
        </div>
        <p className="intro-scene-copy" aria-live="polite">
          {scenes[Math.min(sequence, scenes.length - 1)]}
        </p>
        <div
          className="intro-progress"
          role="progressbar"
          aria-label={assetsLoading ? '3D asset loading progress' : 'Cinematic sequence progress'}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="intro-controls">
          <button type="button" className="control-button control-primary" onClick={onPause}>
            {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
            {paused ? 'RESUME' : 'PAUSE'}
          </button>
          <button
            type="button"
            className="control-button"
            onClick={onAudioToggle}
            aria-pressed={audioOn}
            disabled={!audioAvailable}
            title={audioAvailable ? 'Toggle atmospheric wind ambience' : 'Audio is not supported by this browser'}
          >
            <AudioLines size={14} />
            {audioOn ? 'AUDIO ON' : 'AUDIO OFF'}
          </button>
          <button type="button" className="control-button" onClick={onSkip}>
            <SkipForward size={14} />
            SKIP INTRO
          </button>
        </div>
        <p className="sr-only">
          {paused ? 'Opening sequence paused.' : `Opening sequence, scene ${Math.min(sequence + 1, 6)} of 6.`}
        </p>
      </aside>
    </>
  );
}
