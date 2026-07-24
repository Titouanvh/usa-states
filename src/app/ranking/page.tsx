'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { StateData } from '@/types/state';
import { getAllStates } from '@/lib/hooks/useStates';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';
import { StateFlag } from '@/components/ui/state-flag';

type SortDir = 'asc' | 'desc';

interface Criterion {
  id: string;
  label: string;
  group: string;
  accessor: (s: StateData) => number | string | null | undefined;
  format: (v: number | string | null | undefined) => string;
  higherBetter: boolean;
}

const CRITERIA: Criterion[] = [
  { id: 'population', label: 'Population', group: 'Démographie', accessor: s => s.demographics.population, format: v => formatNumber(Number(v)), higherBetter: false },
  { id: 'popGrowth', label: 'Croissance pop. (%)', group: 'Démographie', accessor: s => s.demographics.populationGrowthRate, format: v => `${Number(v).toFixed(1)}%`, higherBetter: true },
  { id: 'density', label: 'Densité (hab/mi²)', group: 'Démographie', accessor: s => s.demographics.densityPerSqMile, format: v => formatNumber(Number(v)), higherBetter: false },
  { id: 'medianAge', label: 'Âge médian', group: 'Démographie', accessor: s => s.demographics.medianAge, format: v => Number(v).toFixed(1), higherBetter: false },
  { id: 'incomeTax', label: 'Impôt revenu (tx max)', group: 'Fiscalité', accessor: s => s.fiscality.incomeTax.topRate, format: v => v === 0 ? '0%' : `${v}%`, higherBetter: false },
  { id: 'salesTax', label: 'Taxe vente cumulée (%)', group: 'Fiscalité', accessor: s => s.fiscality.salesTax.avgCombinedRate, format: v => `${Number(v).toFixed(1)}%`, higherBetter: false },
  { id: 'propertyTax', label: 'Taxe foncière (%)', group: 'Fiscalité', accessor: s => s.fiscality.propertyTax.effectiveRate, format: v => `${Number(v).toFixed(2)}%`, higherBetter: false },
  { id: 'corpTax', label: 'Impôt sociétés (%)', group: 'Fiscalité', accessor: s => s.fiscality.corporateTaxRate, format: v => `${v}%`, higherBetter: false },
  { id: 'taxRank', label: 'Rang fardeau fiscal', group: 'Fiscalité', accessor: s => s.fiscality.overallTaxBurdenRank, format: v => `#${v}`, higherBetter: false },
  { id: 'effTaxRate', label: 'Taux eff. total entrée (%)', group: 'Fiscalité', accessor: s => s.economy.taxOnEntryEngineer?.effectiveTaxRate, format: v => v != null ? `${v}%` : 'N/A', higherBetter: false },
  { id: 'colIndex', label: 'Indice coût de vie', group: 'Coût de la vie', accessor: s => s.costOfLiving.overallIndex, format: v => Number(v).toFixed(1), higherBetter: false },
  { id: 'housingIndex', label: 'Indice logement', group: 'Coût de la vie', accessor: s => s.costOfLiving.housingIndex, format: v => Number(v).toFixed(1), higherBetter: false },
  { id: 'homePrice', label: 'Prix médian maison ($)', group: 'Coût de la vie', accessor: s => s.costOfLiving.medianHomePrice, format: v => formatCurrency(Number(v ?? 0)), higherBetter: false },
  { id: 'rent', label: 'Loyer médian ($)', group: 'Coût de la vie', accessor: s => s.costOfLiving.medianRent, format: v => formatCurrency(Number(v ?? 0)), higherBetter: false },
  { id: 'gas', label: 'Essence ($/L)', group: 'Coût de la vie', accessor: s => s.costOfLiving.fuel?.regularGasPerLiter, format: v => v != null ? `${Number(v).toFixed(2)}$` : 'N/A', higherBetter: false },
  { id: 'diesel', label: 'Diesel ($/L)', group: 'Coût de la vie', accessor: s => s.costOfLiving.fuel?.dieselPerLiter, format: v => v != null ? `${Number(v).toFixed(2)}$` : 'N/A', higherBetter: false },
  { id: 'elec', label: 'Électricité (¢/kWh)', group: 'Coût de la vie', accessor: s => s.costOfLiving.electricityCentsPerKwh, format: v => v != null ? `${v}¢` : 'N/A', higherBetter: false },
  { id: 'foodIdx', label: 'Indice alimentation', group: 'Coût de la vie', accessor: s => s.costOfLiving.foodCostIndex, format: v => v != null ? `${v}` : 'N/A', higherBetter: false },
  { id: 'gdp', label: 'PIB par habitant ($)', group: 'Économie', accessor: s => s.economy.gdpPerCapita, format: v => formatCurrency(Number(v)), higherBetter: true },
  { id: 'unemployment', label: 'Chômage (%)', group: 'Économie', accessor: s => s.economy.unemploymentRate, format: v => `${Number(v).toFixed(1)}%`, higherBetter: false },
  { id: 'avgEngSalary', label: 'Salaire moyen ingé. ($)', group: 'Économie', accessor: s => s.economy.avgGeneralEngineerSalary ?? s.economy.engineeringHubs[0]?.avgMechanicalEngineerSalary, format: v => formatCurrency(Number(v)), higherBetter: true },
  { id: 'entryEngSalary', label: 'Salaire entrée ingé. ($)', group: 'Économie', accessor: s => s.economy.avgEntryLevelGeneralSalary, format: v => v != null ? formatCurrency(Number(v)) : 'N/A', higherBetter: true },
  { id: 'netIncome', label: 'Net après impôt entrée ($)', group: 'Économie', accessor: s => s.economy.taxOnEntryEngineer?.netIncome, format: v => v != null ? formatCurrency(Number(v)) : 'N/A', higherBetter: true },
  { id: 'netMonthlyIncome', label: 'Net mensuel entrée ($)', group: 'Économie', accessor: s => s.monthlyBudget?.netMonthlyIncome, format: v => v != null ? formatCurrency(Number(v)) : 'N/A', higherBetter: true },
  { id: 'remaining', label: 'Net après frais fixes ($)', group: 'Économie', accessor: s => s.monthlyBudget?.remaining, format: v => v != null ? formatCurrency(Number(v)) : 'N/A', higherBetter: true },
  { id: 'remainingPct', label: 'Reste à vivre (% net)', group: 'Économie', accessor: s => s.monthlyBudget?.remainingPercent, format: v => v != null ? `${v}%` : 'N/A', higherBetter: true },
  { id: 'hubCount', label: 'Pôles ingénierie', group: 'Économie', accessor: s => s.economy.engineeringHubs.length, format: v => `${v}`, higherBetter: true },
  { id: 'violentCrime', label: 'Crimes violents (/100k)', group: 'Sécurité', accessor: s => s.safety.violentCrimeRatePer100k, format: v => formatNumber(Number(v)), higherBetter: false },
  { id: 'propertyCrime', label: 'Crimes biens (/100k)', group: 'Sécurité', accessor: s => s.safety.propertyCrimeRatePer100k, format: v => formatNumber(Number(v)), higherBetter: false },
  { id: 'safetyRank', label: 'Rang sécurité', group: 'Sécurité', accessor: s => s.safety.nationalSafetyRank, format: v => `#${v}`, higherBetter: false },
  { id: 'religiosity', label: 'Religiosité globale (%)', group: 'Religion', accessor: s => s.cultureAndPolitics.religiosity.highlyReligiousPercentage, format: v => `${v}%`, higherBetter: true },
  { id: 'relCatholic', label: '  dont Catholique (%)', group: 'Religion', accessor: s => s.cultureAndPolitics.religiosity.detail?.catholic, format: v => v != null ? `${v}%` : 'N/A', higherBetter: true },
  { id: 'relEvangelical', label: '  dont Évangélique (%)', group: 'Religion', accessor: s => s.cultureAndPolitics.religiosity.detail?.evangelical, format: v => v != null ? `${v}%` : 'N/A', higherBetter: true },
  { id: 'relMainline', label: '  dont Protestant trad. (%)', group: 'Religion', accessor: s => s.cultureAndPolitics.religiosity.detail?.mainlineProtestant, format: v => v != null ? `${v}%` : 'N/A', higherBetter: true },
  { id: 'relBlackProt', label: '  dont Protestant afro-am. (%)', group: 'Religion', accessor: s => s.cultureAndPolitics.religiosity.detail?.blackProtestant, format: v => v != null ? `${v}%` : 'N/A', higherBetter: true },
  { id: 'relLDS', label: '  dont Mormon (%)', group: 'Religion', accessor: s => s.cultureAndPolitics.religiosity.detail?.lds, format: v => v != null ? `${v}%` : 'N/A', higherBetter: true },
  { id: 'relJewish', label: '  dont Juif (%)', group: 'Religion', accessor: s => s.cultureAndPolitics.religiosity.detail?.jewish, format: v => v != null ? `${v}%` : 'N/A', higherBetter: true },
  { id: 'relMuslim', label: '  dont Musulman (%)', group: 'Religion', accessor: s => s.cultureAndPolitics.religiosity.detail?.muslim, format: v => v != null ? `${v}%` : 'N/A', higherBetter: true },
  { id: 'relBuddhist', label: '  dont Bouddhiste (%)', group: 'Religion', accessor: s => s.cultureAndPolitics.religiosity.detail?.buddhist, format: v => v != null ? `${v}%` : 'N/A', higherBetter: true },
  { id: 'relHindu', label: '  dont Hindou (%)', group: 'Religion', accessor: s => s.cultureAndPolitics.religiosity.detail?.hindu, format: v => v != null ? `${v}%` : 'N/A', higherBetter: true },
  { id: 'relUnaffiliated', label: '  dont Sans religion (%)', group: 'Religion', accessor: s => s.cultureAndPolitics.religiosity.detail?.unaffiliated, format: v => v != null ? `${v}%` : 'N/A', higherBetter: true },
  { id: 'regRank', label: 'Rang liberté réglem.', group: 'Culture & Justice', accessor: s => s.cultureAndPolitics.regulatoryEnvironmentRank, format: v => `#${v}`, higherBetter: false },
  { id: 'justiceIdx', label: 'Sévérité justice pénale', group: 'Culture & Justice', accessor: s => s.justice?.severityIndex, format: v => v != null ? `${v}/100` : 'N/A', higherBetter: true },
  { id: 'gunGradeNum', label: 'Note armes (A+=5→F=0)', group: 'Culture & Justice', accessor: s => ({ 'A+': 5, 'A': 4, 'B': 3, 'C': 2, 'D': 1, 'F': 0 })[s.cultureAndPolitics.gunLawsGrade], format: v => v != null ? `${v}/5` : 'N/A', higherBetter: true },
  { id: 'entryMechSalary', label: 'Salaire entrée mécanique ($)', group: 'Économie', accessor: s => { const v = s.economy.engineeringHubs.reduce((a, h) => a + (h.entryLevelMechanicalSalary ?? 0), 0) / s.economy.engineeringHubs.length; return isNaN(v) || v === 0 ? null : v; }, format: v => v != null ? formatCurrency(Math.round(Number(v))) : 'N/A', higherBetter: true },
  { id: 'entryElecSalary', label: 'Salaire entrée électrique ($)', group: 'Économie', accessor: s => { const vals = s.economy.engineeringHubs.map(h => h.entryLevelElectricalSalary).filter((v): v is number => v != null); return vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : null; }, format: v => v != null ? formatCurrency(Math.round(Number(v))) : 'N/A', higherBetter: true },
  { id: 'entrySoftwareSalary', label: 'Salaire entrée logiciel ($)', group: 'Économie', accessor: s => { const vals = s.economy.engineeringHubs.map(h => h.entryLevelSoftwareSalary).filter((v): v is number => v != null); return vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : null; }, format: v => v != null ? formatCurrency(Math.round(Number(v))) : 'N/A', higherBetter: true },
  { id: 'avgMechSalary', label: 'Salaire moyen mécanique ($)', group: 'Économie', accessor: s => { const v = s.economy.engineeringHubs.reduce((a, h) => a + h.avgMechanicalEngineerSalary, 0) / s.economy.engineeringHubs.length; return isNaN(v) || v === 0 ? null : v; }, format: v => v != null ? formatCurrency(Math.round(Number(v))) : 'N/A', higherBetter: true },
  { id: 'avgElecSalary', label: 'Salaire moyen électrique ($)', group: 'Économie', accessor: s => { const vals = s.economy.engineeringHubs.map(h => h.avgElectricalEngineerSalary).filter((v): v is number => v != null); return vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : null; }, format: v => v != null ? formatCurrency(Math.round(Number(v))) : 'N/A', higherBetter: true },
  { id: 'avgSoftwareSalary', label: 'Salaire moyen logiciel ($)', group: 'Économie', accessor: s => { const vals = s.economy.engineeringHubs.map(h => h.avgSoftwareEngineerSalary).filter((v): v is number => v != null); return vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : null; }, format: v => v != null ? formatCurrency(Math.round(Number(v))) : 'N/A', higherBetter: true },

  { id: 'engScore', label: 'Score ingénieur global', group: 'Score', accessor: s => s.engineerProfileScore.overallScore, format: v => `${v}/100`, higherBetter: true },
];

const GROUPS = [...new Set(CRITERIA.map(c => c.group))];

export default function RankingPage() {
  const states = getAllStates();
  const [selectedCriterion, setSelectedCriterion] = useState<Criterion>(CRITERIA[0]);
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [search, setSearch] = useState('');

  const ranked = useMemo(() => {
    const dir = sortDir === 'desc' ? -1 : 1;
    return [...states]
      .filter(s => !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.id.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        const va = selectedCriterion.accessor(a) ?? 0;
        const vb = selectedCriterion.accessor(b) ?? 0;
        if (typeof va === 'string' || typeof vb === 'string') return 0;
        return (va - vb) * dir;
      })
      .map((s, i) => ({ ...s, rank: i + 1 }));
  }, [states, selectedCriterion, sortDir, search]);

  const bestValue = ranked.length > 0 ? selectedCriterion.accessor(ranked[0]) ?? 0 : 0;
  const worstValue = ranked.length > 0 ? selectedCriterion.accessor(ranked[ranked.length - 1]) ?? 0 : 0;
  const range = typeof bestValue === 'number' && typeof worstValue === 'number' ? Math.max(bestValue - worstValue, 1) : 1;

  return (
    <div className="flex flex-col gap-5">
      <div className="border-b border-[#1a1a1a] pb-3">
        <h1 className="text-lg font-bold text-[#ddd] font-mono">CLASSEMENT</h1>
        <p className="text-xs text-[#ccc] font-mono mt-1">Classez les 50 États selon n'importe quel critère.</p>
      </div>

      <div className="flex flex-wrap items-end gap-3">
        <div className="flex-1 min-w-[200px]">
          <div className="text-xs text-[#ccc] uppercase font-mono mb-1">Critère</div>
          <select
            value={selectedCriterion.id}
            onChange={e => { const c = CRITERIA.find(c => c.id === e.target.value); if (c) setSelectedCriterion(c); }}
            className="w-full border border-[#1a1a1a] bg-[#0d0d0d] px-3 py-2 text-xs text-[#ccc] font-mono"
          >
            {GROUPS.map(group => (
              <optgroup key={group} label={group}>
                {CRITERIA.filter(c => c.group === group).map(c => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div>
          <div className="text-xs text-[#ccc] uppercase font-mono mb-1">Ordre</div>
          <div className="flex border border-[#1a1a1a] overflow-hidden">
            <button onClick={() => setSortDir('desc')}
              className={cn('px-3 py-2 text-xs font-mono transition-colors',
                sortDir === 'desc' ? 'bg-[#2979ff] text-white' : 'bg-[#0d0d0d] text-[#ccc] hover:text-[#ccc]')}>
              {selectedCriterion.higherBetter ? 'Meilleur →' : 'Plus faible →'}
            </button>
            <button onClick={() => setSortDir('asc')}
              className={cn('px-3 py-2 text-xs font-mono transition-colors',
                sortDir === 'asc' ? 'bg-[#2979ff] text-white' : 'bg-[#0d0d0d] text-[#ccc] hover:text-[#ccc]')}>
              {selectedCriterion.higherBetter ? 'Pire →' : 'Plus élevé →'}
            </button>
          </div>
        </div>

        <div>
          <div className="text-xs text-[#ccc] uppercase font-mono mb-1">Filtre</div>
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="État..."
            className="border border-[#1a1a1a] bg-[#0d0d0d] px-3 py-2 text-xs text-[#ccc] font-mono w-24" />
        </div>
      </div>

      <div className="border border-[#1a1a1a]">
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono">
            <thead>
              <tr className="border-b border-[#1a1a1a] bg-[#0a0a0a]">
                <th className="w-8 text-center py-2 px-1 text-xs text-[#ccc]">#</th>
                <th className="text-left py-2 px-2 text-xs text-[#ccc] uppercase">État</th>
                <th className="text-right py-2 px-3 text-xs text-[#ccc] uppercase">{selectedCriterion.label}</th>
                <th className="py-2 px-3 text-xs text-[#ccc] uppercase w-32">Barre</th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((state) => {
                const val = selectedCriterion.accessor(state);
                const numVal = typeof val === 'number' ? val : 0;
                const pct = typeof bestValue === 'number' && typeof worstValue === 'number'
                  ? Math.max(0, Math.min(100, ((numVal - (selectedCriterion.higherBetter ? worstValue : bestValue)) / range) * 100))
                  : 0;

                return (
                  <tr key={state.id} className="border-b border-[#111] hover:bg-[#0d0d0d] transition-colors">
                    <td className="text-center py-2 px-1 text-xs text-[#ccc] font-mono">{state.rank}</td>
                    <td className="py-2 px-2">
                      <Link href={`/states/${state.slug}`} className="flex items-center gap-2 hover:text-[#2979ff] transition-colors">
                        <StateFlag stateId={state.id} size="sm" />
                        <span className="text-[#ddd]">{state.name}</span>
                        <span className="text-xs text-[#ccc] font-mono">{state.id}</span>
                      </Link>
                    </td>
                    <td className={cn('text-right py-2 px-3 font-mono font-bold', {
                      'text-[#00e676]': state.rank <= 5 && selectedCriterion.higherBetter,
                      'text-[#ff1744]': state.rank <= 5 && !selectedCriterion.higherBetter,
                      'text-[#ddd]': state.rank > 5,
                    })}>
                      {selectedCriterion.format(val != null ? val : '')}
                    </td>
                    <td className="py-2 px-3">
                      <div className="h-2 bg-[#1a1a1a] w-full max-w-[120px]">
                        <div className={cn('h-full', {
                          'bg-[#00e676]': pct >= 80, 'bg-[#2979ff]': pct >= 60 && pct < 80,
                          'bg-[#ffab00]': pct >= 40 && pct < 60, 'bg-[#ff6d00]': pct >= 20 && pct < 40,
                          'bg-[#ff1744]': pct < 20,
                        })} style={{ width: `${pct}%` }} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="border-t border-[#1a1a1a] px-3 py-1.5 text-xs text-[#ccc] font-mono bg-[#0a0a0a]">
          {ranked.length} États · {selectedCriterion.higherBetter ? '↑ plus élevé = meilleur' : '↓ plus faible = meilleur'}
        </div>
      </div>
    </div>
  );
}
