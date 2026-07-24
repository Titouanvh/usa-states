'use client';

import type { StateData } from '@/types/state';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface FiscalAnalysisProps {
  state: StateData;
}

function TaxBadge({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="border border-[#1a1a1a] bg-[#0a0a0a] px-3 py-2">
      <div className="text-xs text-[#ccc] uppercase tracking-wider font-mono">{label}</div>
      <div className={cn('text-sm font-bold font-mono mt-0.5', color)}>{value}</div>
    </div>
  );
}

function ExpenseBox({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-2 flex items-center justify-between">
      <span className="text-xs text-[#ccc] font-mono">{label}</span>
      <span className={cn('text-xs font-bold font-mono', color)}>{value}$</span>
    </div>
  );
}

export function FiscalAnalysis({ state }: FiscalAnalysisProps) {
  const { fiscality } = state;
  const tax = state.economy.taxOnEntryEngineer;

  return (
    <div className="flex flex-col gap-4">
      <div className="border border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="border-b border-[#1a1a1a] bg-[#0d0d0d] px-4 py-2">
          <span className="text-xs font-bold text-[#2979ff] font-mono tracking-wider">STRUCTURE FISCALE</span>
          <span className="text-xs text-[#ccc] ml-3 font-mono">Rang #{fiscality.overallTaxBurdenRank}/50</span>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            <TaxBadge
              label="Impôt sur le revenu"
              value={fiscality.incomeTax.type === 'none' ? '0,0%' : fiscality.incomeTax.ratesRange}
              color={fiscality.incomeTax.type === 'none' ? 'text-[#00e676]' : fiscality.incomeTax.topRate > 7 ? 'text-[#ff1744]' : 'text-[#ffab00]'}
            />
            <TaxBadge
              label="Taxe de vente cumulée"
              value={`${fiscality.salesTax.avgCombinedRate}%`}
              color={fiscality.salesTax.avgCombinedRate < 6 ? 'text-[#00e676]' : fiscality.salesTax.avgCombinedRate > 8 ? 'text-[#ff1744]' : 'text-[#ffab00]'}
            />
            <TaxBadge
              label="Taxe foncière effective"
              value={`${fiscality.propertyTax.effectiveRate}%`}
              color={fiscality.propertyTax.effectiveRate < 0.8 ? 'text-[#00e676]' : fiscality.propertyTax.effectiveRate > 1.5 ? 'text-[#ff1744]' : 'text-[#ffab00]'}
            />
            <TaxBadge
              label="Impôt sur les sociétés"
              value={`${fiscality.corporateTaxRate}%`}
              color={fiscality.corporateTaxRate < 3 ? 'text-[#00e676]' : fiscality.corporateTaxRate > 7 ? 'text-[#ff1744]' : 'text-[#ffab00]'}
            />
          </div>
          <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3 mb-3">
            <div className="text-xs text-[#ccc] uppercase font-mono mb-0.5">Impôt sur le revenu — Détails</div>
            <p className="text-xs text-[#ccc] font-mono">{fiscality.incomeTax.details}</p>
          </div>
          <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
            <div className="text-xs text-[#ccc] uppercase font-mono mb-0.5">Taxe de vente — Détails</div>
            <p className="text-xs text-[#ccc] font-mono">{fiscality.salesTax.details}</p>
          </div>
        </div>
      </div>

      {tax && (
        <div className="border border-[#1a1a1a] bg-[#0a0a0a]">
          <div className="border-b border-[#1a1a1a] bg-[#0d0d0d] px-4 py-2">
            <span className="text-xs font-bold text-[#ffab00] font-mono tracking-wider">CHARGE FISCALE TOTALE</span>
            <span className="text-xs text-[#ccc] ml-3 font-mono">Simulation sur salaire entrée ingé. : {formatCurrency(tax.grossSalary)}/an</span>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-5 gap-3 mb-4">
              <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3 text-center">
                <div className="text-xs text-[#ccc] uppercase font-mono">Brut</div>
                <div className="text-sm font-bold text-[#ddd] font-mono">{formatCurrency(tax.grossSalary)}</div>
              </div>
              <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3 text-center">
                <div className="text-xs text-[#ccc] uppercase font-mono">− Fédéral</div>
                <div className="text-sm font-bold text-[#ff1744] font-mono">{formatCurrency(tax.federalIncomeTax)}</div>
              </div>
              <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3 text-center">
                <div className="text-xs text-[#ccc] uppercase font-mono">− FICA</div>
                <div className="text-sm font-bold text-[#ffab00] font-mono">{formatCurrency(tax.ficaTax)}</div>
              </div>
              <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3 text-center">
                <div className="text-xs text-[#ccc] uppercase font-mono">− État</div>
                <div className="text-sm font-bold text-[#ff8a80] font-mono">{formatCurrency(tax.stateIncomeTax)}</div>
              </div>
              <div className="border border-[#00e676]/20 bg-[#00e676]/5 p-3 text-center">
                <div className="text-xs text-[#00e676] uppercase font-mono">= Net</div>
                <div className="text-sm font-bold text-[#00e676] font-mono">{formatCurrency(tax.netIncome)}</div>
              </div>
            </div>
            <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#ccc] font-mono">Taux effectif total</span>
                  <div className="text-xs text-[#ccc] font-mono">Plus bas = mieux</div>
                </div>
                <span className={cn('text-xl font-bold font-mono', {
                  'text-[#00e676]': tax.effectiveTaxRate < 20,
                  'text-[#ffab00]': tax.effectiveTaxRate >= 20 && tax.effectiveTaxRate < 30,
                  'text-[#ff1744]': tax.effectiveTaxRate >= 30,
                })}>{tax.effectiveTaxRate}%</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {state.monthlyBudget && (
        <div className="border border-[#1a1a1a] bg-[#0a0a0a]">
          <div className="border-b border-[#1a1a1a] bg-[#0d0d0d] px-4 py-2">
            <span className="text-xs font-bold text-[#00e5ff] font-mono tracking-wider">BUDGET MENSUEL ESTIMÉ</span>
            <span className="text-xs text-[#ccc] ml-3 font-mono">Salaire entrée ingé. après impôt</span>
          </div>
          <div className="p-4">
            <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3 mb-4 flex items-center justify-between">
              <span className="text-xs text-[#ccc] font-mono">Revenu net mensuel</span>
              <span className="text-lg font-bold text-[#00e676] font-mono">{formatCurrency(state.monthlyBudget.netMonthlyIncome)}</span>
            </div>

            <div className="text-xs text-[#ccc] uppercase font-mono mb-2 tracking-wider">Dépenses mensuelles</div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
              <ExpenseBox label="Loyer" value={state.monthlyBudget.rent} color="text-[#ffab00]" />
              <ExpenseBox label="Internet" value={state.monthlyBudget.internet} color="text-[#ccc]" />
              <ExpenseBox label="Abonnement gym" value={state.monthlyBudget.gym} color="text-[#ccc]" />
              <ExpenseBox label="Courses alimentaires" value={state.monthlyBudget.groceries} color="text-[#ccc]" />
              <ExpenseBox label="Transport (bus/métro)" value={state.monthlyBudget.transport} color="text-[#ccc]" />
              <ExpenseBox label="Électricité" value={state.monthlyBudget.electricity} color="text-[#ccc]" />
            </div>

            <div className="border border-[#1a1a1a] bg-[#0d0d0d] p-3 mb-3 flex items-center justify-between">
              <span className="text-xs text-[#ccc] font-mono">Total dépenses</span>
              <span className="text-base font-bold text-[#ff1744] font-mono">{formatCurrency(state.monthlyBudget.totalExpenses)}</span>
            </div>

            <div className={`border p-3 flex items-center justify-between ${
              state.monthlyBudget.remaining > 0
                ? 'border-[#00e676]/20 bg-[#00e676]/5'
                : 'border-[#ff1744]/20 bg-[#ff1744]/5'
            }`}>
              <div>
                <span className="text-xs font-mono">Reste à vivre</span>
                <div className="text-xs text-[#ccc] font-mono">{state.monthlyBudget.remainingPercent}% du revenu net</div>
              </div>
              <span className={`text-lg font-bold font-mono ${
                state.monthlyBudget.remaining > 0 ? 'text-[#00e676]' : 'text-[#ff1744]'
              }`}>
                {state.monthlyBudget.remaining > 0 ? '+' : ''}{formatCurrency(state.monthlyBudget.remaining)}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="border border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="border-b border-[#1a1a1a] bg-[#0d0d0d] px-4 py-2">
          <span className="text-xs font-bold text-[#ccc] font-mono tracking-wider">RÉSUMÉ FISCAL</span>
        </div>
        <div className="p-4">
          <p className="text-xs text-[#ccc] font-mono leading-relaxed">{fiscality.fiscalSummary}</p>
        </div>
      </div>
    </div>
  );
}
