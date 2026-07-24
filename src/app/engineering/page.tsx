'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import type { StateData } from '@/types/state';
import { getAllStates } from '@/lib/hooks/useStates';
import { cn, formatCurrency } from '@/lib/utils';
import { StateFlag } from '@/components/ui/state-flag';

function normalizeSector(raw: string): string {
  const stripped = raw.replace(/\s*\(.*?\)\s*/g, '').trim();
  return stripped;
}

function expandAndNormalize(sectors: string[]): string[] {
  const result: string[] = [];
  for (const s of sectors) {
    const parts = s.split(/\s*&\s*/);
    for (const p of parts) {
      const n = normalizeSector(p);
      if (n) result.push(n);
    }
  }
  return result;
}

function extractAllSectors(states: StateData[]): string[] {
  const set = new Set<string>();
  states.forEach(st =>
    st.economy.engineeringHubs.forEach(h =>
      expandAndNormalize(h.focusSectors).forEach(s => set.add(s))
    )
  );
  return [...set].sort();
}

function extractAllEmployers(states: StateData[]): string[] {
  const e = new Set<string>();
  states.forEach(st => st.economy.engineeringHubs.forEach(h => h.topEmployers.forEach(emp => e.add(emp))));
  return [...e].sort();
}

function hubMatchesSector(hub: StateData['economy']['engineeringHubs'][0], normalizedSector: string): boolean {
  return expandAndNormalize(hub.focusSectors).some(s => s.toLowerCase() === normalizedSector.toLowerCase());
}

interface Match {
  state: StateData;
  hubs: StateData['economy']['engineeringHubs'];
  employers: string[];
  avgSalary: number;
}

export default function EngineeringPage() {
  const states = getAllStates();
  const allSectors = useMemo(() => extractAllSectors(states), [states]);
  const allEmployers = useMemo(() => extractAllEmployers(states), [states]);

  const [selectedSector, setSelectedSector] = useState<string>('');
  const [selectedCompany, setSelectedCompany] = useState<string>('');

  const matches = useMemo(() => {
    return states.map(state => {
      const hubs = state.economy.engineeringHubs.filter(h => {
        if (selectedSector && !hubMatchesSector(h, selectedSector)) return false;
        if (selectedCompany && !h.topEmployers.some(e => e.toLowerCase() === selectedCompany.toLowerCase())) return false;
        return true;
      });
      const employers = [...new Set(state.economy.engineeringHubs.flatMap(h => h.topEmployers))];
      const avgSalary = hubs.length > 0
        ? Math.round(hubs.reduce((a, h) => a + (h.avgGeneralEngineerSalary ?? h.avgMechanicalEngineerSalary), 0) / hubs.length)
        : (state.economy.avgGeneralEngineerSalary ?? 0);
      return { state, hubs, employers, avgSalary } as Match;
    }).filter(m => m.hubs.length > 0 || (!selectedSector && !selectedCompany));
  }, [states, selectedSector, selectedCompany]);

  const companiesWithStates = useMemo(() => {
    const map: Record<string, number> = {};
    states.forEach(st =>
      st.economy.engineeringHubs.forEach(h =>
        h.topEmployers.forEach(e => { map[e] = (map[e] || 0) + 1; })
      )
    );
    return map;
  }, [states]);

  return (
    <div className="flex flex-col gap-5">
      <div className="border-b border-[#1a1a1a] pb-3">
        <h1 className="text-lg font-bold text-[#ddd] font-mono">INGÉNIERIE</h1>
        <p className="text-xs text-[#aaa] font-mono mt-1">
          Recherchez des États par secteur d'activité ou entreprise.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 items-end">
        <div className="min-w-[220px]">
          <div className="text-[10px] text-[#bbb] uppercase font-mono mb-1">Secteur</div>
          <select
            value={selectedSector}
            onChange={e => { setSelectedSector(e.target.value); setSelectedCompany(''); }}
            className="w-full border border-[#1a1a1a] bg-[#0d0d0d] px-3 py-2 text-xs text-[#bbb] font-mono"
          >
            <option value="">Tous les secteurs</option>
            {allSectors.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="min-w-[220px]">
          <div className="text-[10px] text-[#bbb] uppercase font-mono mb-1">Entreprise</div>
          <select
            value={selectedCompany}
            onChange={e => { setSelectedCompany(e.target.value); setSelectedSector(''); }}
            className="w-full border border-[#1a1a1a] bg-[#0d0d0d] px-3 py-2 text-xs text-[#bbb] font-mono"
          >
            <option value="">Toutes les entreprises</option>
            {allEmployers.map(emp => (
              <option key={emp} value={emp}>
                {emp} ({companiesWithStates[emp]} État{companiesWithStates[emp] > 1 ? 's' : ''})
              </option>
            ))}
          </select>
        </div>

        {(selectedSector || selectedCompany) && (
          <button
            onClick={() => { setSelectedSector(''); setSelectedCompany(''); }}
            className="text-[11px] text-[#2979ff] font-mono hover:underline"
          >
            Réinitialiser
          </button>
        )}
      </div>

      <div className="text-xs text-[#888] font-mono">
        {matches.length} État{matches.length > 1 ? 's' : ''}
        {selectedSector && <> — Secteur : <span className="text-[#00e676]">{selectedSector}</span></>}
        {selectedCompany && <> — Entreprise : <span className="text-[#00e676]">{selectedCompany}</span></>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {matches.sort((a, b) => b.avgSalary - a.avgSalary).map(({ state, hubs, employers, avgSalary }) => (
          <Link key={state.id} href={`/states/${state.slug}`} className="group block">
            <div className="border border-[#1a1a1a] bg-[#0a0a0a] p-4 hover:border-[#00e676]/30 transition-all">
              <div className="flex items-center justify-between mb-2 border-b border-[#1a1a1a] pb-2">
                <div className="flex items-center gap-2">
                  <StateFlag stateId={state.id} />
                  <span className="text-sm font-bold text-[#ddd] group-hover:text-[#00e676] transition-colors">{state.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-xs font-bold text-[#00e676] font-mono">{formatCurrency(avgSalary)}</div>
                  <div className="text-[9px] text-[#888] font-mono">salaire moyen ingé.</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <div className="text-[9px] text-[#888] uppercase font-mono mb-1.5 tracking-wider">
                    Pôles {selectedSector ? `(${hubs.length} correspondants)` : `(${state.economy.engineeringHubs.length})`}
                  </div>
                  {hubs.filter(h => !selectedSector || hubMatchesSector(h, selectedSector)).map((h, i) => (
                    <div key={i} className="text-[10px] text-[#bbb] font-mono mb-1">
                      <span className="text-[#00e676]">■</span> {h.cityRegion}
                    </div>
                  ))}
                  {!selectedSector && state.economy.engineeringHubs.map((h, i) => (
                    <div key={i} className="text-[10px] text-[#bbb] font-mono mb-1">
                      <span className="text-[#2979ff]">■</span> {h.cityRegion}
                    </div>
                  ))}
                </div>

                <div>
                  <div className="text-[9px] text-[#888] uppercase font-mono mb-1.5 tracking-wider">Secteurs</div>
                  <div className="flex flex-wrap gap-1">
                    {[...new Set(
                      (selectedSector ? hubs : state.economy.engineeringHubs).flatMap(h => expandAndNormalize(h.focusSectors))
                    )].map((s, i) => (
                      <span key={i} className={cn(
                        'text-[9px] px-1.5 py-0.5 border font-mono',
                        s === selectedSector
                          ? 'border-[#00e676]/50 text-[#00e676] bg-[#00e676]/5'
                          : 'border-[#333] text-[#bbb] bg-[#0d0d0d]'
                      )}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {selectedCompany && (
                <div className="mt-2 pt-2 border-t border-[#1a1a1a] flex flex-wrap gap-1.5">
                  {state.economy.engineeringHubs.filter(h => h.topEmployers.some(e => e.toLowerCase() === selectedCompany.toLowerCase())).map((h, i) => (
                    <span key={i} className="text-[10px] text-[#00e676] border border-[#00e676]/30 bg-[#00e676]/5 px-1.5 py-0.5 font-mono">
                      {selectedCompany} → {h.cityRegion}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-2 flex flex-wrap gap-1.5">
                {employers.slice(0, 5).map((emp, i) => (
                  <span key={i} className={cn(
                    'text-[9px] px-1.5 py-0.5 font-mono',
                    selectedCompany && emp.toLowerCase().includes(selectedCompany.toLowerCase())
                      ? 'text-[#00e676] border border-[#00e676]/50 bg-[#00e676]/5 font-bold'
                      : 'text-[#888] bg-[#0d0d0d]'
                  )}>
                    {emp}
                  </span>
                ))}
                {employers.length > 5 && (
                  <span className="text-[9px] text-[#555] font-mono">+{employers.length - 5}</span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
