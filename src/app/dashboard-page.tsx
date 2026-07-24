'use client';

import { DashboardView } from '@/components/dashboard/DashboardView';
import { MatchingCalculator } from '@/components/matching/MatchingCalculator';
import { getAllStates } from '@/lib/hooks/useStates';

export function DashboardPage() {
  const states = getAllStates();

  return (
    <div className="flex flex-col gap-6">
      <div className="border-b border-[#1a1a1a] pb-4">
        <h1 className="text-2xl font-bold text-[#ddd] tracking-tight">
          Cartographie des USA
        </h1>
        <p className="text-xs text-[#ccc] mt-1 max-w-2xl font-mono">
          Analyse comparative des 50 États · fiscalité, marchés de l&apos;ingénierie, coût de la vie, libertés
        </p>
      </div>

      <div className="flex gap-4 border-b border-[#1a1a1a] pb-0">
        <a href="#explore" onClick={e => { e.preventDefault(); document.getElementById('explore')?.click(); }}
           className="text-xs font-medium text-[#ccc] border-b-2 border-transparent hover:text-[#ddd] hover:border-[#2979ff] pb-2 transition-all">
          EXPLORER
        </a>
        <a href="#match" onClick={e => { e.preventDefault(); document.getElementById('match')?.click(); }}
           className="text-xs font-medium text-[#ccc] border-b-2 border-transparent hover:text-[#ddd] hover:border-[#00e676] pb-2 transition-all">
          CORRESPONDANCE
        </a>
      </div>

      <div id="explore">
        <DashboardView states={states} />
      </div>

      <div id="match">
        <MatchingCalculator states={states} />
      </div>
    </div>
  );
}
