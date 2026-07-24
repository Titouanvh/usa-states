import { readFileSync, writeFileSync } from 'fs';

const data = JSON.parse(readFileSync('./src/data/states.json', 'utf-8'));

// BLS 25th percentile ratios (more realistic for "entry-level with degree")
// ME: ~72%, EE: ~75%, IE: ~68%, SWE: ~82%
for (const state of data) {
  let totalEntry = 0;
  let hubCount = 0;

  for (const hub of state.economy.engineeringHubs) {
    const me = hub.avgMechanicalEngineerSalary;
    const ee = hub.avgElectricalEngineerSalary ?? Math.round(me * 1.05);
    const ie = hub.avgIndustrialEngineerSalary ?? Math.round(me * 0.92);
    const swe = hub.avgSoftwareEngineerSalary ?? Math.round(me * 1.10);

    // Fix entry-level ratios to 25th percentile levels
    hub.entryLevelMechanicalSalary = Math.round(me * 0.72);
    hub.entryLevelElectricalSalary = Math.round(ee * 0.75);
    hub.entryLevelIndustrialSalary = Math.round(ie * 0.68);
    hub.entryLevelSoftwareSalary = Math.round(swe * 0.82);
    hub.entryLevelGeneralSalary = Math.round((hub.entryLevelMechanicalSalary + hub.entryLevelElectricalSalary + hub.entryLevelIndustrialSalary + hub.entryLevelSoftwareSalary) / 4);

    totalEntry += hub.entryLevelGeneralSalary;
    hubCount++;
  }

  const avgEntry = hubCount > 0 ? Math.round(totalEntry / hubCount) : Math.round(80000 * 0.72);
  state.economy.avgEntryLevelGeneralSalary = avgEntry;

  // Recalculate tax on entry-level with new salary
  const gross = avgEntry;
  const STANDARD_DEDUCTION = 14600;
  const FED_BRACKETS = [
    { min: 0, rate: 0.10 }, { min: 11600, rate: 0.12 }, { min: 47150, rate: 0.22 },
    { min: 100525, rate: 0.24 }, { min: 191950, rate: 0.32 }, { min: 243725, rate: 0.35 },
    { min: 609350, rate: 0.37 },
  ];

  function calcFed(gross) {
    const taxable = Math.max(0, gross - STANDARD_DEDUCTION);
    let tax = 0, prev = 0;
    for (const b of FED_BRACKETS) {
      if (taxable <= prev) break;
      const chunk = Math.min(taxable, b.min || 11600) - prev;
      if (chunk > 0) tax += chunk * b.rate;
      prev = b.min;
    }
    return tax;
  }

  const fedTax = calcFed(gross);
  const ssWage = Math.min(gross, 168600);
  const fica = (ssWage * 0.062) + (gross * 0.0145);
  const stateTax = (() => {
    if (state.fiscality.incomeTax.type === 'none') return 0;
    const match = state.fiscality.incomeTax.ratesRange.match(/[0-9.]+/);
    if (state.fiscality.incomeTax.type === 'flat' && match) {
      return gross * (parseFloat(match[0]) / 100);
    }
    if (state.fiscality.incomeTax.topRate > 0) {
      const effRate = state.fiscality.incomeTax.topRate * 0.6;
      return Math.max(0, gross - STANDARD_DEDUCTION) * (effRate / 100);
    }
    return 0;
  })();

  const totalTax = Math.round(fedTax + fica + stateTax);
  const netIncome = gross - totalTax;
  const effectiveTaxRate = gross > 0 ? Math.round((totalTax / gross) * 1000) / 10 : 0;

  state.economy.taxOnEntryEngineer = {
    grossSalary: gross,
    federalIncomeTax: Math.round(fedTax),
    ficaTax: Math.round(fica),
    stateIncomeTax: Math.round(stateTax),
    totalTax,
    netIncome: Math.round(netIncome),
    effectiveTaxRate,
  };

  // Update engineering market summary
  const sectors = state.economy.topIndustries.slice(0, 4).join(', ');
  const genSal = state.economy.avgGeneralEngineerSalary ?? 95000;
  state.economy.engineeringJobMarketSummary =
    `Salaire annuel moyen d'un ingénieur général au ${state.name} : $${genSal.toLocaleString()} (toutes disciplines, BLS 2024). ` +
    `En début de carrière (25e percentile) : $${avgEntry.toLocaleString()}/an. ` +
    `Marché porté par : ${sectors}.` +
    (state.fiscality.incomeTax.type !== 'none'
      ? ` Charge fiscale totale (fédéral + État + FICA) : ${effectiveTaxRate}% ($${totalTax.toLocaleString()}/an), net : $${netIncome.toLocaleString()}/an.`
      : ` Sans impôt d'État, charge fiscale totale : ${effectiveTaxRate}% ($${totalTax.toLocaleString()}/an), net : $${netIncome.toLocaleString()}/an.`);
}

writeFileSync('./src/data/states.json', JSON.stringify(data, null, 2));
console.log('Entry-level salaries fixed to 25th percentile ratios.');
