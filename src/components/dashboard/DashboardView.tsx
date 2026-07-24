'use client';

import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import type { StateData, FilterOptions } from '@/types/state';
import { applyFilters } from '@/lib/filters';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';
import { StateFlag } from '@/components/ui/state-flag';

const UsMap = dynamic(() => import('@/components/map/UsMap').then(m => ({ default: m.UsMap })), {
  ssr: false,
  loading: () => <div className="h-[500px] bg-[#0a0a0a] animate-pulse border border-[#1a1a1a]" />,
});

interface DashboardViewProps {
  states: StateData[];
}

type ViewMode = 'map' | 'grid' | 'table';
type SortKey = 'name' | 'score' | 'incomeTax' | 'salesTax' | 'propertyTax' | 'col' | 'guns' | 'politics' | 'salary';

export function DashboardView({ states }: DashboardViewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [filters, setFilters] = useState<FilterOptions>({});
  const [hoveredState, setHoveredState] = useState<StateData | null>(null);
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const filteredStates = useMemo(() => applyFilters(states, filters), [states, filters]);

  const sortedStates = useMemo(() => {
    if (!sortKey) return filteredStates;
    const dir = sortDir === 'desc' ? -1 : 1;
    return [...filteredStates].sort((a, b) => {
      let va: number | string = 0, vb: number | string = 0;
      switch (sortKey) {
        case 'name': va = a.name; vb = b.name; break;
        case 'score': va = a.engineerProfileScore.overallScore; vb = b.engineerProfileScore.overallScore; break;
        case 'incomeTax': va = a.fiscality.incomeTax.topRate; vb = b.fiscality.incomeTax.topRate; break;
        case 'salesTax': va = a.fiscality.salesTax.avgCombinedRate; vb = b.fiscality.salesTax.avgCombinedRate; break;
        case 'propertyTax': va = a.fiscality.propertyTax.effectiveRate; vb = b.fiscality.propertyTax.effectiveRate; break;
        case 'col': va = a.costOfLiving.overallIndex; vb = b.costOfLiving.overallIndex; break;
        case 'guns': va = ({ 'A+': 5, 'A': 4, 'B': 3, 'C': 2, 'D': 1, 'F': 0 })[a.cultureAndPolitics.gunLawsGrade] ?? 0; vb = ({ 'A+': 5, 'A': 4, 'B': 3, 'C': 2, 'D': 1, 'F': 0 })[b.cultureAndPolitics.gunLawsGrade] ?? 0; break;
        case 'politics': va = (['Strongly Republican', 'Leaning Republican', 'Swing', 'Leaning Democratic', 'Strongly Democratic']).indexOf(a.cultureAndPolitics.politicalLean); vb = (['Strongly Republican', 'Leaning Republican', 'Swing', 'Leaning Democratic', 'Strongly Democratic']).indexOf(b.cultureAndPolitics.politicalLean); break;
        case 'salary': va = a.economy.avgGeneralEngineerSalary ?? 0; vb = b.economy.avgGeneralEngineerSalary ?? 0; break;
      }
      if (typeof va === 'string' && typeof vb === 'string') return va.localeCompare(vb) * dir;
      return (Number(va) - Number(vb)) * dir;
    });
  }, [filteredStates, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir(key === 'name' ? 'asc' : 'desc');
    }
  }

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <span className="ml-1 text-[#333]">↕</span>;
    return <span className="ml-1 text-[#2979ff]">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#ccc] font-mono">{filteredStates.length} États</span>
          <div className="flex border border-[#222] overflow-hidden">
            {(['map', 'grid', 'table'] as ViewMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={cn(
                  'px-2.5 py-1 text-xs font-mono transition-colors uppercase tracking-wider',
                  viewMode === mode ? 'bg-[#2979ff] text-white' : 'bg-[#0d0d0d] text-[#ccc] hover:text-[#ccc]',
                )}
              >
                {mode === 'map' ? 'Carte' : mode === 'grid' ? 'Grille' : 'Tableau'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border border-[#1a1a1a] bg-[#0a0a0a] p-3">
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.noIncomeTax ?? false}
            onChange={(e) => setFilters({ ...filters, noIncomeTax: e.target.checked })}
            className="accent-[#2979ff]"
          />
          <span className="text-xs text-[#ccc] font-mono">Pas d'impôt revenu</span>
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer">
          <span className="text-xs text-[#ccc] font-mono">Armes ≥</span>
          <select
            value={filters.minGunGrade ?? ''}
            onChange={(e) => setFilters({ ...filters, minGunGrade: (e.target.value || undefined) as any })}
            className="border border-[#222] bg-[#0d0d0d] px-1.5 py-0.5 text-xs text-[#ccc] font-mono"
          >
            <option value="">Tous</option>
            <option value="A+">A+</option>
            <option value="A">A</option>
            <option value="B">B</option>
          </select>
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer">
          <span className="text-xs text-[#ccc] font-mono">Coût vie max</span>
          <input
            type="number"
            value={filters.maxCostOfLiving ?? ''}
            onChange={(e) => setFilters({ ...filters, maxCostOfLiving: e.target.value ? Number(e.target.value) : undefined })}
            placeholder="200"
            className="w-16 border border-[#222] bg-[#0d0d0d] px-1.5 py-0.5 text-xs text-[#ccc] font-mono"
          />
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer">
          <span className="text-xs text-[#ccc] font-mono">Politique</span>
          <select
            value={filters.politicalLean?.[0] ?? ''}
            onChange={(e) => setFilters({ ...filters, politicalLean: e.target.value ? [e.target.value] : undefined })}
            className="border border-[#222] bg-[#0d0d0d] px-1.5 py-0.5 text-xs text-[#ccc] font-mono"
          >
            <option value="">Tous</option>
            <option value="Strongly Republican">Rép. fort</option>
            <option value="Leaning Republican">Rép. modéré</option>
            <option value="Swing">Swing</option>
          </select>
        </label>
        {(filters.noIncomeTax || filters.minGunGrade || filters.maxCostOfLiving || filters.politicalLean) && (
          <button onClick={() => setFilters({})} className="text-xs text-[#2979ff] font-mono hover:underline ml-2">
            Réinitialiser
          </button>
        )}
      </div>

      {viewMode === 'map' && (
        <div className="relative">
          <UsMap
            states={filteredStates}
            onStateHover={setHoveredState}
            onStateClick={(slug) => window.location.href = `/states/${slug}`}
          />
          {hoveredState && (
            <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 border border-[#2a2a2a] bg-[#0d0d0d]/95 p-4 shadow-xl z-10">
              <div className="flex items-center justify-between mb-2 border-b border-[#1a1a1a] pb-2">
                <div className="flex items-center gap-2">
                  <StateFlag stateId={hoveredState.id} size="sm" />
                  <span className="text-sm font-bold text-[#ddd]">{hoveredState.name}</span>
                </div>
                <span className="text-xs text-[#ccc] font-mono">{hoveredState.id}</span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                <span className="text-[#ccc]">Population</span>
                <span className="text-[#ddd] font-mono text-right">{formatNumber(hoveredState.demographics.population)}</span>
                <span className="text-[#ccc]">Taux impôt max</span>
                <span className={cn('font-mono text-right', hoveredState.fiscality.incomeTax.type === 'none' ? 'text-[#00e676]' : 'text-[#ddd]')}>{hoveredState.fiscality.incomeTax.ratesRange}</span>
                <span className="text-[#ccc]">Score profil</span>
                <span className="font-mono text-right text-[#2979ff]">{hoveredState.engineerProfileScore.overallScore}/100</span>
                <span className="text-[#ccc]">Salaire moyen ingé.</span>
                <span className="font-mono text-right text-[#00e676]">{hoveredState.economy.avgGeneralEngineerSalary ? formatCurrency(hoveredState.economy.avgGeneralEngineerSalary) : 'N/A'}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredStates.map((state) => (
            <Link key={state.id} href={`/states/${state.slug}`} className="group block">
              <div className="border border-[#1a1a1a] bg-[#0a0a0a] p-3 transition-all hover:border-[#2979ff]/30">
                <div className="flex items-center justify-between mb-2 border-b border-[#1a1a1a] pb-2">
                  <div className="flex items-center gap-2">
                    <StateFlag stateId={state.id} />
                    <span className="text-xs font-bold text-[#ddd] group-hover:text-[#2979ff] transition-colors">{state.name}</span>
                  </div>
                  <span className="text-xs text-[#ccc] font-mono">{state.id}</span>
                </div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                  <span className="text-[#ccc]">Impôt revenu</span>
                  <span className={cn('font-mono text-right', {
                    'text-[#00e676]': state.fiscality.incomeTax.type === 'none',
                    'text-[#ffab00]': state.fiscality.incomeTax.topRate <= 5 && state.fiscality.incomeTax.type !== 'none',
                    'text-[#ddd]': state.fiscality.incomeTax.topRate > 5 && state.fiscality.incomeTax.topRate <= 7,
                    'text-[#ff1744]': state.fiscality.incomeTax.topRate > 7,
                  })}>{state.fiscality.incomeTax.ratesRange}</span>
                  <span className="text-[#ccc]">Armes</span>
                  <span className={cn('font-mono text-right font-bold', {
                    'text-[#00e676]': ['A+', 'A'].includes(state.cultureAndPolitics.gunLawsGrade),
                    'text-[#ffab00]': state.cultureAndPolitics.gunLawsGrade === 'B',
                    'text-[#ff1744]': ['F', 'D'].includes(state.cultureAndPolitics.gunLawsGrade),
                  })}>{state.cultureAndPolitics.gunLawsGrade}</span>
                  <span className="text-[#ccc]">Coût vie</span>
                  <span className={cn('font-mono text-right', {
                    'text-[#00e676]': state.costOfLiving.overallIndex < 95,
                    'text-[#ffab00]': state.costOfLiving.overallIndex >= 95 && state.costOfLiving.overallIndex <= 115,
                    'text-[#ff1744]': state.costOfLiving.overallIndex > 115,
                  })}>{state.costOfLiving.overallIndex}</span>
                  <span className="text-[#ccc]">Salaire ingé.</span>
                  <span className="text-[#00e676] font-mono text-right">
                    {state.economy.avgGeneralEngineerSalary ? formatCurrency(state.economy.avgGeneralEngineerSalary) : 'N/A'}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {viewMode === 'table' && (
        <div className="overflow-x-auto border border-[#1a1a1a]">
          <table className="w-full text-xs font-mono">
            <thead>
              <tr className="border-b border-[#1a1a1a] bg-[#0a0a0a]">
                <th onClick={() => toggleSort('name')} className="text-left py-2 px-3 text-xs text-[#ccc] uppercase tracking-wider cursor-pointer hover:text-[#ccc] select-none">État<SortIcon col="name" /></th>
                <th onClick={() => toggleSort('score')} className="text-right py-2 px-3 text-xs text-[#ccc] uppercase tracking-wider cursor-pointer hover:text-[#ccc] select-none">Score<SortIcon col="score" /></th>
                <th onClick={() => toggleSort('incomeTax')} className="text-right py-2 px-3 text-xs text-[#ccc] uppercase tracking-wider cursor-pointer hover:text-[#ccc] select-none">Impôt<SortIcon col="incomeTax" /></th>
                <th onClick={() => toggleSort('salesTax')} className="text-right py-2 px-3 text-xs text-[#ccc] uppercase tracking-wider cursor-pointer hover:text-[#ccc] select-none">Taxe vente<SortIcon col="salesTax" /></th>
                <th onClick={() => toggleSort('propertyTax')} className="text-right py-2 px-3 text-xs text-[#ccc] uppercase tracking-wider cursor-pointer hover:text-[#ccc] select-none">Foncier<SortIcon col="propertyTax" /></th>
                <th onClick={() => toggleSort('col')} className="text-right py-2 px-3 text-xs text-[#ccc] uppercase tracking-wider cursor-pointer hover:text-[#ccc] select-none">Coût vie<SortIcon col="col" /></th>
                <th onClick={() => toggleSort('guns')} className="text-right py-2 px-3 text-xs text-[#ccc] uppercase tracking-wider cursor-pointer hover:text-[#ccc] select-none">Armes<SortIcon col="guns" /></th>
                <th onClick={() => toggleSort('politics')} className="text-right py-2 px-3 text-xs text-[#ccc] uppercase tracking-wider cursor-pointer hover:text-[#ccc] select-none">Politique<SortIcon col="politics" /></th>
                <th onClick={() => toggleSort('salary')} className="text-right py-2 px-3 text-xs text-[#ccc] uppercase tracking-wider cursor-pointer hover:text-[#ccc] select-none">Salaire<SortIcon col="salary" /></th>
              </tr>
            </thead>
            <tbody>
              {sortedStates.map((state) => (
                <tr key={state.id} className="border-b border-[#111] hover:bg-[#0d0d0d] cursor-pointer" onClick={() => window.location.href = `/states/${state.slug}`}>
                  <td className="py-2 px-3">
                    <div className="flex items-center gap-2">
                      <StateFlag stateId={state.id} size="sm" />
                      <span className="text-[#ddd]">{state.name}</span>
                    </div>
                  </td>
                  <td className="py-2 px-3 text-right text-[#2979ff]">{state.engineerProfileScore.overallScore}</td>
                  <td className={cn('py-2 px-3 text-right', state.fiscality.incomeTax.type === 'none' ? 'text-[#00e676]' : 'text-[#ddd]')}>{state.fiscality.incomeTax.ratesRange}</td>
                  <td className="py-2 px-3 text-right text-[#ddd]">{state.fiscality.salesTax.avgCombinedRate}%</td>
                  <td className="py-2 px-3 text-right text-[#ddd]">{state.fiscality.propertyTax.effectiveRate}%</td>
                  <td className={cn('py-2 px-3 text-right', state.costOfLiving.overallIndex < 95 ? 'text-[#00e676]' : state.costOfLiving.overallIndex > 115 ? 'text-[#ff1744]' : 'text-[#ddd]')}>{state.costOfLiving.overallIndex}</td>
                  <td className={cn('py-2 px-3 text-right font-bold', {
                    'text-[#00e676]': ['A+', 'A'].includes(state.cultureAndPolitics.gunLawsGrade),
                    'text-[#ffab00]': state.cultureAndPolitics.gunLawsGrade === 'B',
                    'text-[#ff1744]': ['F', 'D'].includes(state.cultureAndPolitics.gunLawsGrade),
                  })}>{state.cultureAndPolitics.gunLawsGrade}</td>
                  <td className="py-2 px-3 text-right text-xs text-[#ccc]">{state.cultureAndPolitics.politicalLean}</td>
                  <td className="py-2 px-3 text-right text-[#00e676]">
                    {state.economy.avgGeneralEngineerSalary ? formatCurrency(state.economy.avgGeneralEngineerSalary) : 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
