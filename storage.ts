import { AlgorithmId } from '../types/dsa';

const COMPLETED_KEY = 'dsa_visualizer_completed_v1';
const RECENT_KEY = 'dsa_visualizer_recent_v1';

export function loadCompletedAlgorithms(): AlgorithmId[] {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCompletedAlgorithms(ids: AlgorithmId[]): void {
  try {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage quota errors
  }
}

export function loadRecentAlgorithms(): AlgorithmId[] {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function recordRecentAlgorithm(id: AlgorithmId): AlgorithmId[] {
  const existing = loadRecentAlgorithms().filter((item) => item !== id);
  const next = [id, ...existing].slice(0, 6);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  return next;
}
