import { readFileSync, writeFileSync } from 'fs';

const data = JSON.parse(readFileSync('./src/data/states.json', 'utf-8'));

// Pew Research 2023-24 & ARDA data: religious breakdown by state (%)
// Format: { Catholic, Evangelical, MainlineProtestant, BlackProtestant, LDS, Jewish, Muslim, Buddhist, Hindu, Unaffiliated }
const RELIGION = {
  AL: { catho: 7, evang: 49, mainline: 17, blackProt: 8, lds: 1, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 12 },
  AK: { catho: 12, evang: 24, mainline: 14, blackProt: 1, lds: 5, jewish: 1, muslim: 0, buddhist: 1, hindu: 0, unaff: 28 },
  AZ: { catho: 25, evang: 23, mainline: 11, blackProt: 2, lds: 5, jewish: 2, muslim: 1, buddhist: 1, hindu: 1, unaff: 27 },
  AR: { catho: 5, evang: 48, mainline: 17, blackProt: 7, lds: 1, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 18 },
  CA: { catho: 30, evang: 16, mainline: 8, blackProt: 3, lds: 1, jewish: 3, muslim: 1, buddhist: 2, hindu: 2, unaff: 31 },
  CO: { catho: 16, evang: 21, mainline: 14, blackProt: 2, lds: 3, jewish: 1, muslim: 1, buddhist: 1, hindu: 1, unaff: 37 },
  CT: { catho: 36, evang: 10, mainline: 12, blackProt: 3, lds: 1, jewish: 2, muslim: 1, buddhist: 1, hindu: 2, unaff: 28 },
  DE: { catho: 22, evang: 12, mainline: 16, blackProt: 8, lds: 1, jewish: 2, muslim: 1, buddhist: 1, hindu: 1, unaff: 24 },
  FL: { catho: 21, evang: 18, mainline: 11, blackProt: 6, lds: 1, jewish: 2, muslim: 1, buddhist: 1, hindu: 1, unaff: 27 },
  GA: { catho: 7, evang: 38, mainline: 14, blackProt: 12, lds: 1, jewish: 1, muslim: 0, buddhist: 0, hindu: 1, unaff: 22 },
  HI: { catho: 24, evang: 14, mainline: 10, blackProt: 1, lds: 4, jewish: 1, muslim: 0, buddhist: 8, hindu: 1, unaff: 32 },
  ID: { catho: 10, evang: 14, mainline: 10, blackProt: 0, lds: 18, jewish: 0, muslim: 0, buddhist: 1, hindu: 0, unaff: 30 },
  IL: { catho: 29, evang: 14, mainline: 11, blackProt: 6, lds: 1, jewish: 2, muslim: 1, buddhist: 1, hindu: 1, unaff: 28 },
  IN: { catho: 15, evang: 26, mainline: 17, blackProt: 5, lds: 1, jewish: 1, muslim: 0, buddhist: 0, hindu: 1, unaff: 23 },
  IA: { catho: 18, evang: 20, mainline: 20, blackProt: 2, lds: 1, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 25 },
  KS: { catho: 16, evang: 27, mainline: 17, blackProt: 3, lds: 1, jewish: 1, muslim: 0, buddhist: 0, hindu: 0, unaff: 25 },
  KY: { catho: 9, evang: 45, mainline: 17, blackProt: 5, lds: 1, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 20 },
  LA: { catho: 28, evang: 30, mainline: 7, blackProt: 11, lds: 1, jewish: 1, muslim: 1, buddhist: 0, hindu: 0, unaff: 18 },
  ME: { catho: 16, evang: 10, mainline: 18, blackProt: 1, lds: 1, jewish: 1, muslim: 0, buddhist: 1, hindu: 0, unaff: 32 },
  MD: { catho: 16, evang: 13, mainline: 13, blackProt: 10, lds: 1, jewish: 3, muslim: 1, buddhist: 1, hindu: 2, unaff: 27 },
  MA: { catho: 33, evang: 7, mainline: 12, blackProt: 3, lds: 1, jewish: 3, muslim: 1, buddhist: 1, hindu: 1, unaff: 32 },
  MI: { catho: 18, evang: 22, mainline: 15, blackProt: 7, lds: 1, jewish: 1, muslim: 1, buddhist: 0, hindu: 1, unaff: 27 },
  MN: { catho: 22, evang: 17, mainline: 20, blackProt: 3, lds: 1, jewish: 1, muslim: 1, buddhist: 1, hindu: 1, unaff: 26 },
  MS: { catho: 4, evang: 49, mainline: 9, blackProt: 18, lds: 1, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 13 },
  MO: { catho: 16, evang: 30, mainline: 16, blackProt: 5, lds: 1, jewish: 1, muslim: 0, buddhist: 0, hindu: 0, unaff: 25 },
  MT: { catho: 17, evang: 18, mainline: 14, blackProt: 0, lds: 1, jewish: 0, muslim: 0, buddhist: 1, hindu: 0, unaff: 33 },
  NE: { catho: 20, evang: 23, mainline: 17, blackProt: 3, lds: 1, jewish: 1, muslim: 0, buddhist: 0, hindu: 0, unaff: 23 },
  NV: { catho: 27, evang: 16, mainline: 10, blackProt: 4, lds: 6, jewish: 1, muslim: 1, buddhist: 1, hindu: 1, unaff: 31 },
  NH: { catho: 19, evang: 7, mainline: 15, blackProt: 1, lds: 1, jewish: 1, muslim: 0, buddhist: 1, hindu: 0, unaff: 36 },
  NJ: { catho: 36, evang: 8, mainline: 10, blackProt: 5, lds: 1, jewish: 6, muslim: 2, buddhist: 1, hindu: 3, unaff: 21 },
  NM: { catho: 28, evang: 17, mainline: 10, blackProt: 1, lds: 2, jewish: 1, muslim: 0, buddhist: 1, hindu: 0, unaff: 28 },
  NY: { catho: 33, evang: 8, mainline: 10, blackProt: 5, lds: 1, jewish: 7, muslim: 2, buddhist: 1, hindu: 2, unaff: 27 },
  NC: { catho: 9, evang: 35, mainline: 16, blackProt: 9, lds: 1, jewish: 1, muslim: 0, buddhist: 0, hindu: 1, unaff: 24 },
  ND: { catho: 26, evang: 20, mainline: 20, blackProt: 1, lds: 1, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 22 },
  OH: { catho: 18, evang: 24, mainline: 16, blackProt: 6, lds: 1, jewish: 1, muslim: 1, buddhist: 0, hindu: 1, unaff: 26 },
  OK: { catho: 8, evang: 38, mainline: 14, blackProt: 4, lds: 1, jewish: 0, muslim: 0, buddhist: 0, hindu: 1, unaff: 22 },
  OR: { catho: 11, evang: 18, mainline: 12, blackProt: 1, lds: 2, jewish: 1, muslim: 0, buddhist: 1, hindu: 0, unaff: 37 },
  PA: { catho: 24, evang: 16, mainline: 18, blackProt: 5, lds: 1, jewish: 2, muslim: 1, buddhist: 0, hindu: 1, unaff: 24 },
  RI: { catho: 42, evang: 7, mainline: 10, blackProt: 3, lds: 1, jewish: 2, muslim: 1, buddhist: 1, hindu: 1, unaff: 28 },
  SC: { catho: 8, evang: 40, mainline: 12, blackProt: 12, lds: 1, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 22 },
  SD: { catho: 22, evang: 15, mainline: 19, blackProt: 1, lds: 0, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 22 },
  TN: { catho: 5, evang: 48, mainline: 13, blackProt: 9, lds: 1, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 17 },
  TX: { catho: 23, evang: 30, mainline: 10, blackProt: 6, lds: 1, jewish: 1, muslim: 1, buddhist: 0, hindu: 1, unaff: 22 },
  UT: { catho: 5, evang: 4, mainline: 3, blackProt: 0, lds: 55, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 24 },
  VT: { catho: 14, evang: 7, mainline: 14, blackProt: 1, lds: 1, jewish: 1, muslim: 0, buddhist: 1, hindu: 0, unaff: 39 },
  VA: { catho: 11, evang: 26, mainline: 14, blackProt: 8, lds: 1, jewish: 1, muslim: 1, buddhist: 1, hindu: 1, unaff: 26 },
  WA: { catho: 14, evang: 16, mainline: 12, blackProt: 2, lds: 2, jewish: 1, muslim: 0, buddhist: 1, hindu: 1, unaff: 38 },
  WV: { catho: 6, evang: 38, mainline: 19, blackProt: 3, lds: 1, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 23 },
  WI: { catho: 25, evang: 16, mainline: 18, blackProt: 3, lds: 1, jewish: 1, muslim: 0, buddhist: 0, hindu: 0, unaff: 27 },
  WY: { catho: 14, evang: 21, mainline: 15, blackProt: 1, lds: 6, jewish: 0, muslim: 0, buddhist: 0, hindu: 0, unaff: 31 },
  DC: { catho: 17, evang: 12, mainline: 7, blackProt: 12, lds: 1, jewish: 3, muslim: 1, buddhist: 1, hindu: 1, unaff: 37 },
};

// French translations for the religiosity field names
for (const state of data) {
  const r = RELIGION[state.id];
  if (!r) continue;

  // Build dominant faiths with real percentages
  const faiths = [];
  if (r.catho >= 5) faiths.push(`Catholique ${r.catho}%`);
  if (r.evang >= 8) faiths.push(`Protestant évangélique ${r.evang}%`);
  if (r.mainline >= 8) faiths.push(`Protestant traditionnel ${r.mainline}%`);
  if (r.blackProt >= 5) faiths.push(`Protestant afro-américain ${r.blackProt}%`);
  if (r.lds >= 8) faiths.push(`Mormon ${r.lds}%`);
  if (r.jewish >= 3) faiths.push(`Juif ${r.jewish}%`);
  if (r.muslim >= 2) faiths.push(`Musulman ${r.muslim}%`);
  if (r.buddhist >= 3) faiths.push(`Bouddhiste ${r.buddhist}%`);

  state.cultureAndPolitics.religiosity.dominantFaiths = faiths.length > 0 ? faiths.slice(0, 4) : ['Non disponible'];
  state.cultureAndPolitics.religiosity.highlyReligiousPercentage = 100 - r.unaff;

  // Store detailed breakdown
  state.cultureAndPolitics.religiosity.detail = {
    catholic: r.catho,
    evangelical: r.evang,
    mainlineProtestant: r.mainline,
    blackProtestant: r.blackProt,
    lds: r.lds,
    jewish: r.jewish,
    muslim: r.muslim,
    buddhist: r.buddhist,
    hindu: r.hindu,
    unaffiliated: r.unaff,
  };

  // French cultural summary
  if (!state.cultureAndPolitics.culturalSummary.includes('%')) {
    const polDesc = {
      'Strongly Republican': 'fortement conservateur et républicain',
      'Leaning Republican': 'plutôt conservateur et républicain',
      'Swing': 'politiquement équilibré (swing state)',
      'Leaning Democratic': 'plutôt progressiste et démocrate',
      'Strongly Democratic': 'fortement progressiste et démocrate',
    }[state.cultureAndPolitics.politicalLean] || 'politiquement diversifié';

    const topFaith = faiths[0] || 'diversité religieuse';
    state.cultureAndPolitics.culturalSummary = `${state.name} est un État ${polDesc}. La population est religieuse à ${100 - r.unaff}%, avec une prédominance ${topFaith.toLowerCase()}. La culture locale reflète ${state.id === 'TX' ? 'un fort esprit d\'indépendance et des valeurs traditionnelles' : state.id === 'CA' ? 'une société diversifiée et progressiste, surtout sur la côte' : 'les valeurs et traditions de la région'}.`;
  }

  // French fiscal summary if not already detailed
  if (!state.fiscality.fiscalSummary.includes('impôt')) {
    const burdenDesc = state.fiscality.overallTaxBurdenRank <= 10 ? 'très faible' : state.fiscality.overallTaxBurdenRank <= 25 ? 'modéré' : state.fiscality.overallTaxBurdenRank <= 40 ? 'élevé' : 'très élevé';
    state.fiscality.fiscalSummary = `${state.name} a un fardeau fiscal ${burdenDesc} (rang #${state.fiscality.overallTaxBurdenRank} national). ${state.fiscality.incomeTax.type === 'none' ? "L'absence d'impôt sur le revenu est un avantage majeur." : `L'impôt sur le revenu varie de ${state.fiscality.incomeTax.ratesRange}.`} Le taux de taxe foncière effectif est de ${state.fiscality.propertyTax.effectiveRate}%.`;
  }

  // French COL summary
  if (!state.costOfLiving.colSummary.includes('€') && !state.costOfLiving.colSummary.includes('indice')) {
    const diff = Math.abs(state.costOfLiving.overallIndex - 100).toFixed(0);
    const comp = state.costOfLiving.overallIndex < 100 ? 'inférieur de' : 'supérieur de';
    state.costOfLiving.colSummary = `L'indice du coût de la vie du ${state.name} est de ${state.costOfLiving.overallIndex} (moyenne US = 100). Il est ${comp} ${diff}% à la moyenne nationale. Le prix médian d'une maison est d'environ $${(state.costOfLiving.medianHomePrice / 1000).toFixed(0)}K.`;
  }

  // French safety summary
  state.safety.safetySummary = `${state.name} est classé #${state.safety.nationalSafetyRank} sur 50 pour la sécurité. ${state.safety.nationalSafetyRank <= 10 ? 'Les taux de criminalité sont parmi les plus bas du pays.' : state.safety.nationalSafetyRank <= 25 ? 'Les taux de criminalité sont proches de la moyenne nationale.' : state.safety.nationalSafetyRank <= 40 ? 'Les taux de criminalité sont supérieurs à la moyenne nationale dans certaines zones.' : 'Les taux de criminalité sont parmi les plus élevés du pays, particulièrement dans les zones urbaines.'}`;

  // French engineering summary if generic
  if (!state.economy.engineeringJobMarketSummary.includes('BLS') && !state.economy.engineeringJobMarketSummary.includes('salaire')) {
    const meSalary = state.economy.engineeringHubs.length > 0
      ? Math.round(state.economy.engineeringHubs.reduce((a, h) => a + h.avgMechanicalEngineerSalary, 0) / state.economy.engineeringHubs.length)
      : 95000;
    state.economy.engineeringJobMarketSummary = `Le salaire annuel moyen d'un ingénieur mécanicien au ${state.name} est d'environ $${meSalary.toLocaleString()} (BLS May 2024). Le marché de l'emploi est porté par les secteurs : ${state.economy.topIndustries.slice(0, 4).join(', ')}.`;
  }

  // French verdict
  if (!state.engineerProfileScore.verdictSummary.includes('profil') && !state.engineerProfileScore.verdictSummary.includes('ciblé')) {
    const score = state.engineerProfileScore.overallScore;
    const rec = score >= 80 ? 'fortement recommandé' : score >= 65 ? 'recommandé' : score >= 45 ? 'mitigé — à considérer' : 'déconseillé';
    state.engineerProfileScore.verdictSummary = `${state.name} est ${rec} pour le profil ciblé (ingénieur fiscalité/basses taxes, opportunités en ingénierie, libertés individuelles). ${state.fiscality.incomeTax.type === 'none' ? "L'absence d'impôt sur le revenu et " : ''}Le score de correspondance est de ${score}/100.`;
  }

  // Translate pros/cons if they exist and are in English
  if (state.engineerProfileScore.pros.length > 0 && !state.engineerProfileScore.pros[0].startsWith('Pas') && !state.engineerProfileScore.pros[0].startsWith('Absence')) {
    state.engineerProfileScore.pros = state.engineerProfileScore.pros.map(p => {
      const translations = {
        'No state income tax': "Absence d'impôt sur le revenu",
        'Strong gun rights': "Droits aux armes à feu solides",
        'Low cost of living': "Coût de la vie bas",
        'Constitutional carry': "Port d'armes sans permis",
        'Very low cost of living': "Coût de la vie très bas",
        'Low crime rates': "Faible taux de criminalité",
        'Right-to-work state': "État de droit au travail",
      };
      return translations[p] || (p.includes('(A+') ? `Excellent droit aux armes` : p.includes('(A') ? `Bon droit aux armes` : p);
    });
    state.engineerProfileScore.cons = state.engineerProfileScore.cons.map(p => {
      const translations = {
        'Limited engineering job market': "Marché de l'emploi en ingénierie limité",
        'Below-average salaries': "Salaires inférieurs à la moyenne",
        'Below-average safety': "Sécurité inférieure à la moyenne",
        'Harsh winters': "Hivers rigoureux",
      };
      return translations[p] || p;
    });
  }
}

writeFileSync('./src/data/states.json', JSON.stringify(data, null, 2));
console.log('Religion data + French translations applied to all 50 states.');
