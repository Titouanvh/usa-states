import statesData from '@/data/states.json';
import type { StateData } from '@/types/state';

let cachedStates: StateData[] | null = null;

export function getAllStates(): StateData[] {
  if (!cachedStates) {
    cachedStates = statesData as StateData[];
  }
  return cachedStates;
}

export function getStateBySlug(slug: string): StateData | undefined {
  return getAllStates().find((s) => s.slug === slug);
}

export function getStateById(id: string): StateData | undefined {
  return getAllStates().find((s) => s.id === id);
}

export function getTopStates(count: number = 10): StateData[] {
  return [...getAllStates()]
    .sort((a, b) => b.engineerProfileScore.overallScore - a.engineerProfileScore.overallScore)
    .slice(0, count);
}
