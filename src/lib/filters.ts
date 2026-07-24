import type { StateData, FilterOptions } from '@/types/state';

export function applyFilters(states: StateData[], filters: FilterOptions): StateData[] {
  return states.filter(state => {
    if (filters.noIncomeTax && state.fiscality.incomeTax.type !== 'none') return false;

    if (filters.minEngineeringScore && state.engineerProfileScore.overallScore < filters.minEngineeringScore) return false;

    if (filters.minGunGrade) {
      const gradeOrder = ['F', 'D', 'C', 'B', 'A', 'A+'];
      const stateGradeIndex = gradeOrder.indexOf(state.cultureAndPolitics.gunLawsGrade);
      const minGradeIndex = gradeOrder.indexOf(filters.minGunGrade);
      if (stateGradeIndex < minGradeIndex) return false;
    }

    if (filters.maxCostOfLiving && state.costOfLiving.overallIndex > filters.maxCostOfLiving) return false;

    if (filters.politicalLean && filters.politicalLean.length > 0) {
      if (!filters.politicalLean.includes(state.cultureAndPolitics.politicalLean)) return false;
    }

    return true;
  });
}

export const GUN_GRADE_ORDER: Record<string, number> = {
  'F': 0, 'D': 1, 'C': 2, 'B': 3, 'A': 4, 'A+': 5,
};
