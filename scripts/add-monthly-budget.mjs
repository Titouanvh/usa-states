import { readFileSync, writeFileSync } from 'fs';

const data = JSON.parse(readFileSync('./src/data/states.json', 'utf-8'));

// Estimated monthly transit pass cost by state
const TRANSIT_PASS = {
  NY: 132, CA: 100, IL: 100, MA: 100, NJ: 100, MD: 100, VA: 90,
  WA: 100, OR: 95, PA: 95, GA: 95, MN: 90, CO: 90, DC: 100,
  TX: 75, FL: 80, AZ: 70, MI: 70, OH: 70, WI: 70, NC: 70,
  CT: 80, RI: 70, UT: 70, NV: 70, IN: 60, MO: 60, TN: 60,
  SC: 55, AL: 50, KY: 50, LA: 50, OK: 45, AR: 45, IA: 45,
  MS: 40, KS: 40, NE: 35, NM: 35, ID: 30, WV: 30, ME: 30,
  NH: 25, AK: 25, HI: 80, DE: 40, VT: 20, WY: 15, MT: 15,
  ND: 15, SD: 15,
};

const INTERNET = 70;
const GYM = 40;
const BASE_GROCERIES = 450; // single adult, heavy meat/protein diet (USDA moderate–liberal)

data.forEach(s => {
  const rent = s.costOfLiving.medianRent || 1200;
  const internet = INTERNET;
  const gym = GYM;
  const foodIdx = s.costOfLiving.foodCostIndex || 100;
  const groceries = Math.round(BASE_GROCERIES * foodIdx / 100);
  const transport = TRANSIT_PASS[s.id] || 50;
  const elecKwh = s.costOfLiving.electricityCentsPerKwh || 12;
  const electricity = Math.round(600 * elecKwh / 100); // 600 kWh/month

  const totalExpenses = rent + internet + gym + groceries + transport + electricity;

  const netAnnual = s.economy.taxOnEntryEngineer?.netIncome;
  const netMonthly = netAnnual ? Math.round(netAnnual / 12) : 0;
  const remaining = netMonthly ? netMonthly - totalExpenses : 0;

  s.monthlyBudget = {
    netMonthlyIncome: netMonthly,
    rent,
    internet,
    gym,
    groceries,
    transport,
    electricity,
    totalExpenses,
    remaining,
    remainingPercent: netMonthly > 0 ? Math.round(remaining / netMonthly * 100) : 0,
  };
});

writeFileSync('./src/data/states.json', JSON.stringify(data, null, 2));
console.log('Added monthlyBudget to all states.');
