export interface StateData {
  id: string;
  name: string;
  slug: string;
  capital: string;
  flagUrl: string;

  demographics: {
    population: number;
    populationGrowthRate: number;
    densityPerSqMile: number;
    medianAge: number;
  };

  fiscality: {
    incomeTax: {
      type: 'none' | 'flat' | 'progressive';
      ratesRange: string;
      topRate: number;
      details: string;
    };
    salesTax: {
      stateRate: number;
      avgCombinedRate: number;
      details: string;
    };
    propertyTax: {
      effectiveRate: number;
      rankNationwide: number;
      medianAnnualAmount: number;
    };
    corporateTaxRate: number;
    overallTaxBurdenRank: number;
    fiscalSummary: string;
  };

  costOfLiving: {
    overallIndex: number;
    housingIndex: number;
    medianHomePrice: number;
    medianRent: number;
    utilitiesIndex: number;
    colSummary: string;
    fuel?: {
      regularGasPerLiter: number;
      dieselPerLiter: number;
    };
    electricityCentsPerKwh?: number;
    foodCostIndex?: number;
  };

  economy: {
    gdpPerCapita: number;
    unemploymentRate: number;
    topIndustries: string[];
    engineeringHubs: {
      cityRegion: string;
      focusSectors: string[];
      topEmployers: string[];
      avgMechanicalEngineerSalary: number;
      avgElectricalEngineerSalary?: number;
      avgIndustrialEngineerSalary?: number;
      avgSoftwareEngineerSalary?: number;
      avgGeneralEngineerSalary?: number;
      entryLevelMechanicalSalary?: number;
      entryLevelElectricalSalary?: number;
      entryLevelIndustrialSalary?: number;
      entryLevelSoftwareSalary?: number;
      entryLevelGeneralSalary?: number;
    }[];
    avgGeneralEngineerSalary?: number;
    avgEntryLevelGeneralSalary?: number;
    taxOnEntryEngineer?: {
      grossSalary: number;
      federalIncomeTax: number;
      ficaTax: number;
      stateIncomeTax: number;
      totalTax: number;
      netIncome: number;
      effectiveTaxRate: number;
    };
    engineeringJobMarketSummary: string;
  };

  education: {
    topEngineeringUniversities: {
      name: string;
      nationalRank: number;
      specialties: string[];
    }[];
  };

  safety: {
    violentCrimeRatePer100k: number;
    propertyCrimeRatePer100k: number;
    nationalSafetyRank: number;
    safetySummary: string;
  };

  justice?: {
    severityIndex: number;
    hasDeathPenalty: boolean;
    notes: string;
  };

  cultureAndPolitics: {
    politicalLean: 'Strongly Republican' | 'Leaning Republican' | 'Swing' | 'Leaning Democratic' | 'Strongly Democratic';
    gunLawsGrade: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
    gunLawsDetails: string;
    regulatoryEnvironmentRank: number;
    religiosity: {
      highlyReligiousPercentage: number;
      dominantFaiths: string[];
      detail?: {
        catholic: number;
        evangelical: number;
        mainlineProtestant: number;
        blackProtestant: number;
        lds: number;
        jewish: number;
        muslim: number;
        buddhist: number;
        hindu: number;
        unaffiliated: number;
      };
    };
    culturalSummary: string;
  };

  attractiveness?: {
    cities: { name: string; imageUrl: string }[];
    summary: string;
  };

  monthlyBudget?: {
    netMonthlyIncome: number;
    rent: number;
    internet: number;
    gym: number;
    groceries: number;
    transport: number;
    electricity: number;
    totalExpenses: number;
    remaining: number;
    remainingPercent: number;
  };

  engineerProfileScore: {
    overallScore: number;
    pros: string[];
    cons: string[];
    verdictSummary: string;
  };
}

export interface FilterOptions {
  noIncomeTax?: boolean;
  minEngineeringScore?: number;
  minGunGrade?: 'A+' | 'A' | 'B';
  maxCostOfLiving?: number;
  politicalLean?: string[];
}

export interface MatchingWeights {
  fiscality: number;
  engineering: number;
  liberties: number;
  costOfLiving: number;
  culture: number;
}

export const DEFAULT_WEIGHTS: MatchingWeights = {
  fiscality: 40,
  engineering: 30,
  liberties: 20,
  costOfLiving: 5,
  culture: 5,
};
