'use client';

import type { FilterOptions } from '@/types/state';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  className?: string;
}

export function FilterBar({ filters, onFiltersChange, className }: FilterBarProps) {
  return (
    <div className={cn('flex flex-wrap gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4', className)}>
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.noIncomeTax ?? false}
          onChange={(e) => onFiltersChange({ ...filters, noIncomeTax: e.target.checked })}
          className="rounded border-slate-600 bg-slate-800 text-blue-600 focus:ring-blue-500"
        />
        <span className="text-sm text-slate-300">Sans impôt sur le revenu</span>
      </label>

      <label className="flex items-center gap-2 cursor-pointer">
        <span className="text-xs text-slate-400 whitespace-nowrap">Lois armes ≥</span>
        <select
          value={filters.minGunGrade ?? ''}
          onChange={(e) => onFiltersChange({ ...filters, minGunGrade: (e.target.value || undefined) as any })}
          className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-slate-200"
        >
          <option value="">Tous</option>
          <option value="A+">A+</option>
          <option value="A">A</option>
          <option value="B">B</option>
        </select>
      </label>

      <label className="flex items-center gap-2 cursor-pointer">
        <span className="text-xs text-slate-400 whitespace-nowrap">Coût vie max</span>
        <input
          type="number"
          value={filters.maxCostOfLiving ?? ''}
          onChange={(e) => onFiltersChange({ ...filters, maxCostOfLiving: e.target.value ? Number(e.target.value) : undefined })}
          placeholder="200"
          className="w-20 rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-slate-200"
        />
      </label>

      <label className="flex items-center gap-2 cursor-pointer">
        <span className="text-xs text-slate-400 whitespace-nowrap">Political</span>
        <select
          value={filters.politicalLean?.[0] ?? ''}
          onChange={(e) => onFiltersChange({ ...filters, politicalLean: e.target.value ? [e.target.value] : undefined })}
          className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-xs text-slate-200"
        >
          <option value="">Tous</option>
          <option value="Strongly Republican">Rép. fort</option>
          <option value="Leaning Republican">Rép. modéré</option>
          <option value="Swing">Swing</option>
        </select>
      </label>

      {(filters.noIncomeTax || filters.minGunGrade || filters.maxCostOfLiving || filters.politicalLean) && (
        <button
          onClick={() => onFiltersChange({})}
          className="text-xs text-blue-400 hover:text-blue-300 underline"
        >
          Réinitialiser
        </button>
      )}
    </div>
  );
}
