// Nippon by Numbers — router and pages. One clear job: turn data into pages.
'use strict';

const app = document.getElementById('app');

function figureTable(figures) {
  return '<table class="figures"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>'
    + figures.map((f) => '<tr><td>' + esc(f.label) + '</td><td class="num">' + esc(f.value) + '</td><td>' + esc(f.year) + '</td><td>' + esc(f.source) + '</td></tr>').join('')
    + '</tbody></table>';
}

function pageHome() {
  return '<section class="hero"><p class="kicker">NATIONAL STATISTICS · JAPAN 日本</p>'
    + '<h1>Japan by the numbers</h1><p class="lede">' + esc(COUNTRY.tagline) + '</p>'
    + '<p class="updated">' + esc(COUNTRY.updated) + ' · Land area 377,915 sq km · Capital Tokyo · Currency yen</p></section>'
    + '<section><h2>At a glance</h2><div class="cards">'
    + KEY_STATS.map((s) => '<article class="card"><p class="card-label">' + esc(s.label) + '</p>'
      + '<p class="card-value">' + esc(s.value) + '</p><p class="card-note">' + esc(s.note) + '</p>'
      + '<p class="card-src">' + esc(s.year) + ' · ' + esc(s.source) + '</p></article>').join('')
    + '</div></section>'
    + '<section class="takeaways"><h2>Three things to know</h2><ol>'
    + '<li><strong>The population is shrinking.</strong> 123.4 million people in 2025, down from 127.1 million in 2015, and the UN projects 105 million by 2050.</li>'
    + '<li><strong>One in three people is over 65.</strong> Median age 50.2 years — the oldest large country on earth — with 1.2 children per woman.</li>'
    + '<li><strong>The economy is big, slow and indebted.</strong> $4.4 trillion of GDP growing about 1% a year, with public debt at 206.8% of GDP.</li>'
    + '</ol><p><a class="btn" href="#/people">Explore people &amp; society →</a> <a class="btn" href="#/economy">Explore the economy →</a></p></section>';
}

function pagePeople() {
  return '<section><p class="kicker">PEOPLE &amp; SOCIETY</p><h1>People &amp; society</h1>'
    + '<p class="lede">' + esc(PEOPLE.intro) + '</p></section>'
    + '<section><h2>Population, 1950–2100</h2>'
    + barChart(PEOPLE.populationSeries, { label: 'Japan population in millions' })
    + '<p class="chart-note">Millions of people. * 2050 and 2100 are UN medium-variant projections. Sources: UN World Population Prospects 2024; World Bank.</p></section>'
    + '<section><h2>Age structure, 2026</h2>' + shareBars(PEOPLE.ageStructure, '%')
    + '<p class="chart-note">' + esc(PEOPLE.ageSource) + '. The old-age share (65+) is the highest of any large country.</p></section>'
    + '<section><h2>All people figures</h2>' + figureTable(PEOPLE.figures) + '</section>';
}

function pageEconomy() {
  return '<section><p class="kicker">ECONOMY &amp; TRADE</p><h1>Economy &amp; trade</h1>'
    + '<p class="lede">' + esc(ECONOMY.intro) + '</p></section>'
    + '<section><h2>Real GDP growth, % per year</h2>'
    + barChart(ECONOMY.growthSeries, { label: 'Japan real GDP growth percent' })
    + '<p class="chart-note">* 2026 is an IMF projection. Source: IMF, Article IV Consultation 2026.</p></section>'
    + '<section><h2>What the economy makes</h2>' + donut(ECONOMY.sectors)
    + '<p class="chart-note">' + esc(ECONOMY.sectorSource) + '.</p></section>'
    + '<section><h2>Who Japan trades with, 2025</h2><div class="two-col">'
    + '<div><h3>Exports — $738B</h3>' + shareBars(ECONOMY.exportPartners, '%') + '</div>'
    + '<div><h3>Imports — $755.7B</h3>' + shareBars(ECONOMY.importPartners, '%') + '</div>'
    + '</div><p class="chart-note">Share of goods trade. ' + esc(ECONOMY.partnerSource) + '. Main export goods: transport equipment 21.0%, machinery 19.9%, electrical machinery 18.7%.</p></section>'
    + '<section><h2>All economy figures</h2>' + figureTable(ECONOMY.figures) + '</section>';
}

function pageSources() {
  return '<section><p class="kicker">SOURCES &amp; METHOD</p><h1>Sources &amp; method</h1>'
    + '<p class="lede">Every figure on this site names its source and year on the page where it appears. Figures are shown exactly as the source published them; nothing is estimated by this site.</p></section>'
    + '<section><ul class="sources">'
    + SOURCES.map((s) => '<li><strong>' + esc(s.name) + '</strong><br>' + esc(s.what)
      + (s.link ? '<br><a href="' + s.link + '" target="_blank" rel="noopener">Open the source</a>' : '') + '</li>').join('')
    + '</ul></section>'
    + '<section><h2>How to read this site</h2><ul>'
    + '<li>Years marked * in charts are projections, not observed data.</li>'
    + '<li>Where two reputable sources disagree (for example fertility, 1.2 by the World Bank vs 1.41 by the CIA Factbook), the site shows the World Bank figure and says so in the table.</li>'
    + '<li>Figures were checked on 27 Nov 2026. Statistics are revised; check the named source for the latest release.</li>'
    + '</ul></section>';
}

function route() {
  const hash = location.hash || '#/';
  let html;
  if (hash.startsWith('#/people')) html = pagePeople();
  else if (hash.startsWith('#/economy')) html = pageEconomy();
  else if (hash.startsWith('#/sources')) html = pageSources();
  else html = pageHome();
  app.innerHTML = html;
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', (hash === '#/' || hash === '') ? href === '#/' : href === hash.split('?')[0]);
  });
  window.scrollTo(0, 0);
}

addEventListener('hashchange', route);
route();
