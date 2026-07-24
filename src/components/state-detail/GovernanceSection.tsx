'use client';

import type { StateData } from '@/types/state';
import { formatNumber } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface GovernanceSectionProps {
  state: StateData;
}

const POLITICAL_LABELS: Record<string, string> = {
  'Strongly Republican': 'Fortement républicain',
  'Leaning Republican': 'Plutôt républicain',
  'Swing': 'Équilibré (Swing)',
  'Leaning Democratic': 'Plutôt démocrate',
  'Strongly Democratic': 'Fortement démocrate',
};

const RELIGION_COLORS: Record<string, string> = {
  catholic: 'bg-[#2979ff]', evangelical: 'bg-[#ff6d00]', mainlineProtestant: 'bg-[#ffab00]',
  blackProtestant: 'bg-[#aa00ff]', lds: 'bg-[#e040fb]', jewish: 'bg-[#00e5ff]',
  muslim: 'bg-[#00e676]', buddhist: 'bg-[#ff1744]', hindu: 'bg-[#ffea00]',
  unaffiliated: 'bg-[#555]',
};

const RELIGION_LABELS: Record<string, string> = {
  catholic: 'Catholique', evangelical: 'Évangélique', mainlineProtestant: 'Protestant trad.',
  blackProtestant: 'Protestant afro-am.', lds: 'Mormon', jewish: 'Juif',
  muslim: 'Musulman', buddhist: 'Bouddhiste', hindu: 'Hindou',
  unaffiliated: 'Non affilié',
};

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="border border-[#1a1a1a] bg-[#0a0a0a]">
      <div className="border-b border-[#1a1a1a] bg-[#0d0d0d] px-4 py-2">
        <span className="text-xs font-bold text-[#00e5ff] font-mono tracking-wider">{title}</span>
        {subtitle && <span className="text-xs text-[#ccc] ml-3 font-mono">{subtitle}</span>}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export function GovernanceSection({ state }: GovernanceSectionProps) {
  const { cultureAndPolitics, safety } = state;
  const justice = state.justice;

  const religionDetail = cultureAndPolitics.religiosity.detail;
  const religionEntries = religionDetail
    ? Object.entries(RELIGION_LABELS)
        .filter(([key]) => key in religionDetail)
        .map(([key, label]) => ({
          key, label,
          value: religionDetail[key as keyof typeof religionDetail] as number,
          color: RELIGION_COLORS[key] || 'bg-[#555]',
        }))
        .sort((a, b) => b.value - a.value)
    : [];

  return (
    <div className="flex flex-col gap-4">
      <Section title="GOUVERNANCE & POLITIQUE" subtitle={`Rang réglementaire #${cultureAndPolitics.regulatoryEnvironmentRank}/50`}>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
            <div className="text-xs text-[#ccc] uppercase font-mono">Orientation</div>
            <div className={cn('text-xs font-bold font-mono mt-1', {
              'text-[#ff1744]': cultureAndPolitics.politicalLean === 'Strongly Republican',
              'text-[#ff8a80]': cultureAndPolitics.politicalLean === 'Leaning Republican',
              'text-[#ffab00]': cultureAndPolitics.politicalLean === 'Swing',
              'text-[#82b1ff]': cultureAndPolitics.politicalLean === 'Leaning Democratic',
              'text-[#2979ff]': cultureAndPolitics.politicalLean === 'Strongly Democratic',
            })}>{POLITICAL_LABELS[cultureAndPolitics.politicalLean] ?? cultureAndPolitics.politicalLean}</div>
          </div>
          <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
            <div className="text-xs text-[#ccc] uppercase font-mono">Lois armes</div>
            <div className={cn('text-lg font-bold font-mono mt-1', {
              'text-[#00e676]': ['A+', 'A'].includes(cultureAndPolitics.gunLawsGrade),
              'text-[#ffab00]': cultureAndPolitics.gunLawsGrade === 'B',
              'text-[#ff1744]': ['F', 'D', 'C'].includes(cultureAndPolitics.gunLawsGrade),
            })}>{cultureAndPolitics.gunLawsGrade}</div>
          </div>
          <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
            <div className="text-xs text-[#ccc] uppercase font-mono">Liberté réglem.</div>
            <div className="text-xs font-bold text-[#ddd] font-mono mt-1">
              {cultureAndPolitics.regulatoryEnvironmentRank <= 10 ? 'Très élevée' :
               cultureAndPolitics.regulatoryEnvironmentRank <= 25 ? 'Élevée' :
               cultureAndPolitics.regulatoryEnvironmentRank <= 35 ? 'Modérée' : 'Restrictive'}
            </div>
          </div>
        </div>
        <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
          <div className="text-xs text-[#ccc] uppercase font-mono mb-1">2e Amendement</div>
          <p className="text-xs text-[#ccc] font-mono">{cultureAndPolitics.gunLawsDetails}</p>
        </div>
      </Section>

      <Section title="RELIGION & CULTURE">
        <div className="flex items-center gap-3 mb-3">
          <div className="text-xs text-[#ccc] font-mono">Taux de religiosité</div>
          <div className="flex-1 h-2 bg-[#1a1a1a]">
            <div className="h-full bg-[#ffab00]" style={{ width: `${cultureAndPolitics.religiosity.highlyReligiousPercentage}%` }} />
          </div>
          <span className="text-xs font-bold text-[#ffab00] font-mono">{cultureAndPolitics.religiosity.highlyReligiousPercentage}%</span>
        </div>

        {religionEntries.length > 0 && (
          <div className="mb-3">
            <div className="text-xs text-[#ccc] uppercase font-mono mb-2">Répartition religieuse (%)</div>
            <div className="space-y-1.5">
              {religionEntries.filter(e => e.value > 0).map(({ key, label, value, color }) => (
                <div key={key} className="flex items-center gap-2">
                  <span className="text-xs text-[#ccc] w-28 font-mono">{label}</span>
                  <div className="flex-1 h-1.5 bg-[#1a1a1a]">
                    <div className={cn('h-full', color)} style={{ width: `${value}%` }} />
                  </div>
                  <span className="text-xs text-[#ccc] w-8 text-right font-mono">{value}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="text-xs text-[#ccc] font-mono leading-relaxed">{cultureAndPolitics.culturalSummary}</p>
      </Section>

      <Section title="SÉCURITÉ" subtitle={`Rang #${safety.nationalSafetyRank}/50`}>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
            <div className="text-xs text-[#ccc] uppercase font-mono">Crimes violents</div>
            <div className="text-lg font-bold text-[#ff1744] font-mono">{formatNumber(safety.violentCrimeRatePer100k)}</div>
            <div className="text-[9px] text-[#888] font-mono">pour 100k hab.</div>
          </div>
          <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
            <div className="text-xs text-[#ccc] uppercase font-mono">Crimes biens</div>
            <div className="text-lg font-bold text-[#ffab00] font-mono">{formatNumber(safety.propertyCrimeRatePer100k)}</div>
            <div className="text-[9px] text-[#888] font-mono">pour 100k hab.</div>
          </div>
        </div>
        <p className="text-xs text-[#ccc] font-mono">{safety.safetySummary}</p>
      </Section>

      {justice && (
        <Section title="JUSTICE PÉNALE">
          <div className="flex items-center gap-3 mb-3">
            <div className="text-xs text-[#ccc] font-mono">Sévérité des peines</div>
            <div className="flex-1 h-2 bg-[#1a1a1a]">
              <div className={cn('h-full', justice.severityIndex >= 70 ? 'bg-[#ff1744]' : justice.severityIndex >= 45 ? 'bg-[#ffab00]' : 'bg-[#00e676]')}
                style={{ width: `${justice.severityIndex}%` }} />
            </div>
            <span className={cn('text-xs font-bold font-mono', {
              'text-[#ff1744]': justice.severityIndex >= 70,
              'text-[#ffab00]': justice.severityIndex >= 45 && justice.severityIndex < 70,
              'text-[#00e676]': justice.severityIndex < 45,
            })}>{justice.severityIndex}/100</span>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <span className={cn('text-xs font-bold font-mono', justice.hasDeathPenalty ? 'text-[#ff1744]' : 'text-[#00e676]')}>
              {justice.hasDeathPenalty ? 'Peine de mort légale' : 'Pas de peine de mort'}
            </span>
          </div>
          {justice.notes && (
            <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
              <p className="text-xs text-[#ccc] font-mono">{justice.notes}</p>
            </div>
          )}
        </Section>
      )}
    </div>
  );
}
