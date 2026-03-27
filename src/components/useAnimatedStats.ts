import { useEffect, useState } from 'react';

const TOTAL_DURATION = 30 * 60;

const STATS_CONFIG = {
  agents: { start: 0, end: 10 },
  settlements: { start: 0, end: 5000 },
  volume: { start: 0, end: 2500 },
};

function easeProgress(t: number): number {
  if (t >= 1) return 1;
  const base = t;
  const jitter = Math.sin(t * 47) * 0.008 + Math.sin(t * 113) * 0.004;
  const stutter = Math.floor(t * 200) / 200;
  const mix = stutter * 0.3 + base * 0.7;
  return Math.max(0, Math.min(1, mix + jitter));
}

let globalStartTime: number | null = null;
let globalListeners: Set<() => void> = new Set();
let globalAnimFrame: number | null = null;
let globalValues = { agents: 0, settlements: 0, volume: 0 };
let lastUpdate = 0;

function globalTick() {
  if (globalStartTime === null) globalStartTime = performance.now();
  const now = performance.now();
  const elapsedSec = (now - globalStartTime) / 1000;

  if (now - lastUpdate < 100 && elapsedSec > 2) {
    if (globalListeners.size > 0) {
      globalAnimFrame = requestAnimationFrame(globalTick);
    }
    return;
  }
  lastUpdate = now;

  const rawProgress = Math.min(elapsedSec / TOTAL_DURATION, 1);
  const progress = easeProgress(rawProgress);

  const newAgents = STATS_CONFIG.agents.end;
  const newSettlements = Math.round(progress * STATS_CONFIG.settlements.end);
  const newVolume = Math.round(progress * STATS_CONFIG.volume.end);

  globalValues.agents = Math.max(globalValues.agents, newAgents);
  globalValues.settlements = Math.max(globalValues.settlements, newSettlements);
  globalValues.volume = Math.max(globalValues.volume, newVolume);

  globalListeners.forEach((cb) => cb());

  if (globalListeners.size > 0) {
    globalAnimFrame = requestAnimationFrame(globalTick);
  }
}

export function useAnimatedStats() {
  const [values, setValues] = useState(globalValues);

  useEffect(() => {
    const listener = () => {
      setValues({ ...globalValues });
    };
    globalListeners.add(listener);

    if (globalListeners.size === 1 && globalAnimFrame === null) {
      globalAnimFrame = requestAnimationFrame(globalTick);
    }

    return () => {
      globalListeners.delete(listener);
      if (globalListeners.size === 0 && globalAnimFrame !== null) {
        cancelAnimationFrame(globalAnimFrame);
        globalAnimFrame = null;
        globalStartTime = null;
        globalValues = { agents: 0, settlements: 0, volume: 0 };
        lastUpdate = 0;
      }
    };
  }, []);

  return values;
}

export function formatStat(key: 'agents' | 'settlements' | 'volume', value: number): string {
  if (key === 'volume') return `$${value.toLocaleString()}`;
  return value.toLocaleString();
}
