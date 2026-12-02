import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DriveControls from './components/DriveControls';
import JourneyIntro from './components/JourneyIntro';
import PortfolioSections from './components/PortfolioSections';
import SiteHeader from './components/SiteHeader';
import { portfolioConfig } from './config/portfolioConfig';
import type { CameraMode, DriveMode } from './scene/sceneTypes';

gsap.registerPlugin(ScrollTrigger);

const openingSceneDurations = [1500, 1350, 1500, 1300, 1550, 1750, 3200];
const AutomotiveScene = lazy(() => import('./scene/AutomotiveScene'));

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [sequence, setSequence] = useState(0);
  const [openingActive, setOpeningActive] = useState(true);
  const [openingPaused, setOpeningPaused] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [progress, setProgress] = useState(0);
  const [checkpoint, setCheckpoint] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(getReducedMotionPreference);
  const [lowPower, setLowPower] = useState(getLowPowerPreference);
  const [webglAvailable, setWebglAvailable] = useState(canUseWebGL);
  const [cameraMode, setCameraMode] = useState<CameraMode>('garage');
  const [driveMode, setDriveMode] = useState<DriveMode>('track');
  const fallbackToCss = useCallback(() => setWebglAvailable(false), []);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setReducedMotion(motionPreference.matches);
    updateMotionPreference();
    motionPreference.addEventListener('change', updateMotionPreference);
    setLowPower(getLowPowerPreference());
    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    if (!openingActive || openingPaused || sequence >= 6) return;
    const timer = window.setTimeout(() => {
      setSequence((current) => Math.min(current + 1, 6));
    }, reducedMotion ? 450 : openingSceneDurations[sequence]);
    return () => window.clearTimeout(timer);
  }, [openingActive, openingPaused, reducedMotion, sequence]);

  useEffect(() => {
    if (!openingActive || openingPaused || sequence < 6) return;
    const timer = window.setTimeout(() => {
      setOpeningActive(false);
      setAudioOn(false);
    }, reducedMotion ? 450 : openingSceneDurations[sequence]);
    return () => window.clearTimeout(timer);
  }, [openingActive, openingPaused, reducedMotion, sequence]);

  useEffect(() => {
    if (reducedMotion || lowPower) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, syncTouch: false });
    lenisRef.current = lenis;
    const updateScroll = () => ScrollTrigger.update();
    lenis.on('scroll', updateScroll);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);

    const master = ScrollTrigger.create({
      trigger: 'main',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setProgress(self.progress),
    });
    const checkpointTriggers = portfolioConfig.checkpoints.map((item, index) =>
      ScrollTrigger.create({
        trigger: `#${item.id}`,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setCheckpoint(index),
        onEnterBack: () => setCheckpoint(index),
      }),
    );
    const endingTrigger = ScrollTrigger.create({
      trigger: '#ending',
      start: 'top center',
      onEnter: () => setCheckpoint(5),
      onEnterBack: () => setCheckpoint(5),
    });
    ScrollTrigger.refresh();

    return () => {
      master.kill();
      endingTrigger.kill();
      checkpointTriggers.forEach((trigger) => trigger.kill());
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [lowPower, reducedMotion]);

  useEffect(() => {
    if (!reducedMotion && !lowPower) return;
    const updateFromScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);
      let active = 0;
      portfolioConfig.checkpoints.forEach((item, index) => {
        const target = document.getElementById(item.id);
        if (target && target.getBoundingClientRect().top <= window.innerHeight * 0.5) active = index;
      });
      setCheckpoint(active);
    };
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    updateFromScroll();
    return () => window.removeEventListener('scroll', updateFromScroll);
  }, [lowPower, reducedMotion]);

  const navigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -68, duration: reducedMotion ? 0 : 1.1 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
    }
  }, [reducedMotion]);

  useEffect(() => {
    const camera = portfolioConfig.checkpoints[checkpoint]?.camera;
    if (isCameraMode(camera)) setCameraMode(camera);
  }, [checkpoint]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && (
        target.isContentEditable ||
        target.closest('input, textarea, select, button, a, [role="dialog"]')
      )) return;
      const direction = event.key === 'ArrowRight' || event.key === 'PageDown'
        ? 1
        : event.key === 'ArrowLeft' || event.key === 'PageUp'
          ? -1
          : 0;
      if (!direction) return;
      event.preventDefault();
      const next = Math.max(0, Math.min(portfolioConfig.checkpoints.length - 1, checkpoint + direction));
      navigate(portfolioConfig.checkpoints[next].id);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [checkpoint, navigate]);

  const skipIntro = () => {
    setSequence(6);
    setOpeningActive(false);
    setOpeningPaused(false);
    setAudioOn(false);
  };

  return (
    <div
      className={`app-shell${reducedMotion ? ' motion-reduced' : ''}${lowPower ? ' low-power' : ''}`}
      data-drive-mode={driveMode}
    >
      {reducedMotion || lowPower || !webglAvailable ? (
        <SceneFallback />
      ) : (
        <Suspense fallback={<SceneFallback />}>
          <AutomotiveScene
            progress={progress}
            checkpoint={checkpoint}
            sequence={openingActive ? sequence : 6}
            cameraMode={cameraMode}
            driveMode={driveMode}
            paused={openingPaused}
            reducedMotion={reducedMotion}
            lowPower={lowPower}
            webglAvailable={webglAvailable}
            onWebGLFallback={fallbackToCss}
          />
        </Suspense>
      )}
      <div className="scene-vignette" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />
      <SiteHeader activeCheckpoint={checkpoint} onNavigate={navigate} />
      <DriveControls
        cameraMode={cameraMode}
        driveMode={driveMode}
        webglAvailable={webglAvailable}
        lowPower={lowPower}
        reducedMotion={reducedMotion}
        onCameraChange={setCameraMode}
        onDriveModeChange={setDriveMode}
      />
      <JourneyIntro
        sequence={sequence}
        active={openingActive}
        paused={openingPaused}
        audioOn={audioOn}
        onPause={() => setOpeningPaused((paused) => !paused)}
        onSkip={skipIntro}
        onAudioToggle={() => setAudioOn((enabled) => !enabled)}
      />
      <PortfolioSections onNavigate={navigate} />
      <div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
    </div>
  );
}

function SceneFallback() {
  return (
    <div className="scene-fallback" aria-hidden="true">
      <div className="fallback-road" />
      <div className="fallback-car"><span /><i /><b /></div>
      <div className="fallback-light" />
    </div>
  );
}

function isCameraMode(value: string | undefined): value is CameraMode {
  return value === 'garage' ||
    value === 'chase' ||
    value === 'side' ||
    value === 'front' ||
    value === 'firstPerson' ||
    value === 'aerial' ||
    value === 'sunset';
}

function canUseWebGL() {
  if (typeof document === 'undefined') return false;
  const canvas = document.createElement('canvas');
  try {
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch (error) {
    console.error('Unable to initialize a WebGL capability check; using the CSS scene fallback.', error);
    return false;
  }
}

function getReducedMotionPreference() {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getLowPowerPreference() {
  if (typeof navigator === 'undefined') return false;
  const saveData = 'connection' in navigator && Boolean(
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData,
  );
  return saveData || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency < 4);
}
