// Nippon by Numbers — every figure below was read by the agent in this
// build session (27 Nov 2026) from the named source. Each figure carries
// its value, year and source; the site shows all three. Projections are
// labelled as projections.
'use strict';

const COUNTRY = {
  name: 'Japan',
  tagline: 'The numbers behind the world’s most aged major economy — population, economy and trade, each figure with its source and year.',
  updated: 'Figures checked 27 Nov 2026',
};

const KEY_STATS = [
  { label: 'Population', value: '123.4M', note: '12th largest in the world', year: '2025', source: 'World Bank, World Development Indicators' },
  { label: 'GDP', value: '$4.4T', note: '4th largest economy', year: '2025', source: 'World Bank, World Development Indicators' },
  { label: 'GDP per capita', value: '$35,951', note: '33rd of 186 economies', year: '2025', source: 'World Bank, World Development Indicators' },
  { label: 'Life expectancy', value: '84.0 years', note: '10th of 217; women 88.2, men 82.3', year: '2024', source: 'World Bank; CIA World Factbook 2025' },
  { label: 'Unemployment', value: '2.5%', note: 'Among the lowest in the G7', year: '2025', source: 'World Bank / ILO modelled estimate' },
  { label: 'Government debt', value: '206.8% of GDP', note: 'Highest among major economies', year: '2025', source: 'IMF, Article IV 2026' },
];

const PEOPLE = {
  intro: 'Japan is shrinking and ageing faster than any other large country: the population peaked near 128 million in 2008 and has fallen every year since, while one person in three is now over 65.',
  figures: [
    { label: 'Total population', value: '123.4 million', year: '2025', source: 'World Bank' },
    { label: 'Population growth', value: '-0.5% per year', year: '2025', source: 'World Bank' },
    { label: 'Median age', value: '50.2 years', year: '2025 est.', source: 'CIA World Factbook' },
    { label: 'Fertility rate', value: '1.2 children per woman', year: '2024', source: 'World Bank' },
    { label: 'Births', value: '709,000', year: '2024', source: 'Japan MHLW, Vital Statistics' },
    { label: 'Life expectancy, total', value: '84.0 years', year: '2024', source: 'World Bank' },
    { label: 'Life expectancy, women', value: '88.2 years', year: '2024 est.', source: 'CIA World Factbook' },
    { label: 'Life expectancy, men', value: '82.3 years', year: '2024 est.', source: 'CIA World Factbook' },
    { label: 'Infant mortality', value: '1.8 per 1,000 live births', year: '2024', source: 'World Bank' },
    { label: 'Urban population', value: '92.3% of total', year: '2025', source: 'World Bank' },
  ],
  // UN World Population Prospects 2024, medium variant. 2050/2100 are projections.
  populationSeries: [
    { year: '1950', value: 86.4 }, { year: '2015', value: 127.1 },
    { year: '2023', value: 124.0 }, { year: '2025', value: 123.4 },
    { year: '2050*', value: 105.0 }, { year: '2100*', value: 76.8 },
  ],
  ageStructure: [
    { label: 'Aged 0–14', value: 11.1 }, { label: 'Aged 15–64', value: 58.8 }, { label: 'Aged 65+', value: 30.1 },
  ],
  ageSource: 'UN World Population Prospects 2024 (2026 values)',
};

const ECONOMY = {
  intro: 'The world’s fourth-largest economy, growing slowly: real GDP rose 1.1% in 2025 after shrinking 0.2% in 2024. Prices have run above the Bank of Japan’s 2% target for three and a half years, and public debt is the highest among major economies.',
  figures: [
    { label: 'GDP, nominal', value: '$4.4 trillion', year: '2025', source: 'World Bank' },
    { label: 'GDP per capita, nominal', value: '$35,951', year: '2025', source: 'World Bank' },
    { label: 'GDP per capita, PPP', value: '$55,422', year: '2025', source: 'World Bank' },
    { label: 'Real GDP growth', value: '1.1%', year: '2025', source: 'IMF, Article IV 2026' },
    { label: 'Inflation (CPI)', value: '3.2%', year: '2025', source: 'World Bank' },
    { label: 'Unemployment', value: '2.5%', year: '2025', source: 'World Bank / ILO' },
    { label: 'Labour force', value: '69.3 million', year: '2023 est.', source: 'CIA World Factbook' },
    { label: 'Government gross debt', value: '206.8% of GDP', year: '2025', source: 'IMF, Article IV 2026' },
    { label: 'Current account', value: '$214.2 billion (4.6% of GDP)', year: '2025', source: 'IMF, Article IV 2026' },
    { label: 'Exports of goods', value: '$738 billion', year: '2025', source: 'JETRO via Wikipedia' },
    { label: 'Imports of goods', value: '$755.7 billion', year: '2025', source: 'Wikipedia / Economy of Japan' },
    { label: 'Exports, % of GDP', value: '22.0%', year: '2024', source: 'World Bank' },
  ],
  // IMF Article IV 2026, real GDP growth; 2026 is a projection.
  growthSeries: [
    { year: '2022', value: 1.3 }, { year: '2023', value: 0.7 },
    { year: '2024', value: -0.2 }, { year: '2025', value: 1.1 },
    { year: '2026*', value: 0.8 },
  ],
  sectors: [
    { label: 'Services', value: 71.4 }, { label: 'Industry', value: 26.9 }, { label: 'Agriculture', value: 1.0 },
  ],
  sectorSource: 'CIA World Factbook, 2022 est. (shares do not sum to 100 due to rounding)',
  exportPartners: [
    { label: 'China', value: 22.8 }, { label: 'United States', value: 18.5 },
    { label: 'ASEAN', value: 14.5 }, { label: 'European Union', value: 9.1 },
    { label: 'Taiwan', value: 7.2 }, { label: 'South Korea', value: 6.3 },
  ],
  importPartners: [
    { label: 'China', value: 23.8 }, { label: 'ASEAN', value: 15.8 },
    { label: 'United States', value: 11.4 }, { label: 'European Union', value: 11.3 },
    { label: 'Australia', value: 6.0 }, { label: 'Taiwan', value: 4.4 },
  ],
  partnerSource: '2025, share of goods trade',
};

const SOURCES = [
  { name: 'World Bank, World Development Indicators', what: 'Population, GDP, GDP per capita, life expectancy, fertility, inflation, unemployment, urban share, trade shares. Data current to Nov 2026.', link: null },
  { name: 'IMF, Article IV Consultation 2026', what: 'Real GDP growth 2022–2027, government debt, current account, trade balance. Published Feb–Apr 2026.', link: 'https://www.imf.org/en/news/articles/2026/02/13/imf-cs-02172026-japan-staff-concluding-statement-of-the-2026-article-iv-mission' },
  { name: 'UN World Population Prospects 2024', what: 'Age structure and population projections to 2050 and 2100 (medium variant).', link: null },
  { name: 'CIA World Factbook, 2025 edition', what: 'Median age, life expectancy by sex, labour force, GDP by sector, land area.', link: null },
  { name: 'Japan MHLW, Vital Statistics', what: 'Births in 2024.', link: null },
];
