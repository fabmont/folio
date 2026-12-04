import { useEffect } from 'react';

function createTick(context: AudioContext) {
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * 0.026), context.sampleRate);
  const samples = buffer.getChannelData(0);

  for (let i = 0; i < samples.length; i += 1) {
    const time = i / context.sampleRate;
    const attack = 1 - Math.exp(-time / 0.00045);
    const decay = Math.exp(-time / 0.004);
    const tone = 0.7 * Math.sin(2 * Math.PI * 1650 * time)
      + 0.3 * Math.sin(2 * Math.PI * 3100 * time);
    samples[i] = 0.065 * attack * decay * tone;
  }

  return buffer;
}

function hoverTarget(target: EventTarget | null) {
  if (!(target instanceof Element)) return null;
  return target.closest('[data-hover-row]') ?? target.closest('a[href]');
}

export function HoverSound() {
  useEffect(() => {
    let context: AudioContext | undefined;
    let tick: AudioBuffer | undefined;
    let lastTick = -Infinity;

    function unlock(event: Event) {
      if (!event.isTrusted || !window.AudioContext || !window.matchMedia('(any-hover: hover)').matches) return;
      try {
        context ??= new AudioContext();
        tick ??= createTick(context);
        if (context.state !== 'running') void context.resume().catch(() => {});
      } catch {
        // Browsers without an available audio output still show the visual feedback.
      }
    }

    function play(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || document.hidden || context?.state !== 'running' || !tick) return;

      const target = hoverTarget(event.target);
      if (!target || target === hoverTarget(event.relatedTarget)) return;
      if (target.hasAttribute('data-hover-row')) {
        const { left, right } = target.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right) return;
      }

      const now = context.currentTime;
      if (now - lastTick < 0.05) return;
      lastTick = now;

      const source = context.createBufferSource();
      source.buffer = tick;
      source.connect(context.destination);
      source.addEventListener('ended', () => source.disconnect(), { once: true });
      source.start(now);
    }

    document.addEventListener('pointerdown', unlock, { capture: true, passive: true });
    document.addEventListener('keydown', unlock, true);
    document.addEventListener('pointerover', play, { passive: true });

    return () => {
      document.removeEventListener('pointerdown', unlock, true);
      document.removeEventListener('keydown', unlock, true);
      document.removeEventListener('pointerover', play);
      if (context && context.state !== 'closed') void context.close().catch(() => {});
    };
  }, []);

  return null;
}
