'use client';

import type { StateData } from '@/types/state';

interface AttractivenessSectionProps {
  state: StateData;
}

export function AttractivenessSection({ state }: AttractivenessSectionProps) {
  const at = state.attractiveness;
  if (!at) return null;

  return (
    <div className="flex flex-col gap-4">
      <div className="border border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="border-b border-[#1a1a1a] bg-[#0d0d0d] px-4 py-2">
          <span className="text-xs font-bold text-[#e040fb] font-mono tracking-wider">PHOTOS PAR VILLE</span>
          <span className="text-xs text-[#ccc] ml-3 font-mono">{at.cities.length} villes</span>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {at.cities.map((city, i) => (
              <div key={i} className="border border-[#1a1a1a] bg-[#0d0d0d] overflow-hidden">
                <div className="relative aspect-[4/3] bg-[#0a0a0a] overflow-hidden">
                  <img
                    src={city.imageUrl}
                    alt={city.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="px-3 py-2 border-t border-[#1a1a1a]">
                  <span className="text-xs font-bold text-[#ddd] font-mono">{city.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="border-b border-[#1a1a1a] bg-[#0d0d0d] px-4 py-2">
          <span className="text-xs font-bold text-[#e040fb] font-mono tracking-wider">ATTRACTIVITÉ JEUNE</span>
        </div>
        <div className="p-4">
          <p className="text-xs text-[#ccc] font-mono leading-relaxed">{at.summary}</p>
        </div>
      </div>
    </div>
  );
}
