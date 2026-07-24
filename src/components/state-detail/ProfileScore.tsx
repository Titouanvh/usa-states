'use client';

import type { StateData } from '@/types/state';
import { cn } from '@/lib/utils';
import { scoreFiscality, scoreEngineering, scoreLiberties, scoreCostOfLiving, scoreCulture } from '@/lib/scoring';

interface ProfileScoreProps {
  state: StateData;
}

const SCORE_INFO: Record<string, { label: string; desc: string }> = {
  fiscalité: { label: 'FISCALITÉ', desc: '0 = lourde · 100 = légère' },
  ingénierie: { label: 'INGÉNIERIE', desc: '0 = faible · 100 = excellent' },
  libertés: { label: 'LIBERTÉS', desc: '0 = restrictif · 100 = étendu' },
  'coût de vie': { label: 'COÛT DE VIE', desc: '0 = élevé · 100 = bas' },
  culture: { label: 'CULTURE', desc: '0 = défavorable · 100 = alignée' },
};

export function ProfileScore({ state }: ProfileScoreProps) {
  const { engineerProfileScore } = state;

  const breakdown = {
    fiscalité: scoreFiscality(state),
    ingénierie: scoreEngineering(state),
    libertés: scoreLiberties(state),
    'coût de vie': scoreCostOfLiving(state),
    culture: scoreCulture(state),
  };

  const level = engineerProfileScore.overallScore >= 80 ? 'Fortement recommandé'
    : engineerProfileScore.overallScore >= 60 ? 'Recommandé'
    : engineerProfileScore.overallScore >= 40 ? 'Mitigé'
    : 'Déconseillé';

  const levelColor = engineerProfileScore.overallScore >= 70 ? 'text-[#00e676] border-[#00e676]/30'
    : engineerProfileScore.overallScore >= 40 ? 'text-[#ffab00] border-[#ffab00]/30'
    : 'text-[#ff1744] border-[#ff1744]/30';

  return (
    <div className="border border-[#1a1a1a] bg-[#0a0a0a]">
      <div className={cn('border-b px-4 py-3', levelColor)}>
        <div className="flex items-center gap-4">
          <div className={cn('text-3xl font-bold font-mono', levelColor.split(' ')[0])}>{engineerProfileScore.overallScore}</div>
          <div>
            <div className="text-xs font-bold text-[#ddd] font-mono">CORRESPONDANCE PROFIL</div>
            <div className={cn('text-xs font-bold font-mono', levelColor.split(' ')[0])}>{level}</div>
            <div className="text-xs text-[#ccc] font-mono mt-0.5">0 = inadapté · 100 = idéal</div>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          {Object.entries(breakdown).map(([key, score]) => {
            const info = SCORE_INFO[key];
            return (
              <div key={key} className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-[#ddd] font-mono">{info?.label ?? key}</span>
                  <span className={cn('text-xs font-bold font-mono', {
                    'text-[#00e676]': score >= 70, 'text-[#ffab00]': score >= 40 && score < 70, 'text-[#ff1744]': score < 40,
                  })}>{score}/100</span>
                </div>
                <div className="h-1.5 bg-[#1a1a1a] mb-1">
                  <div className={cn('h-full', score >= 70 ? 'bg-[#00e676]' : score >= 40 ? 'bg-[#ffab00]' : 'bg-[#ff1744]')}
                    style={{ width: `${score}%` }} />
                </div>
                <div className="text-[9px] text-[#ccc] font-mono">{info?.desc}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <div className="border border-[#1a1a1a] bg-[#00e676]/5 p-3">
            <div className="text-xs font-bold text-[#00e676] font-mono mb-2">AVANTAGES</div>
            <ul className="space-y-1.5">
              {engineerProfileScore.pros.map((pro, i) => (
                <li key={i} className="text-xs text-[#ccc] font-mono flex gap-1">
                  <span className="text-[#00e676]">+</span> {pro}
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-[#1a1a1a] bg-[#ff1744]/5 p-3">
            <div className="text-xs font-bold text-[#ff1744] font-mono mb-2">INCONVÉNIENTS</div>
            <ul className="space-y-1.5">
              {engineerProfileScore.cons.map((con, i) => (
                <li key={i} className="text-xs text-[#ccc] font-mono flex gap-1">
                  <span className="text-[#ff1744]">−</span> {con}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3 mb-3">
          <div className="text-xs text-[#ccc] uppercase font-mono mb-1">Méthodologie</div>
          <p className="text-xs text-[#ccc] font-mono leading-relaxed">
            Chaque sous-score /100 (plus = mieux). Pondérations : Fiscalité 35% · Ingénierie 30% · Libertés 20% · Coût de vie 10% · Culture 5%.
          </p>
        </div>

        <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
          <div className="text-xs text-[#ccc] uppercase font-mono mb-1">Verdict</div>
          <p className="text-xs text-[#ccc] font-mono leading-relaxed">{engineerProfileScore.verdictSummary}</p>
        </div>
      </div>
    </div>
  );
}
