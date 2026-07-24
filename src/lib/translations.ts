export type Language = 'en' | 'fr';

export const translations: Record<string, { en: string; fr: string }> = {
  // Nav
  'nav.home': { en: 'Home', fr: 'Accueil' },
  'nav.dashboard': { en: 'Dashboard', fr: 'Tableau de bord' },
  'nav.compare': { en: 'Compare', fr: 'Comparer' },
  'nav.matching': { en: 'Matching', fr: 'Correspondance' },

  // Dashboard
  'dashboard.title': { en: 'US States Fiscal & Engineering Atlas', fr: 'Atlas Fiscal et Industriel des États-Unis' },
  'dashboard.subtitle': { en: 'Interactive exploration of all 50 states through the lens of fiscality, engineering opportunities, and individual liberties.', fr: 'Exploration interactive des 50 États sous l\'angle de la fiscalité, des opportunités en ingénierie et des libertés individuelles.' },
  'dashboard.explore': { en: 'Explore', fr: 'Explorer' },
  'dashboard.matching': { en: 'Matching', fr: 'Correspondance' },
  'dashboard.viewMap': { en: 'Map', fr: 'Carte' },
  'dashboard.viewGrid': { en: 'Grid', fr: 'Grille' },
  'dashboard.viewTable': { en: 'Table', fr: 'Tableau' },

  // Filter bar
  'filter.title': { en: 'Filters', fr: 'Filtres' },
  'filter.noIncomeTax': { en: 'No income tax', fr: 'Sans impôt sur le revenu' },
  'filter.minEngineeringScore': { en: 'Min engineering score', fr: 'Score ingénierie min' },
  'filter.minGunGrade': { en: 'Min gun grade', fr: 'Note armes min' },
  'filter.maxCostOfLiving': { en: 'Max cost of living', fr: 'Coût de la vie max' },
  'filter.politicalLean': { en: 'Political leaning', fr: 'Orientation politique' },

  // State detail tabs
  'detail.overview': { en: 'Overview', fr: 'Aperçu' },
  'detail.fiscality': { en: 'Fiscality', fr: 'Fiscalité' },
  'detail.economy': { en: 'Economy', fr: 'Économie' },
  'detail.culture': { en: 'Culture & Politics', fr: 'Culture & Politique' },
  'detail.engineering': { en: 'Engineering', fr: 'Ingénierie' },

  // Overview tab
  'overview.population': { en: 'Population', fr: 'Population' },
  'overview.capital': { en: 'Capital', fr: 'Capitale' },
  'overview.gdpPerCapita': { en: 'GDP per capita', fr: 'PIB par habitant' },
  'overview.unemployment': { en: 'Unemployment rate', fr: 'Taux de chômage' },
  'overview.medianHomePrice': { en: 'Median home price', fr: 'Prix médian maison' },
  'overview.colIndex': { en: 'Cost of living index', fr: 'Indice du coût de la vie' },
  'overview.taxBurdenRank': { en: 'Tax burden rank', fr: 'Rang fiscalité' },
  'overview.safetyRank': { en: 'Safety rank', fr: 'Rang sécurité' },
  'overview.matchScore': { en: 'Profile match score', fr: 'Score de correspondance' },
  'overview.verdict': { en: 'Verdict', fr: 'Verdict' },

  // Fiscality tab
  'fiscality.incomeTax': { en: 'Income Tax', fr: 'Impôt sur le revenu' },
  'fiscality.salesTax': { en: 'Sales Tax', fr: 'Taxe de vente' },
  'fiscality.propertyTax': { en: 'Property Tax', fr: 'Taxe foncière' },
  'fiscality.corporateTax': { en: 'Corporate Tax Rate', fr: 'Impôt sur les sociétés' },
  'fiscality.summary': { en: 'Summary', fr: 'Résumé' },

  // Culture tab
  'culture.political': { en: 'Political leaning', fr: 'Orientation politique' },
  'culture.gunLaws': { en: 'Gun laws grade', fr: 'Note lois sur les armes' },
  'culture.religiosity': { en: 'Religiosity', fr: 'Religiosité' },
  'culture.regulatoryRank': { en: 'Regulatory environment rank', fr: 'Rang environnement réglementaire' },
  'culture.religiousBreakdown': { en: 'Religious breakdown (%)', fr: 'Répartition religieuse (%)' },
  'culture.catholic': { en: 'Catholic', fr: 'Catholique' },
  'culture.evangelical': { en: 'Evangelical Prot.', fr: 'Protestant évangélique' },
  'culture.mainline': { en: 'Mainline Prot.', fr: 'Protestant traditionnel' },
  'culture.blackProt': { en: 'Black Prot.', fr: 'Protestant afro-américain' },
  'culture.lds': { en: 'Mormon (LDS)', fr: 'Mormon' },
  'culture.jewish': { en: 'Jewish', fr: 'Juif' },
  'culture.muslim': { en: 'Muslim', fr: 'Musulman' },
  'culture.buddhist': { en: 'Buddhist', fr: 'Bouddhiste' },
  'culture.hindu': { en: 'Hindu', fr: 'Hindou' },
  'culture.unaffiliated': { en: 'Unaffiliated', fr: 'Non affilié' },

  // Economy tab
  'economy.topIndustries': { en: 'Top Industries', fr: 'Industries principales' },
  'economy.engineeringHubs': { en: 'Engineering Hubs', fr: 'Pôles d\'ingénierie' },
  'economy.meSalary': { en: 'Avg ME salary', fr: 'Salaire moyen ing. méca.' },
  'economy.meEntrySalary': { en: 'Entry-level ME salary', fr: 'Salaire débutant ing. méca.' },
  'economy.meEntryVsNational': { en: 'Entry salary vs national', fr: 'Salaire débutant vs national' },
  'economy.focusSectors': { en: 'Focus sectors', fr: 'Secteurs clés' },
  'economy.topEmployers': { en: 'Top employers', fr: 'Principaux employeurs' },

  // Engineering tab
  'engineering.topUniversities': { en: 'Top Engineering Universities', fr: 'Meilleures universités d\'ingénierie' },
  'engineering.nationalRank': { en: 'Rank', fr: 'Rang' },
  'engineering.specialties': { en: 'Specialties', fr: 'Spécialités' },
  'engineering.summary': { en: 'Engineering Job Market', fr: 'Marché de l\'emploi en ingénierie' },
  'engineering.city': { en: 'City/Region', fr: 'Ville/Région' },

  // Compare page
  'compare.title': { en: 'Compare States', fr: 'Comparer les États' },
  'compare.selectUpTo5': { en: 'Select up to 5 states to compare', fr: 'Sélectionnez jusqu\'à 5 États à comparer' },
  'compare.metric': { en: 'Metric', fr: 'Métrique' },

  // Matching page
  'matching.title': { en: 'Profile Matching', fr: 'Correspondance de profil' },
  'matching.description': { en: 'Adjust the importance of each criterion to find your ideal state.', fr: 'Ajustez l\'importance de chaque critère pour trouver votre État idéal.' },
  'matching.weightFiscality': { en: 'Fiscality weight', fr: 'Poids fiscalité' },
  'matching.weightEngineering': { en: 'Engineering weight', fr: 'Poids ingénierie' },
  'matching.weightLiberties': { en: 'Liberties weight', fr: 'Poids libertés' },
  'matching.weightCostOfLiving': { en: 'Cost of living weight', fr: 'Poids coût de la vie' },
  'matching.weightCulture': { en: 'Culture weight', fr: 'Poids culture' },
  'matching.topResults': { en: 'Top Matches', fr: 'Meilleures correspondances' },

  // Misc
  'common.loading': { en: 'Loading...', fr: 'Chargement...' },
  'common.error': { en: 'Error', fr: 'Erreur' },
  'common.back': { en: 'Back', fr: 'Retour' },
  'common.search': { en: 'Search states...', fr: 'Rechercher un État...' },
  'common.noResults': { en: 'No results', fr: 'Aucun résultat' },
  'common.reset': { en: 'Reset', fr: 'Réinitialiser' },

  // Footer
  'footer.dataSources': { en: 'Data sources:', fr: 'Sources de données :' },
  'footer.dataSourcesDetails': { en: 'BLS OEWS May 2024, Tax Foundation 2024, Pew Research, ARDA', fr: 'BLS OEWS Mai 2024, Tax Foundation 2024, Pew Research, ARDA' },
};

const currentLang: Language = 'fr';

export function t(key: string): string {
  return translations[key]?.[currentLang] ?? translations[key]?.en ?? key;
}

export function getLang(): Language {
  return currentLang;
}
