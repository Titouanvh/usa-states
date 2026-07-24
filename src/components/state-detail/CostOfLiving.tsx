'use client';

import type { StateData } from '@/types/state';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface CostOfLivingProps {
  state: StateData;
}

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="border border-[#1a1a1a] bg-[#0a0a0a]">
      <div className="border-b border-[#1a1a1a] bg-[#0d0d0d] px-4 py-2">
        <span className="text-xs font-bold text-[#ffab00] font-mono tracking-wider">{title}</span>
        {subtitle && <span className="text-xs text-[#ccc] ml-3 font-mono">{subtitle}</span>}
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function CBox({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
      <div className="text-xs text-[#ccc] uppercase font-mono">{label}</div>
      <div className={cn('text-sm font-bold font-mono mt-0.5', color ?? 'text-[#ddd]')}>{value}</div>
    </div>
  );
}

export function CostOfLiving({ state }: CostOfLivingProps) {
  const c = state.costOfLiving;
  const fuel = c.fuel;
  const foodIdx = c.foodCostIndex;
  const elec = c.electricityCentsPerKwh;

  return (
    <div className="flex flex-col gap-4">
      <Section title="COÛT DE LA VIE" subtitle={`Moy. US = 100 · Indice: ${c.overallIndex}`}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          <CBox label="Indice général" value={c.overallIndex.toFixed(1)} color={c.overallIndex > 120 ? 'text-[#ff1744]' : c.overallIndex < 95 ? 'text-[#00e676]' : 'text-[#ddd]'} />
          <CBox label="Indice logement" value={c.housingIndex.toFixed(1)} color={c.housingIndex > 130 ? 'text-[#ff1744]' : c.housingIndex < 95 ? 'text-[#00e676]' : 'text-[#ddd]'} />
          <CBox label="Prix médian maison" value={formatCurrency(c.medianHomePrice)} />
          <CBox label="Loyer médian" value={formatCurrency(c.medianRent)} />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {fuel && (
            <>
              <CBox label="Essence ($/L)" value={`${fuel.regularGasPerLiter.toFixed(2)}$`} />
              <CBox label="Diesel ($/L)" value={`${fuel.dieselPerLiter.toFixed(2)}$`} />
            </>
          )}
          {elec != null && (
            <CBox label="Électricité" value={`${elec}¢/kWh`} color={elec > 20 ? 'text-[#ff1744]' : elec < 12 ? 'text-[#00e676]' : 'text-[#ddd]'} />
          )}
          {foodIdx != null && (
            <CBox label="Alimentation" value={`indice ${foodIdx}`} color={foodIdx > 110 ? 'text-[#ff1744]' : foodIdx < 95 ? 'text-[#00e676]' : 'text-[#ddd]'} />
          )}
        </div>

        <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
          <div className="text-xs text-[#ccc] uppercase font-mono mb-2">Comparaison (moy. US = 100)</div>
          <BarRow label="Coût général" value={c.overallIndex} />
          <BarRow label="Logement" value={c.housingIndex} />
          <BarRow label="Énergie" value={elec ? (elec / 16) * 100 : 100} />
          <BarRow label="Alimentation" value={foodIdx ?? 100} />
        </div>
      </Section>

      <Section title="RÉSUMÉ">
        <p className="text-xs text-[#ccc] font-mono leading-relaxed">{c.colSummary}</p>
      </Section>
    </div>
  );
}

function BarRow({ label, value }: { label: string; value: number }) {
  const pct = Math.min((value / 200) * 100, 100);
  return (
    <div className="flex items-center gap-2 mb-1.5 last:mb-0">
      <span className="text-xs text-[#ccc] w-20 font-mono">{label}</span>
      <div className="flex-1 h-1.5 bg-[#1a1a1a]">
        <div className={cn('h-full', value > 110 ? 'bg-[#ff1744]' : value < 90 ? 'bg-[#00e676]' : 'bg-[#2979ff]')}
          style={{ width: `${pct}%` }} />
      </div>
      <span className={cn('text-xs w-8 text-right font-mono', value > 110 ? 'text-[#ff1744]' : value < 90 ? 'text-[#00e676]' : 'text-[#ccc]')}>
        {value.toFixed(0)}
      </span>
    </div>
  );
}
