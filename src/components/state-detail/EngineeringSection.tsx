'use client';

import type { StateData } from '@/types/state';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface EngineeringSectionProps {
  state: StateData;
}

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="border border-[#1a1a1a] bg-[#0a0a0a]">
      <div className="border-b border-[#1a1a1a] bg-[#0d0d0d] px-4 py-2">
        <span className="text-xs font-bold text-[#00e676] font-mono tracking-wider">{title}</span>
        {subtitle && <span className="text-xs text-[#ccc] ml-3 font-mono">{subtitle}</span>}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

export function EngineeringSection({ state }: EngineeringSectionProps) {
  const hubs = state.economy.engineeringHubs;

  const allEmployers = [...new Set(hubs.flatMap(h => h.topEmployers))];
  const allSectors = [...new Set(hubs.flatMap(h => h.focusSectors))];

  return (
    <div className="flex flex-col gap-4">
      <Section title="PÔLES D'INGÉNIERIE" subtitle={state.economy.topIndustries.join(' · ')}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {hubs.map((hub, idx) => (
            <div key={idx} className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h4 className="text-xs font-bold text-[#ddd] font-mono">{hub.cityRegion}</h4>
              </div>
              <div className="text-sm font-bold text-[#00e676] font-mono mb-2">{formatCurrency(hub.avgGeneralEngineerSalary ?? hub.avgMechanicalEngineerSalary)}<span className="text-xs text-[#ccc] font-mono">/an</span></div>
              <div className="flex flex-wrap gap-1 mb-2">
                {hub.focusSectors.map((s, i) => (
                  <span key={i} className="text-xs text-[#ccc] border border-[#333] bg-[#0a0a0a] px-1.5 py-0.5 font-mono">{s}</span>
                ))}
              </div>
              <div className="text-xs text-[#ccc] font-mono leading-relaxed">
                Employeurs : <span className="text-[#ccc]">{hub.topEmployers.join(', ')}</span>
              </div>
              <div className="grid grid-cols-2 gap-1 mt-2 pt-2 border-t border-[#1a1a1a]">
                {hub.avgMechanicalEngineerSalary && <SalMini label="Mécanique" sal={hub.avgMechanicalEngineerSalary} />}
                {hub.avgElectricalEngineerSalary && <SalMini label="Électrique" sal={hub.avgElectricalEngineerSalary} />}
                {hub.avgIndustrialEngineerSalary && <SalMini label="Industriel" sal={hub.avgIndustrialEngineerSalary} />}
                {hub.avgSoftwareEngineerSalary && <SalMini label="Logiciel" sal={hub.avgSoftwareEngineerSalary} />}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="ENTREPRISES & SECTEURS CLÉS">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-[#ccc] uppercase font-mono mb-2 tracking-wider">Top employeurs</div>
            <div className="flex flex-wrap gap-1.5">
              {allEmployers.map((e, i) => (
                <span key={i} className="text-xs text-[#00e676] border border-[#00e676]/30 bg-[#00e676]/5 px-2 py-1 font-mono font-bold">{e}</span>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#ccc] uppercase font-mono mb-2 tracking-wider">Secteurs d&apos;excellence</div>
            <div className="flex flex-wrap gap-1.5">
              {allSectors.map((s, i) => (
                <span key={i} className="text-xs text-[#ccc] border border-[#333] px-2 py-1 font-mono">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {state.economy.avgGeneralEngineerSalary && (
        <Section title="SALAIRES MOYENS PAR DISCIPLINE">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <SalBox label="Général" sal={state.economy.avgGeneralEngineerSalary} entry={state.economy.avgEntryLevelGeneralSalary} />
            <SalBox label="Mécanique" sal={Math.round(hubs.reduce((a, h) => a + h.avgMechanicalEngineerSalary, 0) / hubs.length)}
              entry={Math.round(hubs.reduce((a, h) => a + (h.entryLevelMechanicalSalary ?? 0), 0) / hubs.length)} />
            <SalBox label="Électrique" sal={Math.round(hubs.reduce((a, h) => a + (h.avgElectricalEngineerSalary ?? 0), 0) / hubs.length)}
              entry={Math.round(hubs.reduce((a, h) => a + (h.entryLevelElectricalSalary ?? 0), 0) / hubs.length)} />
            <SalBox label="Logiciel" sal={Math.round(hubs.reduce((a, h) => a + (h.avgSoftwareEngineerSalary ?? 0), 0) / hubs.length)}
              entry={Math.round(hubs.reduce((a, h) => a + (h.entryLevelSoftwareSalary ?? 0), 0) / hubs.length)} />
          </div>
        </Section>
      )}

      <Section title="MARCHÉ DE L'EMPLOI">
        <p className="text-xs text-[#ccc] font-mono leading-relaxed">{state.economy.engineeringJobMarketSummary}</p>
      </Section>

      <Section title="UNIVERSITÉS D'INGÉNIERIE">
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono">
            <thead>
              <tr className="border-b border-[#1a1a1a] text-xs text-[#ccc] uppercase">
                <th className="text-left py-1.5 px-2">Université</th>
                <th className="text-right py-1.5 px-2">Rang</th>
                <th className="text-left py-1.5 px-2">Spécialités</th>
              </tr>
            </thead>
            <tbody>
              {state.education.topEngineeringUniversities.map((uni, i) => (
                <tr key={i} className="border-b border-[#111]">
                  <td className="py-1.5 px-2 text-[#ddd] font-bold">{uni.name}</td>
                  <td className="py-1.5 px-2 text-right text-[#ccc] font-mono">#{uni.nationalRank}</td>
                  <td className="py-1.5 px-2">
                    <div className="flex flex-wrap gap-1">
                      {uni.specialties.map((s, j) => (
                        <span key={j} className="text-xs text-[#ccc] border border-[#333] px-1 font-mono">{s}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  );
}

function SalMini({ label, sal }: { label: string; sal: number }) {
  return (
    <div className="text-center">
      <div className="text-[9px] text-[#ccc] uppercase font-mono">{label}</div>
      <div className="text-xs font-bold text-[#00e676] font-mono">{formatCurrency(sal)}</div>
    </div>
  );
}

function SalBox({ label, sal, entry }: { label: string; sal: number; entry?: number }) {
  return (
    <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
      <div className="text-xs text-[#ccc] uppercase font-mono">{label}</div>
      <div className="text-sm font-bold text-[#00e676] font-mono">{formatCurrency(sal)}</div>
      {entry && <div className="text-xs text-[#ccc] font-mono mt-1">Entrée: {formatCurrency(entry)}</div>}
    </div>
  );
}
