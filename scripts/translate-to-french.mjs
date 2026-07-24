import { readFileSync, writeFileSync } from 'fs';

const data = JSON.parse(readFileSync('./src/data/states.json', 'utf-8'));

const PROS_FR = {
  'ZERO state income tax — maximum take-home pay': 'ZÉRO impôt sur le revenu — revenu net maximisé',
  'Largest concentration of Fortune 500 companies in the US for engineering employment': 'Plus forte concentration d\'entreprises Fortune 500 pour l\'emploi en ingénierie',
  'Constitutional carry with A+ gun laws rating — maximum 2A freedom': 'Port d\'armes sans permis (A+) — liberté 2A maximale',
  'Diverse engineering sectors: aerospace, energy, automotive, semiconductor, defense': 'Secteurs d\'ingénierie diversifiés : aérospatial, énergie, automobile, semi-conducteurs, défense',
  'Cost of living ~6% below national average with affordable housing': 'Coût de la vie ~6% sous la moyenne nationale, logement abordable',
  'Strong Republican governance with pro-business regulatory climate': 'Gouvernance républicaine avec climat réglementaire pro-entreprises',
  'Right-to-work state with no forced union membership': 'État « right-to-work » — pas d\'adhésion syndicale obligatoire',
  'Highest mechanical engineering salaries in the nation (especially Silicon Valley)': 'Plus hauts salaires d\'ingénierie mécanique du pays (notamment Silicon Valley)',
  'Unmatched ecosystem for cutting-edge aerospace, robotics, and semiconductor engineering': 'Écosystème inégalé en aérospatial, robotique et semi-conducteurs',
  'Premier engineering universities (Stanford, Caltech, UC Berkeley) world-class': 'Universités d\'ingénierie de classe mondiale (Stanford, Caltech, UC Berkeley)',
  'Mediterranean climate — mild winters, moderate summers in coastal areas': 'Climat méditerranéen — hivers doux, étés modérés sur la côte',
  'Extensive outdoor recreation: mountains, beaches, national parks': 'Loisirs de plein air : montagnes, plages, parcs nationaux',
  'Diverse, globally-influenced food and culture': 'Cuisine et culture diversifiées, influences mondiales',
  'No state income tax — excellent take-home pay': 'Aucun impôt sur le revenu — excellent revenu net',
  'Growing aerospace hub (Space Coast: SpaceX, Blue Origin, NASA)': 'Pôle aérospatial en croissance (Space Coast : SpaceX, Blue Origin, NASA)',
  'Strong gun rights (permitless carry, A-grade)': 'Droit aux armes solide (port sans permis, note A)',
  'Pro-business regulatory environment (ranked 8th)': 'Environnement réglementaire pro-entreprises (classé 8e)',
  'Hurricane risk drives high demand for resilient construction engineering': 'Risque cyclonique génère une forte demande en génie civil résilient',
  'Warm climate year-round': 'Climat chaud toute l\'année',
  'Rapid population growth (7.2%) — growing economy': 'Croissance démographique rapide (7,2%) — économie dynamique',
  '2nd lowest overall tax burden in the US': '2e fardeau fiscal le plus bas des États-Unis',
  'No income tax and very low property taxes': 'Pas d\'impôt sur le revenu et taxes foncières très basses',
  'Excellent droit aux armes': 'Excellent droit aux armes',
  'Low cost of living (10% below national average)': 'Coût de la vie bas (10% sous la moyenne nationale)',
  'Strong automotive manufacturing base (Nissan, Volkswagen)': 'Base manufacturière automobile solide (Nissan, Volkswagen)',
  'Highly religious, traditional culture': 'Culture très religieuse et traditionnelle',
  'État de droit au travail': 'État « right-to-work »',
  'Beautiful natural scenery (Smoky Mountains)': 'Paysages naturels magnifiques (Smoky Mountains)',
  'Top-tier engineering universities (Cornell, Columbia, RPI)': 'Universités d\'ingénierie de premier plan (Cornell, Columbia, RPI)',
  'High salaries in NYC (finance/tech cross-sector)': 'Salaires élevés à NYC (finance/tech)',
  'Upstate offers affordable living in optics/semiconductor hub': 'Upstate offre un cadre de vie abordable en optique/semi-conducteurs',
  'Excellent public transportation in NYC metro': 'Transports en commun excellents dans le métro de NYC',
  'Cultural amenities: world-class museums, dining, entertainment': 'Aménités culturelles : musées, gastronomie, divertissements de classe mondiale',
  'Absence d\'impôt sur le revenu': 'Absence d\'impôt sur le revenu',
  'Strong gun rights (grade A+)': 'Droit aux armes solide (note A+)',
  'Coût de la vie bas': 'Coût de la vie bas',
  'Strong gun rights (grade A)': 'Droit aux armes solide (note A)',
  'Strong gun rights (grade C)': 'Droit aux armes correct (note C)',
  'Strong gun rights (grade F)': 'Droit aux armes (note F) — restrictions',
  'Strong gun rights (grade B)': 'Droit aux armes modéré (note B)',
  'Strong gun rights (grade D)': 'Droit aux armes restreint (note D)',
};

const CONS_FR = {
  'Above-average property taxes offset some housing affordability': 'Taxe foncière supérieure à la moyenne réduit l\'accessibilité',
  'Extreme summer heat (100°F+ for weeks) limits outdoor activities': 'Chaleur estivale extrême (38°C+ pendant des semaines)',
  'Higher-than-average violent crime rates in major cities': 'Criminalité violente supérieure à la moyenne dans les grandes villes',
  'Electric grid reliability issues (ERCOT) during winter storms': 'Problèmes de fiabilité du réseau électrique (ERCOT)',
  'Air quality concerns in Houston and Dallas metro areas': 'Problèmes de qualité de l\'air à Houston et Dallas',
  'Extremely high cost of living — median home price $788,000 (nearly 2x US average)': 'Coût de la vie extrêmement élevé — prix médian maison $788K',
  'Highest state income tax rate in the US (13.3% top bracket)': 'Taux d\'impôt sur le revenu le plus élevé des USA (13,3%)',
  'Most restrictive gun laws in the nation — Grade F': 'Lois sur les armes les plus restrictives — note F',
  'Anti-business regulatory environment (ranked 49th for regulatory freedom)': 'Environnement réglementaire anti-entreprises (classé 49e)',
  'Net population decline (-1.2%) — residents leaving for lower-tax states': 'Déclin démographique (-1,2%) — fuite vers États à fiscalité légère',
  'High property crime rates, homelessness crisis in major cities': 'Criminalité contre les biens élevée, crise des sans-abris',
  'Strongly Democratic governance — policies often clash with conservative values': 'Gouvernance très démocrate — valeurs souvent en conflit avec le conservatisme',
  'High energy costs (electricity rates ~50% above national average)': 'Coûts énergétiques élevés (~50% au-dessus de la moyenne)',
  'Engineering salaries lower than Texas or California (avg ~$100K)': 'Salaires d\'ingénierie inférieurs au Texas/Californie (~$100K)',
  'Hurricane risk and rising home insurance costs': 'Risque cyclonique et hausse des primes d\'assurance habitation',
  'Summer humidity and extreme heat': 'Humidité estivale et chaleur extrême',
  'Housing costs rising rapidly in coastal areas': 'Coûts du logement en hausse rapide sur la côte',
  'Limited heavy industry / manufacturing compared to Midwest': 'Industrie lourde limitée comparé au Midwest',
  'Highest combined sales tax rate in the US (9.56%)': 'Taux de taxe de vente combiné le plus élevé (9,56%)',
  'Engineering salaries lower than national average': 'Salaires d\'ingénierie sous la moyenne nationale',
  'Limited high-tech / cutting-edge engineering sectors': 'Secteurs d\'ingénierie de pointe limités',
  'Below-average safety (especially Memphis)': 'Sécurité inférieure à la moyenne (notamment Memphis)',
  'Fewer Fortune 500 opportunities than Texas or California': 'Moins d\'opportunités Fortune 500 qu\'au Texas/Californie',
  'Highest overall tax burden in the US (ranked 50th)': 'Fardeau fiscal le plus élevé des USA (classé 50e)',
  'Top income tax rate of 10.9% (14.8% including NYC)': 'Taux d\'impôt sur le revenu max de 10,9% (14,8% avec NYC)',
  'Most restrictive gun laws (Grade F)': 'Lois sur les armes les plus restrictives (note F)',
  'Anti-business regulatory climate (ranked 48th)': 'Climat réglementaire anti-entreprises (classé 48e)',
  'Extremely high cost of living in NYC metro': 'Coût de la vie extrêmement élevé dans le métro de NYC',
  'Net population decline (-2.6% — worst in nation)': 'Déclin démographique (-2,6% — pire du pays)',
  'Cold winters, particularly upstate': 'Hivers froids, particulièrement dans le nord',
  'Heavy union presence in construction and manufacturing': 'Forte présence syndicale dans la construction et l\'industrie',
  'Marché de l\'emploi en ingénierie limité': 'Marché de l\'emploi en ingénierie limité',
  'Salaires inférieurs à la moyenne': 'Salaires inférieurs à la moyenne',
};

// Generate French details for income/sales tax
function incomeTaxDetails(s) {
  const { name, fiscality: { incomeTax: t } } = s;
  if (t.type === 'none') {
    return `${name} est l'un des 9 États sans impôt sur le revenu des personnes physiques. Aucun impôt n'est prélevé au niveau étatique sur les salaires, revenus d'investissement ou revenus des entreprises individuelles.`;
  }
  if (t.type === 'flat') {
    return `${name} applique un taux d'imposition sur le revenu fixe de ${t.topRate}%. Ce taux unique s'applique à tous les niveaux de revenus, sans tranches progressives.`;
  }
  return `${name} applique un impôt progressif sur le revenu avec des tranches allant de ${t.ratesRange}. Le taux marginal maximal est de ${t.topRate}%, appliqué aux tranches de revenus les plus élevées.`;
}

function salesTaxDetails(s) {
  const { fiscality: { salesTax: t } } = s;
  if (t.stateRate === 0) {
    return `${s.name} ne perçoit pas de taxe de vente au niveau étatique. Le taux moyen combiné (avec taxes locales) est de ${t.avgCombinedRate}%. Les achats courants ne sont pas taxés au niveau de l'État.`;
  }
  return `${s.name} perçoit une taxe de vente d'État de ${t.stateRate}%. Avec les ajouts locaux, le taux moyen combiné atteint ${t.avgCombinedRate}%. Certains biens de première nécessité peuvent être exonérés.`;
}

data.forEach(s => {
  s.fiscality.incomeTax.details = incomeTaxDetails(s);
  s.fiscality.salesTax.details = salesTaxDetails(s);
  s.cultureAndPolitics.gunLawsDetails = translateGunLaws(s);
  s.engineerProfileScore.verdictSummary = translateVerdict(s);

  // Translate pros
  s.engineerProfileScore.pros = s.engineerProfileScore.pros.map(p => PROS_FR[p] || p);
  // Translate cons
  s.engineerProfileScore.cons = s.engineerProfileScore.cons.map(c => CONS_FR[c] || c);
});

function translateGunLaws(s) {
  const g = s.cultureAndPolitics.gunLawsGrade;
  if (['A+', 'A'].includes(g)) {
    return `${s.name} est un État « constitutional carry » — le port d'arme sans permis est autorisé pour les personnes de 21 ans et plus. Aucun permis d'État n'est requis pour l'achat de fusils ou pistolets. Les lois « Stand Your Ground » et « Castle Doctrine » sont pleinement en vigueur. Pas de vérification obligatoire des antécédents pour les ventes entre particuliers, ni de limite de capacité des chargeurs.`;
  }
  if (g === 'B') {
    return `${s.name} a des lois sur les armes relativement permissives. Le permis de port dissimulé est accessible mais requis. Les ventes entre particuliers ne nécessitent pas systématiquement de vérification des antécédents.`;
  }
  if (g === 'C') {
    return `${s.name} a des lois sur les armes modérées. Un permis est requis pour le port dissimulé avec des critères d'obtention raisonnables. Certaines vérifications d'antécédents sont obligatoires.`;
  }
  return `${s.name} a des lois sur les armes parmi les plus restrictives des États-Unis. Un permis est nécessaire pour l'achat et le port. Les vérifications universelles des antécédents sont obligatoires. Des restrictions existent sur les armes semi-automatiques et la capacité des chargeurs.`;
}

function translateVerdict(s) {
  const sc = s.engineerProfileScore.overallScore;
  const { name } = s;
  if (sc >= 80) {
    return `${name} est un choix de premier plan pour notre profil cible. La combinaison d'une fiscalité avantageuse, d'un marché de l'ingénierie dynamique et de libertés individuelles solides en fait l'une des meilleures destinations. Pour un ingénieur cherchant à maximiser son revenu net et sa liberté, ${name} mérite d'être en tête de liste.`;
  }
  if (sc >= 60) {
    return `${name} offre un bon équilibre entre opportunités d'ingénierie et qualité de vie. Quelques compromis sont nécessaires, mais l'ensemble reste solide pour un ingénieur débutant.`;
  }
  if (sc >= 40) {
    return `${name} présente des opportunités d'ingénierie correctes mais avec des inconvénients notables. La fiscalité ou le coût de la vie réduisent l'attractivité. À considérer surtout si des attaches personnelles ou professionnelles justifient le choix.`;
  }
  return `${name} n'est pas recommandé pour notre profil cible. Fiscalité élevée, marché de l'ingénierie limité ou libertés restreintes rendent ce choix difficile à justifier.`;
}

writeFileSync('./src/data/states.json', JSON.stringify(data, null, 2));
console.log('Translated to French.');
