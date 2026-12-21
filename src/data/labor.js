export const meta = {
  title: 'BENIN LABOR INSIGHTS',
  subtitle: 'Observatoire du marché du travail béninois',
  updated: '21 décembre 2026',
  disclaimer: 'Prototype indépendant. Les estimations internationales modélisées et les résultats d’enquêtes nationales sont présentés séparément.',
};

// Source secondaire : CAPPR, Le marché du travail au Bénin en 2025 (20/11/2026),
// à partir des Indicateurs du développement dans le monde / estimations modélisées BIT.
export const national2025 = {
  year: 2025,
  employed_thousands: 6539.0,
  employed_change_thousands: 197.3,
  employed_change_pct: 3.1,
  unemployment_pct: 1.6,
  youth_unemployment_pct: 2.9,
  adult_unemployment_pct: 1.2,
  activity_rate_pct: 76.4,
  employment_rate_pct: 75.1,
  women_share_employment_pct: 49.5,
  self_employed_and_contributing_family_pct: 78.5,
  sectors: [
    { name: 'Agriculture', share: 40.2, employed_thousands: 2631.4, change_thousands: 28.1, change_pct: 1.1 },
    { name: 'Industrie', share: 18.3, employed_thousands: 1197.7, change_thousands: 38.3, change_pct: 3.3 },
    { name: 'Services', share: 41.4, employed_thousands: 2709.9, change_thousands: 130.9, change_pct: 5.1 },
  ],
  by_age_sex: [
    { group: 'Jeunes 15–24 ans', men_change: 22.4, women_change: 21.3, unemployment_men: 3.2, unemployment_women: 2.6, unemployment_total: 2.9 },
    { group: 'Adultes 25 ans et +', men_change: 74.1, women_change: 79.6, unemployment_men: 1.4, unemployment_women: 1.0, unemployment_total: 1.2 },
    { group: 'Ensemble 15 ans et +', men_change: 96.5, women_change: 100.8, unemployment_men: 1.8, unemployment_women: 1.4, unemployment_total: 1.6 },
  ],
  annual_change: [
    { year: '2016', value: 173.5 }, { year: '2017', value: 183.6 }, { year: '2018', value: 196.6 },
    { year: '2019', value: 201.0 }, { year: '2020', value: 126.9 }, { year: '2021', value: 250.2 },
    { year: '2022', value: 202.4 }, { year: '2023', value: 185.0 }, { year: '2024', value: 184.2 },
    { year: '2025', value: 197.3 },
  ],
  sector_trend: [
    { year: '2015', agriculture: 43.2, industry: 16.3, services: 40.5 },
    { year: '2016', agriculture: 43.3, industry: 16.6, services: 40.1 },
    { year: '2017', agriculture: 42.9, industry: 16.9, services: 40.1 },
    { year: '2018', agriculture: 42.3, industry: 17.3, services: 40.3 },
    { year: '2019', agriculture: 42.0, industry: 17.7, services: 40.2 },
    { year: '2020', agriculture: 43.3, industry: 18.0, services: 38.7 },
    { year: '2021', agriculture: 43.4, industry: 18.1, services: 38.5 },
    { year: '2022', agriculture: 42.7, industry: 18.3, services: 39.0 },
    { year: '2023', agriculture: 42.0, industry: 18.4, services: 39.8 },
    { year: '2024', agriculture: 41.3, industry: 18.3, services: 40.5 },
    { year: '2025', agriculture: 40.2, industry: 18.3, services: 41.4 },
  ],
};

// Source primaire : ERI-ESI 2018, tableau repris dans une publication du ministère.
// Les valeurs sont des résultats d'enquête, pas des observations administratives exhaustives.
export const regional2018 = [
  { department: 'Alibori', unemployment: 0.8, underemployment_plus_unemployment: 7.3, labor_underutilization: 14.7 },
  { department: 'Atacora', unemployment: 0.9, underemployment_plus_unemployment: 7.2, labor_underutilization: 11.9 },
  { department: 'Atlantique', unemployment: 1.8, underemployment_plus_unemployment: 7.9, labor_underutilization: 15.6 },
  { department: 'Borgou', unemployment: 1.3, underemployment_plus_unemployment: 6.7, labor_underutilization: 16.2 },
  { department: 'Collines', unemployment: 1.6, underemployment_plus_unemployment: 10.5, labor_underutilization: 13.9 },
  { department: 'Couffo', unemployment: 5.8, underemployment_plus_unemployment: 15.7, labor_underutilization: 25.3 },
  { department: 'Donga', unemployment: 3.1, underemployment_plus_unemployment: 13.5, labor_underutilization: 21.1 },
  { department: 'Littoral', unemployment: 4.6, underemployment_plus_unemployment: 13.8, labor_underutilization: 19.2 },
  { department: 'Mono', unemployment: 3.7, underemployment_plus_unemployment: 13.2, labor_underutilization: 25.1 },
  { department: 'Ouémé', unemployment: 2.7, underemployment_plus_unemployment: 16.4, labor_underutilization: 23.2 },
  { department: 'Plateau', unemployment: 0.5, underemployment_plus_unemployment: 11.2, labor_underutilization: 16.3 },
  { department: 'Zou', unemployment: 1.0, underemployment_plus_unemployment: 7.1, labor_underutilization: 11.1 },
];

export const sources = [
  { id: 'cappr', name: 'CAPPR · Le marché du travail au Bénin en 2025', type: 'Synthèse secondaire', period: '2015–2025', level: 'National / comparaisons régionales', url: 'https://capprafrica.org/api/v1/publications/le-marche-du-travail-au-benin-en-2025/pdf/fr?v=1b447681', note: 'Publication du 20 novembre 2026. Les taux sont des estimations modélisées du BIT ; plusieurs effectifs et variations sont calculés par le CAPPR à partir des WDI. Certaines séries sectorielles historiques sont lues sur les graphiques et arrondies.' },
  { id: 'eri', name: 'INStaD · ERI-ESI 2018', type: 'Enquête nationale', period: '2018', level: 'Département, milieu de résidence, sexe et âge selon les tableaux', url: 'https://instad.bj/statistiques/enquetes-et-recensements', note: 'Enquête intégrée emploi et secteur informel menée avec AFRISTAT et l’UEMOA. Résultats d’enquête et non comptage exhaustif. Les indicateurs doivent être interprétés selon leurs définitions BIT.' },
  { id: 'ehcvm', name: 'INSAE / Banque mondiale · EHCVM 2021–2022', type: 'Microdonnées d’enquête', period: '2021–2022', level: 'National, domaines départementaux et urbain/rural selon plan de sondage', url: 'https://microdata.worldbank.org/catalog/6272', note: 'Enquête auprès de 8 032 ménages ; le questionnaire individuel comprend un module emploi. Les estimations exigent pondérations, plan de sondage et traitement statistique appropriés.' },
  { id: 'rge3', name: 'INStaD · Recensement général des entreprises (RGE3)', type: 'Recensement économique', period: '2023', level: 'Unités économiques', url: 'https://instad.bj/statistiques/enquetes-et-recensements', note: '252 155 unités économiques énumérées en 2023. Source utile pour contextualiser le tissu productif, mais le nombre d’unités ne doit pas être assimilé au nombre d’emplois.' },
  { id: 'wdi', name: 'Banque mondiale · World Development Indicators', type: 'Base internationale', period: 'Séries annuelles', level: 'National / comparaisons pays', url: 'https://databank.worldbank.org/source/world-development-indicators', note: 'Source de données utilisée dans le rapport CAPPR 2025. Vérifier la version et le millésime de chaque indicateur avant toute mise à jour.' },
];
