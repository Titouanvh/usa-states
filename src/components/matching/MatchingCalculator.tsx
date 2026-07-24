'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { StateData, MatchingWeights } from '@/types/state';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { calculateWeightedScore } from '@/lib/scoring';
import { cn, formatCurrency, formatNumber } from '@/lib/utils';

const DEFAULT_WEIGHTS: MatchingWeights = {
  fiscality: 35,
  engineering: 30,
  liberties: 20,
  costOfLiving: 10,
  culture: 5,
};

interface MatchingCalculatorProps {
  states: StateData[];
}

export function MatchingCalculator({ states }: MatchingCalculatorProps) {
  const [weights, setWeights] = useState<MatchingWeights>(DEFAULT_WEIGHTS);

  const rankedStates = useMemo(() => {
    return [...states]
      .map(state => ({
        ...state,
        weightedScore: calculateWeightedScore(state, weights),
      }))
      .sort((a, b) => b.weightedScore - a.weightedScore);
  }, [states, weights]);

  const updateWeight = (key: keyof MatchingWeights, value: number) => {
    setWeights(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="flex flex-col gap-8">
      <Card>
        <CardHeader>
          <CardTitle>Algorithme de correspondance personnalisé</CardTitle>
          <CardDescription>
            Ajustez les curseurs selon vos priorités. Les scores sont recalculés en temps réel.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <WeightSlider
              label="Fiscalité"
              description="Impôts bas, rang fiscal"
              value={weights.fiscality}
              onChange={(v) => updateWeight('fiscality', v)}
            />
            <WeightSlider
              label="Emplois ingénierie"
              description="Salaires, pôles, diversité"
              value={weights.engineering}
              onChange={(v) => updateWeight('engineering', v)}
            />
            <WeightSlider
              label="Libertés"
              description="Armes, régulation"
              value={weights.liberties}
              onChange={(v) => updateWeight('liberties', v)}
            />
            <WeightSlider
              label="Coût de la vie"
              description="Logement, indice COL"
              value={weights.costOfLiving}
              onChange={(v) => updateWeight('costOfLiving', v)}
            />
            <WeightSlider
              label="Culture"
              description="Religion, politique"
              value={weights.culture}
              onChange={(v) => updateWeight('culture', v)}
            />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-100">Meilleurs résultats</h3>
          <span className="text-xs text-slate-500">Selon vos priorités</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {rankedStates.slice(0, 10).map((state, idx) => (
            <Link key={state.id} href={`/states/${state.slug}`} className="group">
              <div className={cn(
                'rounded-xl border p-4 transition-all hover:border-blue-600/50 hover:bg-slate-800/80',
                idx === 0 ? 'border-emerald-600/30 bg-emerald-600/5' : 'border-slate-800 bg-slate-900/60',
              )}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      'flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold',
                      idx === 0 ? 'bg-emerald-600/20 text-emerald-400' : 'bg-slate-800 text-slate-400',
                    )}>{idx + 1}</span>
                    <span className="font-semibold text-slate-100 cursor-pointer">{state.name}</span>
                    <span className="text-xs text-slate-500">{state.id}</span>
                  </div>
                  <span className={cn(
                    'font-mono text-lg font-bold',
                    state.weightedScore >= 70 ? 'text-emerald-400' :
                    state.weightedScore >= 50 ? 'text-blue-400' :
                    'text-amber-400',
                  )}>{state.weightedScore}</span>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                  <span className="text-slate-500">Rang fiscal</span>
                  <span className="text-slate-300 font-mono text-right">#{state.fiscality.overallTaxBurdenRank}</span>
                  <span className="text-slate-500">Note armes</span>
                  <span className={cn('font-mono text-right', {
                    'text-emerald-400': ['A+', 'A'].includes(state.cultureAndPolitics.gunLawsGrade),
                    'text-amber-400': state.cultureAndPolitics.gunLawsGrade === 'B',
                    'text-red-400': ['D', 'F'].includes(state.cultureAndPolitics.gunLawsGrade),
                  })}>{state.cultureAndPolitics.gunLawsGrade}</span>
                  <span className="text-slate-500">Salaire moyen ingé.</span>
                  <span className="text-emerald-400 font-mono text-right">
                    {state.economy.engineeringHubs[0] ? formatCurrency(state.economy.engineeringHubs[0].avgMechanicalEngineerSalary) : 'N/A'}
                  </span>
                  <span className="text-slate-500">Indice coût vie</span>
                  <span className="text-slate-300 font-mono text-right">{state.costOfLiving.overallIndex.toFixed(0)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function WeightSlider({ label, description, value, onChange }: {
  label: string; description: string; value: number; onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-medium text-slate-200">{label}</span>
        <span className="font-mono text-sm text-blue-400">{value}%</span>
      </div>
      <p className="text-xs text-slate-500 mb-2">{description}</p>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none bg-slate-800 cursor-pointer accent-blue-500"
      />
    </div>
  );
}
