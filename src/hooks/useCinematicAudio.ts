import { useEffect, useRef } from 'react';

type AudioRig = {
  context: AudioContext;
  master: GainNode;
};

export function useCinematicAudio(enabled: boolean, sequence: number) {
  const rig = useRef<AudioRig | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const context = new window.AudioContext();
    const master = context.createGain();
    master.gain.value = 0.22;
    master.connect(context.destination);

    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const samples = buffer.getChannelData(0);
    let previous = 0;
    for (let index = 0; index < samples.length; index += 1) {
      const whiteNoise = Math.random() * 2 - 1;
      previous = (previous + 0.018 * whiteNoise) / 1.018;
      samples[index] = previous * 3.5;
    }

    const wind = context.createBufferSource();
    const windFilter = context.createBiquadFilter();
    const windGain = context.createGain();
    wind.buffer = buffer;
    wind.loop = true;
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 420;
    windGain.gain.value = 0.12;
    wind.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(master);
    wind.start();

    const engine = context.createOscillator();
    const engineFilter = context.createBiquadFilter();
    const engineGain = context.createGain();
    engine.type = 'sawtooth';
    engine.frequency.value = 43;
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 115;
    engineGain.gain.value = 0.012;
    engine.connect(engineFilter);
    engineFilter.connect(engineGain);
    engineGain.connect(master);
    engine.start();

    rig.current = { context, master };
    void context.resume();
    return () => {
      rig.current = null;
      wind.stop();
      engine.stop();
      void context.close();
    };
  }, [enabled]);

  useEffect(() => {
    const audio = rig.current;
    if (!enabled || !audio || (sequence !== 5 && sequence !== 6)) return;
    const { context, master } = audio;
    const now = context.currentTime;
    const oscillator = context.createOscillator();
    const filter = context.createBiquadFilter();
    const envelope = context.createGain();
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(sequence === 5 ? 46 : 62, now);
    oscillator.frequency.exponentialRampToValueAtTime(sequence === 5 ? 112 : 138, now + 0.52);
    oscillator.frequency.exponentialRampToValueAtTime(sequence === 5 ? 72 : 98, now + 1.05);
    filter.type = 'lowpass';
    filter.frequency.value = 220;
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(0.055, now + 0.08);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    oscillator.connect(filter);
    filter.connect(envelope);
    envelope.connect(master);
    oscillator.start(now);
    oscillator.stop(now + 1.15);
  }, [enabled, sequence]);
}
