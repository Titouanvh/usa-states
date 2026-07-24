import type { StateData, MatchingWeights } from '@/types/state';

function normalize(value: number, min: number, max: number): number {
  if (max === min) return 0.5;
  return (value - min) / (max - min);
}

function scoreFiscality(state: StateData): number {
  const noIncomeTaxBonus = state.fiscality.incomeTax.type === 'none' ? 30 : 0;
  const taxBurdenScore = (1 - normalize(state.fiscality.overallTaxBurdenRank, 1, 50)) * 40;
  const corporateScore = (1 - normalize(state.fiscality.corporateTaxRate, 0, 12)) * 15;
  const propertyScore = (1 - normalize(state.fiscality.propertyTax.effectiveRate, 0.3, 2.5)) * 15;
  return Math.round(Math.min(noIncomeTaxBonus + taxBurdenScore + corporateScore + propertyScore, 100));
}

function scoreEngineering(state: StateData): number {
  const hubs = state.economy.engineeringHubs;
  if (hubs.length === 0) return 0;

  const hubCountScore = Math.min(hubs.length * 10, 30);
  const avgSalary = state.economy.avgGeneralEngineerSalary
    ?? hubs.reduce((s, h) => s + (h.avgGeneralEngineerSalary ?? h.avgMechanicalEngineerSalary), 0) / hubs.length;
  const salaryScore = normalize(avgSalary, 65000, 160000) * 30;
  const industryDiversity = new Set(hubs.flatMap(h => h.focusSectors)).size;
  const diversityScore = Math.min(industryDiversity * 5, 20);
  const employerCount = hubs.reduce((s, h) => s + h.topEmployers.length, 0);
  const employerScore = Math.min(employerCount * 2, 15);

  // Bonus for semiconductor/energy sectors which are key for the user profile
  const targetSectors = ['Semiconductor', 'Energy', 'Oil & Gas', 'Solar', 'Battery', 'EV', 'Robotics', 'Aerospace', 'Defense', 'Power'];
  const allSectors = new Set(hubs.flatMap(h => h.focusSectors));
  const targetOverlap = targetSectors.filter(s => allSectors.has(s)).length;
  const targetScore = Math.min(targetOverlap * 3, 15);

  return Math.round(Math.min(salaryScore + hubCountScore + diversityScore + employerScore + targetScore, 100));
}

function scoreLiberties(state: StateData): number {
  const gunScore = (
    state.cultureAndPolitics.gunLawsGrade === 'A+' ? 40 :
    state.cultureAndPolitics.gunLawsGrade === 'A' ? 35 :
    state.cultureAndPolitics.gunLawsGrade === 'B' ? 25 :
    state.cultureAndPolitics.gunLawsGrade === 'C' ? 15 :
    state.cultureAndPolitics.gunLawsGrade === 'D' ? 5 : 0
  );
  const regulatoryScore = (1 - normalize(state.cultureAndPolitics.regulatoryEnvironmentRank, 1, 50)) * 40;
  const politicalScore = (
    state.cultureAndPolitics.politicalLean === 'Strongly Republican' ? 20 :
    state.cultureAndPolitics.politicalLean === 'Leaning Republican' ? 15 :
    state.cultureAndPolitics.politicalLean === 'Swing' ? 10 : 0
  );
  return Math.round(Math.min(gunScore + regulatoryScore + politicalScore, 100));
}

function scoreCostOfLiving(state: StateData): number {
  const colScore = (1 - normalize(state.costOfLiving.overallIndex, 80, 200)) * 60;
  const housingScore = (1 - normalize(state.costOfLiving.housingIndex, 60, 250)) * 40;
  return Math.round(Math.min(colScore + housingScore, 100));
}

function scoreCulture(state: StateData): number {
  const religiosityScore = normalize(state.cultureAndPolitics.religiosity.highlyReligiousPercentage, 20, 80) * 50;
  const politicalScore = (
    state.cultureAndPolitics.politicalLean === 'Strongly Republican' ? 50 :
    state.cultureAndPolitics.politicalLean === 'Leaning Republican' ? 35 :
    state.cultureAndPolitics.politicalLean === 'Swing' ? 15 : 0
  );
  return Math.round(Math.min(religiosityScore + politicalScore, 100));
}

export function calculateProfileScore(state: StateData): number {
  const fiscalScore = scoreFiscality(state);
  const engScore = scoreEngineering(state);
  const libScore = scoreLiberties(state);
  const colScore = scoreCostOfLiving(state);
  const cultScore = scoreCulture(state);

  return Math.round(
    fiscalScore * 0.35 +
    engScore * 0.30 +
    libScore * 0.20 +
    colScore * 0.10 +
    cultScore * 0.05
  );
}

export function calculateWeightedScore(state: StateData, weights: MatchingWeights): number {
  const fiscalScore = scoreFiscality(state);
  const engScore = scoreEngineering(state);
  const libScore = scoreLiberties(state);
  const colScore = scoreCostOfLiving(state);
  const cultScore = scoreCulture(state);

  const totalWeight = weights.fiscality + weights.engineering + weights.liberties + weights.costOfLiving + weights.culture;

  return Math.round(
    (fiscalScore * weights.fiscality +
     engScore * weights.engineering +
     libScore * weights.liberties +
     colScore * weights.costOfLiving +
     cultScore * weights.culture) / totalWeight
  );
}

export function getTopStates(states: StateData[], weights: MatchingWeights, count: number = 10): StateData[] {
  return [...states]
    .map(state => ({
      ...state,
      engineerProfileScore: {
        ...state.engineerProfileScore,
        overallScore: calculateWeightedScore(state, weights),
      },
    }))
    .sort((a, b) => b.engineerProfileScore.overallScore - a.engineerProfileScore.overallScore)
    .slice(0, count);
}

export { scoreFiscality, scoreEngineering, scoreLiberties, scoreCostOfLiving, scoreCulture };
