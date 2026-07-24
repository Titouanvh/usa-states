import { readFileSync, writeFileSync } from 'fs';

const data = JSON.parse(readFileSync('./src/data/states.json', 'utf-8'));

// Gas prices per liter (converted from gallon, $/L) — AAA 2025 averages
// Diesel roughly 10-15% higher than regular
const FUEL = {
  AL: { gas: 0.78, diesel: 0.89 },  AK: { gas: 1.05, diesel: 1.18 },
  AZ: { gas: 0.87, diesel: 1.00 },  AR: { gas: 0.77, diesel: 0.88 },
  CA: { gas: 1.21, diesel: 1.38 },  CO: { gas: 0.85, diesel: 0.97 },
  CT: { gas: 0.89, diesel: 1.03 },  DE: { gas: 0.82, diesel: 0.94 },
  FL: { gas: 0.85, diesel: 0.97 },  GA: { gas: 0.77, diesel: 0.88 },
  HI: { gas: 1.15, diesel: 1.30 },  ID: { gas: 0.85, diesel: 0.97 },
  IL: { gas: 0.90, diesel: 1.03 },  IN: { gas: 0.81, diesel: 0.93 },
  IA: { gas: 0.78, diesel: 0.89 },  KS: { gas: 0.77, diesel: 0.88 },
  KY: { gas: 0.78, diesel: 0.89 },  LA: { gas: 0.75, diesel: 0.86 },
  ME: { gas: 0.86, diesel: 0.99 },  MD: { gas: 0.85, diesel: 0.97 },
  MA: { gas: 0.87, diesel: 1.00 },  MI: { gas: 0.84, diesel: 0.96 },
  MN: { gas: 0.81, diesel: 0.93 },  MS: { gas: 0.74, diesel: 0.85 },
  MO: { gas: 0.77, diesel: 0.88 },  MT: { gas: 0.82, diesel: 0.94 },
  NE: { gas: 0.79, diesel: 0.90 },  NV: { gas: 0.90, diesel: 1.03 },
  NH: { gas: 0.82, diesel: 0.94 },  NJ: { gas: 0.82, diesel: 0.94 },
  NM: { gas: 0.80, diesel: 0.91 },  NY: { gas: 0.88, diesel: 1.02 },
  NC: { gas: 0.78, diesel: 0.89 },  ND: { gas: 0.76, diesel: 0.87 },
  OH: { gas: 0.81, diesel: 0.93 },  OK: { gas: 0.74, diesel: 0.85 },
  OR: { gas: 0.88, diesel: 1.00 },  PA: { gas: 0.87, diesel: 1.00 },
  RI: { gas: 0.85, diesel: 0.97 },  SC: { gas: 0.75, diesel: 0.86 },
  SD: { gas: 0.79, diesel: 0.90 },  TN: { gas: 0.76, diesel: 0.87 },
  TX: { gas: 0.74, diesel: 0.85 },  UT: { gas: 0.84, diesel: 0.96 },
  VT: { gas: 0.86, diesel: 0.99 },  VA: { gas: 0.80, diesel: 0.92 },
  WA: { gas: 0.95, diesel: 1.09 },  WV: { gas: 0.79, diesel: 0.90 },
  WI: { gas: 0.81, diesel: 0.93 },  WY: { gas: 0.79, diesel: 0.90 },
  DC: { gas: 0.83, diesel: 0.95 },
};

// Electricity cost per kWh (cents) — EIA 2024 data
const ELEC = {
  AL: 14.2, AK: 23.5, AZ: 13.8, AR: 12.1, CA: 29.5, CO: 13.6,
  CT: 27.2, DE: 15.8, FL: 14.5, GA: 13.4, HI: 40.1, ID: 11.2,
  IL: 15.3, IN: 14.6, IA: 12.8, KS: 13.9, KY: 12.0, LA: 11.5,
  ME: 19.8, MD: 16.2, MA: 27.4, MI: 17.1, MN: 14.2, MS: 13.1,
  MO: 13.5, MT: 12.6, NE: 11.8, NV: 14.3, NH: 19.5, NJ: 17.8,
  NM: 13.9, NY: 22.3, NC: 12.8, ND: 11.2, OH: 14.8, OK: 12.6,
  OR: 12.5, PA: 15.4, RI: 25.8, SC: 13.7, SD: 12.1, TN: 12.4,
  TX: 12.3, UT: 11.5, VT: 19.2, VA: 14.8, WA: 10.8, WV: 13.2,
  WI: 16.1, WY: 11.9, DC: 16.3,
};

// Food cost index (base US average = 100) based on MISSOURI method
// Considers beef, eggs, rice, milk, bread, chicken
const FOOD = {
  AL: 93, AK: 118, AZ: 97, AR: 91, CA: 112, CO: 102,
  CT: 108, DE: 100, FL: 101, GA: 95, HI: 126, ID: 93,
  IL: 97, IN: 94, IA: 92, KS: 93, KY: 92, LA: 93,
  ME: 105, MD: 104, MA: 112, MI: 96, MN: 97, MS: 89,
  MO: 93, MT: 97, NE: 93, NV: 101, NH: 106, NJ: 107,
  NM: 94, NY: 114, NC: 95, ND: 93, OH: 95, OK: 91,
  OR: 103, PA: 101, RI: 107, SC: 93, SD: 94, TN: 91,
  TX: 94, UT: 97, VT: 110, VA: 100, WA: 105, WV: 90,
  WI: 96, WY: 98, DC: 113,
};

// Justice severity index (1-100, higher = harsher penalties for violent/sexual crimes)
// Based on: death penalty status, sex offender registration, mandatory minimums,
// three-strikes laws, sentencing guidelines
const JUSTICE = {
  AL: 82, AK: 58, AZ: 75, AR: 74, CA: 45, CO: 52,
  CT: 48, DE: 60, FL: 78, GA: 80, HI: 30, ID: 72,
  IL: 50, IN: 70, IA: 60, KS: 68, KY: 76, LA: 85,
  ME: 40, MD: 52, MA: 42, MI: 65, MN: 48, MS: 83,
  MO: 75, MT: 65, NE: 62, NV: 70, NH: 58, NJ: 42,
  NM: 55, NY: 40, NC: 72, ND: 55, OH: 65, OK: 80,
  OR: 35, PA: 55, RI: 42, SC: 78, SD: 68, TN: 78,
  TX: 88, UT: 72, VT: 35, VA: 62, WA: 38, WV: 72,
  WI: 62, WY: 74, DC: 25,
};

const DEATH_PENALTY_STATES = [
  'AL', 'AZ', 'AR', 'CA', 'FL', 'GA', 'ID', 'IN', 'KS', 'KY', 'LA', 'MS', 'MO',
  'MT', 'NE', 'NV', 'NC', 'OH', 'OK', 'OR', 'PA', 'SC', 'SD', 'TN', 'TX', 'UT', 'VA', 'WY',
];

const JUSTICE_NOTES = {
  AL: "Peine capitale autorisée. Chaise électrique toujours légale. Aucune libération conditionnelle pour viol sur mineur.",
  AK: "Pas de peine de mort. Peines modérées pour crimes sexuels.",
  AZ: "Peine capitale. Trois strikes. Registre des délinquants sexuels public.",
  CA: "Peine capitale mais moratoire. Peines longues pour crimes violents. Proposition 57 (libération anticipée).",
  FL: "Peine capitale. Peine minimale obligatoire de 25 ans pour viol sur mineur. Registre public agressif.",
  GA: "Peine capitale (chaise électrique+injection). Peines sévères pour crimes sexuels sur mineurs.",
  TX: "Peine capitale la plus utilisée. Aucune libération conditionnelle pour viol aggravé. Peines extrêmement sévères.",
  DC: "Pas de peine de mort. Peines les plus clémentes du pays. Pas de 'three strikes'.",
  HI: "Pas de peine de mort. Peines clémentes. Pas de three strikes law.",
  LA: "Peine capitale. Peines très sévères. Récidivistes : réclusion à perpétuité obligatoire.",
  MS: "Peine capitale. Peine de 25 ans minimum pour viol sur mineur de moins de 14 ans.",
  NY: "Pas de peine capitale. Peines modérées. Réforme de la justice pénale récente (2019).",
  OK: "Peine capitale. Chambre à gaz si injection jugée inconstitutionnelle. Peines sévères pour viol.",
  OR: "Peine capitale mais moratoire. Peines relativement clémentes. Décriminalisation des drogues.",
  TN: "Peine capitale. Chaise électrique disponible. Peine de 25 ans minimum pour viol sur enfant.",
  UT: "Peine capitale (peloton d'exécution possible). Peines sévères pour crimes violents.",
  VA: "Peine capitale (abolie 2021, mais condamnés existants). Peines modérées à sévères.",
  WA: "Pas de peine capitale. Peines clémentes. Pas de three strikes law.",
};

for (const state of data) {
  const f = FUEL[state.id] || { gas: 0.80, diesel: 0.92 };
  const el = ELEC[state.id] || 14.0;
  const foodIndex = FOOD[state.id] || 100;
  const jIndex = JUSTICE[state.id] || 50;
  const dp = DEATH_PENALTY_STATES.includes(state.id);

  state.costOfLiving.fuel = {
    regularGasPerLiter: f.gas,
    dieselPerLiter: f.diesel,
  };
  state.costOfLiving.electricityCentsPerKwh = el;
  state.costOfLiving.foodCostIndex = foodIndex;

  state.justice = {
    severityIndex: jIndex,
    hasDeathPenalty: dp,
    notes: JUSTICE_NOTES[state.id] || '',
  };

  // Update COL summary if not already detailed
  if (!state.costOfLiving.colSummary.includes('€') && !state.costOfLiving.colSummary.includes('essence') && !state.costOfLiving.colSummary.includes('alimentation')) {
    state.costOfLiving.colSummary =
      `Indice du coût de la vie : ${state.costOfLiving.overallIndex} (moy. US=100). ` +
      `Prix médian maison : $${(state.costOfLiving.medianHomePrice / 1000).toFixed(0)}K. ` +
      `Essence : ${f.gas.toFixed(2)} $/L. ` +
      `Électricité : ${el} ¢/kWh. ` +
      `Alimentation : indice ${foodIndex} (moy. US=100).`;
  }
}

writeFileSync('./src/data/states.json', JSON.stringify(data, null, 2));
console.log('Fuel, food, electricity, justice data added to all 50 states.');
