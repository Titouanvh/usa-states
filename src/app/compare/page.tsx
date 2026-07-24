'use client';

import { useState, useMemo } from 'react';
import type { StateData } from '@/types/state';
import { getAllStates } from '@/lib/hooks/useStates';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';
import { StateFlag } from '@/components/ui/state-flag';

export default function ComparePage() {
  const states = getAllStates();
  const [selectedIds, setSelectedIds] = useState<string[]>(['TX', 'FL', 'TN']);

  const selectedStates = useMemo(
    () => states.filter(s => selectedIds.includes(s.id)),
    [selectedIds, states],
  );

  const toggleState = (id: string) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length <= 2) return;
      setSelectedIds(prev => prev.filter(s => s !== id));
    } else {
      if (selectedIds.length >= 5) return;
      setSelectedIds(prev => [...prev, id]);
    }
  };

  const bestValue = (accessor: (s: StateData) => number, higherBetter: boolean = true) => {
    if (selectedStates.length === 0) return null;
    return selectedStates.reduce((best, s) => {
      const val = accessor(s);
      const bestVal = accessor(best);
      return higherBetter ? (val > bestVal ? s : best) : (val < bestVal ? s : best);
    }, selectedStates[0]);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="border-b border-[#1a1a1a] pb-3">
        <h1 className="text-lg font-bold text-[#ddd] font-mono">COMPARATEUR</h1>
        <p className="text-xs text-[#ccc] font-mono mt-1">Sélectionnez 2 à 5 États à comparer côte à côte</p>
      </div>

      <div className="flex flex-wrap gap-1.5 border border-[#1a1a1a] bg-[#0a0a0a] p-3">
        {states.map(s => (
          <button
            key={s.id}
            onClick={() => toggleState(s.id)}
            disabled={!selectedIds.includes(s.id) && selectedIds.length >= 5}
            className={cn(
              'px-2 py-1 text-xs font-mono border transition-all',
              selectedIds.includes(s.id)
                ? 'border-[#2979ff] bg-[#2979ff]/10 text-[#2979ff]'
                : 'border-[#1a1a1a] bg-[#0d0d0d] text-[#ccc] hover:text-[#ccc] disabled:opacity-20',
            )}
          >
            {s.id}
          </button>
        ))}
      </div>

      {selectedStates.length > 0 && (
        <div className="border border-[#1a1a1a] overflow-x-auto">
          <table className="w-full text-xs font-mono">
            <thead>
              <tr className="border-b border-[#1a1a1a] bg-[#0a0a0a]">
                <th className="text-left py-2 px-3 text-xs text-[#ccc] uppercase sticky left-0 bg-[#0a0a0a] min-w-[160px]">Métrique</th>
                {selectedStates.map(s => (
                  <th key={s.id} className="text-center py-2 px-3 min-w-[140px]">
                    <div className="flex items-center justify-center gap-1.5">
                      <StateFlag stateId={s.id} size="sm" />
                      <span className="text-xs font-bold text-[#ddd]">{s.id}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <CmpRow label="Score ingénieur" sel={selectedStates} acc={s => s.engineerProfileScore.overallScore} fmt={v => `${v}/100`} bf={bestValue} />
              <CmpRow label="Rang fiscalité" sel={selectedStates} acc={s => s.fiscality.overallTaxBurdenRank} fmt={v => `#${v}`} bf={bestValue} hb={false} />
              <CmpRow label="Impôt revenu" sel={selectedStates} acc={s => s.fiscality.incomeTax.topRate} fmt={v => v === 0 ? '0,0%' : `${v}%`} bf={bestValue} hb={false} />
              <CmpRow label="Taxe vente cumulée" sel={selectedStates} acc={s => s.fiscality.salesTax.avgCombinedRate} fmt={v => `${v}%`} bf={bestValue} hb={false} />
              <CmpRow label="Taxe foncière" sel={selectedStates} acc={s => s.fiscality.propertyTax.effectiveRate} fmt={v => `${v}%`} bf={bestValue} hb={false} />
              <CmpRow label="Impôt sociétés" sel={selectedStates} acc={s => s.fiscality.corporateTaxRate} fmt={v => `${v}%`} bf={bestValue} hb={false} />
              <CmpRow label="Taux eff. total" sel={selectedStates} acc={s => s.economy.taxOnEntryEngineer?.effectiveTaxRate ?? 0} fmt={v => `${v}%`} bf={bestValue} hb={false} />
              <CmpRow label="Salaire moyen ingé." sel={selectedStates} acc={s => s.economy.avgGeneralEngineerSalary ?? s.economy.engineeringHubs[0]?.avgMechanicalEngineerSalary ?? 0} fmt={v => formatCurrency(v)} bf={bestValue} />
              <CmpRow label="Salaire entrée" sel={selectedStates} acc={s => s.economy.avgEntryLevelGeneralSalary ?? 0} fmt={v => formatCurrency(v)} bf={bestValue} />
              <CmpRow label="Net après impôt" sel={selectedStates} acc={s => s.economy.taxOnEntryEngineer?.netIncome ?? 0} fmt={v => formatCurrency(v)} bf={bestValue} />
              <CmpRow label="Indice coût vie" sel={selectedStates} acc={s => s.costOfLiving.overallIndex} fmt={v => v.toFixed(1)} bf={bestValue} hb={false} />
              <CmpRow label="Prix médian maison" sel={selectedStates} acc={s => s.costOfLiving.medianHomePrice} fmt={v => formatCurrency(v)} bf={bestValue} hb={false} />
              <CmpRow label="Essence ($/L)" sel={selectedStates} acc={s => s.costOfLiving.fuel?.regularGasPerLiter ?? 0} fmt={v => `${v.toFixed(2)}$`} bf={bestValue} hb={false} />
              <CmpRow label="Électricité (¢/kWh)" sel={selectedStates} acc={s => s.costOfLiving.electricityCentsPerKwh ?? 0} fmt={v => `${v}¢`} bf={bestValue} hb={false} />
              <CmpRow label="Note armes" sel={selectedStates} acc={s => ({ 'A+': 5, 'A': 4, 'B': 3, 'C': 2, 'D': 1, 'F': 0 })[s.cultureAndPolitics.gunLawsGrade]} fmt={(v, s) => s?.cultureAndPolitics.gunLawsGrade ?? ''} bf={bestValue} />
              <CmpRow label="Crimes violents" sel={selectedStates} acc={s => s.safety.violentCrimeRatePer100k} fmt={v => formatNumber(v)} bf={bestValue} hb={false} />
              <CmpRow label="Religiosité" sel={selectedStates} acc={s => s.cultureAndPolitics.religiosity.highlyReligiousPercentage} fmt={v => `${v}%`} bf={bestValue} />
              <CmpRow label="Sévérité justice" sel={selectedStates} acc={s => s.justice?.severityIndex ?? 50} fmt={v => `${v}/100`} bf={bestValue} />
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function CmpRow({ label, sel, acc, fmt, bf, hb = true }: {
  label: string; sel: StateData[]; acc: (s: StateData) => number; fmt: (v: number, s?: StateData) => string;
  bf: (a: (s: StateData) => number, h?: boolean) => StateData | null; hb?: boolean;
}) {
  const best = bf(acc, hb);
  return (
    <tr className="border-b border-[#111] hover:bg-[#0d0d0d]">
      <td className="py-2 px-3 text-xs text-[#ccc] sticky left-0 bg-[#050505] hover:bg-[#0d0d0d] min-w-[160px]">{label}</td>
      {sel.map(s => {
        const val = acc(s);
        const isBest = best?.id === s.id;
        return (
          <td key={s.id} className={cn('py-2 px-3 text-center font-mono', isBest ? 'text-[#00e676] font-bold' : 'text-[#ccc]')}>
            <span className={isBest ? 'text-[#00e676] mr-0.5' : 'hidden'}>*</span>
            {fmt(val, s)}
          </td>
        );
      })}
    </tr>
  );
}
