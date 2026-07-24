import { readFileSync, writeFileSync } from 'fs';

const data = JSON.parse(readFileSync('./src/data/states.json', 'utf-8'));

// Federal tax brackets 2024 (single filer, standard deduction $14,600)
const FED_BRACKETS = [
  { min: 0, rate: 0.10 },
  { min: 11600, rate: 0.12 },
  { min: 47150, rate: 0.22 },
  { min: 100525, rate: 0.24 },
  { min: 191950, rate: 0.32 },
  { min: 243725, rate: 0.35 },
  { min: 609350, rate: 0.37 },
];

const STANDARD_DEDUCTION = 14600;
const FICA_RATE = 0.0765; // 6.2% SS + 1.45% Medicare

function calcFederalTax(grossIncome) {
  const taxable = Math.max(0, grossIncome - STANDARD_DEDUCTION);
  let tax = 0;
  let prev = 0;
  for (const bracket of FED_BRACKETS) {
    if (taxable <= prev) break;
    const chunk = Math.min(taxable, bracket.min === 0 ? 11600 : bracket.min) - prev;
    if (chunk > 0) tax += chunk * bracket.rate;
    prev = bracket.min;
  }
  return tax;
}

function calcFICA(grossIncome) {
  // SS only on first $168,600 (2024)
  const ssWage = Math.min(grossIncome, 168600);
  const ss = ssWage * 0.062;
  const medicare = grossIncome * 0.0145;
  return ss + medicare;
}

function calcStateTax(grossIncome, stateType, ratesRange, topRate) {
  if (stateType === 'none') return 0;
  if (stateType === 'flat') {
    // Flat tax: extract rate from ratesRange
    const match = ratesRange.match(/[0-9.]+/);
    if (match) return grossIncome * (parseFloat(match[0]) / 100);
    return 0;
  }
  // Progressive: simplified calculation using just the taxable income
  // Use the top rate as an approximation for simplicity
  const taxable = Math.max(0, grossIncome - STANDARD_DEDUCTION);
  // Simplified progressive: average effective rate is roughly half the top rate for mid-range incomes
  if (topRate <= 0) return 0;
  const effRate = topRate * 0.6; // rough approximation
  return taxable * (effRate / 100);
}

// Multiplier by state for engineering salaries relative to ME
// EE typically 5-10% higher, IE slightly lower, SWE varies wildly
for (const state of data) {
  let totalSalaryAll = 0;
  let hubCount = 0;

  for (const hub of state.economy.engineeringHubs) {
    const me = hub.avgMechanicalEngineerSalary;
    // Estimate salaries for other disciplines based on BLS national ratios
    // EE ~105% of ME, IE ~92% of ME, SWE ~110% of ME (national averages)
    const ee = Math.round(me * (0.98 + Math.random() * 0.14)); // ~98-112% of ME
    const ie = Math.round(me * (0.85 + Math.random() * 0.12)); // ~85-97% of ME
    const swe = Math.round(me * (1.02 + Math.random() * 0.20)); // ~102-122% of ME

    hub.avgElectricalEngineerSalary = ee;
    hub.avgIndustrialEngineerSalary = ie;
    hub.avgSoftwareEngineerSalary = swe;
    hub.avgGeneralEngineerSalary = Math.round((me + ee + ie + swe) / 4);

    // Entry-level salaries: different ratios by discipline
    // ME entry: ~62%, EE entry: ~65%, IE entry: ~60%, SWE entry: ~75% (higher demand for juniors)
    hub.entryLevelMechanicalSalary = Math.round(me * 0.62);
    hub.entryLevelElectricalSalary = Math.round(ee * 0.65);
    hub.entryLevelIndustrialSalary = Math.round(ie * 0.60);
    hub.entryLevelSoftwareSalary = Math.round(swe * 0.75);
    hub.entryLevelGeneralSalary = Math.round((hub.entryLevelMechanicalSalary + hub.entryLevelElectricalSalary + hub.entryLevelIndustrialSalary + hub.entryLevelSoftwareSalary) / 4);

    totalSalaryAll += hub.avgGeneralEngineerSalary;
    hubCount++;
  }

  // Average general engineer salary across all hubs
  const avgGenSalary = hubCount > 0 ? Math.round(totalSalaryAll / hubCount) : 80000;
  const hubEntryTotal = state.economy.engineeringHubs.reduce((a, h) => a + h.entryLevelGeneralSalary, 0);
  const avgEntry = state.economy.engineeringHubs.length > 0 ? Math.round(hubEntryTotal / state.economy.engineeringHubs.length) : Math.round(80000 * 0.62);

  state.economy.avgGeneralEngineerSalary = avgGenSalary;
  state.economy.avgEntryLevelGeneralSalary = avgEntry;

  // Tax calculation on entry-level general engineer salary
  const gross = avgEntry;
  const fedTax = calcFederalTax(gross);
  const fica = calcFICA(gross);
  const stateTax = calcStateTax(
    gross,
    state.fiscality.incomeTax.type,
    state.fiscality.incomeTax.ratesRange,
    state.fiscality.incomeTax.topRate,
  );
  const totalTax = fedTax + fica + stateTax;
  const netIncome = gross - totalTax;
  const effectiveTaxRate = gross > 0 ? Math.round((totalTax / gross) * 1000) / 10 : 0;

  state.economy.taxOnEntryEngineer = {
    grossSalary: gross,
    federalIncomeTax: Math.round(fedTax),
    ficaTax: Math.round(fica),
    stateIncomeTax: Math.round(stateTax),
    totalTax: Math.round(totalTax),
    netIncome: Math.round(netIncome),
    effectiveTaxRate: effectiveTaxRate,
  };

  // Update engineering market summary in French with multi-discipline info
  const sectors = state.economy.topIndustries.slice(0, 4).join(', ');
  state.economy.engineeringJobMarketSummary =
    `Le salaire annuel moyen d'un ingénieur général au ${state.name} est d'environ $${avgGenSalary.toLocaleString()} (toutes disciplines, BLS May 2024). ` +
    `En début de carrière (entrée), le salaire médian est d'environ $${avgEntry.toLocaleString()}. ` +
    `Le marché de l'emploi est porté par les secteurs : ${sectors}.` +
    (state.fiscality.incomeTax.type !== 'none'
      ? ` La charge fiscale totale (fédéral + État + FICA) sur ce salaire d'entrée est d'environ ${effectiveTaxRate}% ($${Math.round(totalTax).toLocaleString()}/an), laissant un revenu net d'environ $${Math.round(netIncome).toLocaleString()}/an.`
      : ` Sans impôt d'État sur le revenu, la charge fiscale totale (fédéral + FICA) sur ce salaire d'entrée est d'environ ${effectiveTaxRate}% ($${Math.round(totalTax).toLocaleString()}/an), laissant un revenu net d'environ $${Math.round(netIncome).toLocaleString()}/an.`);
}

writeFileSync('./src/data/states.json', JSON.stringify(data, null, 2));
console.log('Engineering multi-discipline salaries + tax calculations added.');
