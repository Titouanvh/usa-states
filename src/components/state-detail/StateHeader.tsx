'use client';

import type { StateData } from '@/types/state';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { StateFlag } from '@/components/ui/state-flag';
import { cn } from '@/lib/utils';

interface StateHeaderProps {
  state: StateData;
}

const POLITICAL_COLORS: Record<string, string> = {
  'Strongly Republican': 'text-[#ff1744]',
  'Leaning Republican': 'text-[#ff8a80]',
  'Swing': 'text-[#ffab00]',
  'Leaning Democratic': 'text-[#82b1ff]',
  'Strongly Democratic': 'text-[#2979ff]',
};

const POLITICAL_SHORT: Record<string, string> = {
  'Strongly Republican': 'RÉP. FORT',
  'Leaning Republican': 'RÉP. MOD.',
  'Swing': 'SWING',
  'Leaning Democratic': 'DÉM. MOD.',
  'Strongly Democratic': 'DÉM. FORT',
};

export function StateHeader({ state }: StateHeaderProps) {
  const avgSal = state.economy.avgGeneralEngineerSalary ?? state.economy.engineeringHubs[0]?.avgMechanicalEngineerSalary ?? 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between flex-wrap gap-4 border-b border-[#1a1a1a] pb-4">
        <div className="flex items-center gap-3">
          <StateFlag stateId={state.id} size="lg" />
          <div>
            <h1 className="text-xl font-bold text-[#ddd] font-mono tracking-tight">{state.name}</h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-[#ccc] font-mono">{state.id} · {state.capital}</span>
              <span className={cn('text-xs font-bold font-mono', POLITICAL_COLORS[state.cultureAndPolitics.politicalLean])}>
                {POLITICAL_SHORT[state.cultureAndPolitics.politicalLean] ?? state.cultureAndPolitics.politicalLean}
              </span>
            </div>
          </div>
        </div>
        <div className={cn(
          'text-center px-3 py-2 border font-mono',
          state.engineerProfileScore.overallScore >= 70 ? 'border-[#00e676]/30 text-[#00e676]' :
          state.engineerProfileScore.overallScore >= 40 ? 'border-[#ffab00]/30 text-[#ffab00]' :
          'border-[#ff1744]/30 text-[#ff1744]',
        )}>
          <div className="text-xs text-[#ccc] uppercase tracking-wider">Score</div>
          <div className="text-xl font-bold">{state.engineerProfileScore.overallScore}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <DataBox label="Population" value={formatNumber(state.demographics.population)} />
        <DataBox label="Prix médian maison" value={formatCurrency(state.costOfLiving.medianHomePrice)} />
        <DataBox label="Salaire moyen ingé." value={formatCurrency(avgSal)} />
        <DataBox label="Rang fiscal" value={`#${state.fiscality.overallTaxBurdenRank}`} sub="1 = plus faible" />
      </div>
    </div>
  );
}

function DataBox({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="border border-[#1a1a1a] bg-[#0a0a0a] px-3 py-2">
      <div className="text-xs text-[#ccc] uppercase tracking-wider font-mono">{label}</div>
      <div className="text-sm font-bold text-[#ddd] font-mono mt-0.5">{value}</div>
      {sub && <div className="text-xs text-[#888] font-mono">{sub}</div>}
    </div>
  );
}
