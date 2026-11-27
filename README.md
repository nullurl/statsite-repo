# Nippon by Numbers — Japan national statistics

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/nullurl/statsite-repo/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/nullurl/statsite-repo/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A working national statistics site for Japan: an overview with six headline
figures, a People &amp; society section (population chart 1950–2100, age
structure, ten sourced figures) and an Economy &amp; trade section (GDP
growth chart, sector donut, trade partners, twelve sourced figures), plus a
Sources &amp; method page naming where every number came from.

- **Honesty rule:** every figure was read by the agent in this build session
  (27 Nov 2026) from the World Bank, the IMF, the UN, the CIA World Factbook
  or Japan's MHLW, and each figure shows its value, year and source on the
  page. Projections are labelled as projections; where two sources disagree
  the site says so.
- **Tech:** plain static files under `app/`, no build step, no framework, no
  network — charts are hand-built SVG from the data. `app/index.html` opens
  in desktop Chrome and on a phone and works offline.

Built for the [national statistics site bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539) on make.fun.
