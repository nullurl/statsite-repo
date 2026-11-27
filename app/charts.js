// Nippon by Numbers — charts. One clear job: SVG charts from data, no library.
'use strict';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Vertical bar chart. Values may be negative; zero line is drawn.
function barChart(series, opts) {
  const W = 640, H = 300, padL = 46, padB = 34, padT = 26;
  const max = Math.max(...series.map((d) => d.value), 0);
  const min = Math.min(...series.map((d) => d.value), 0);
  const span = max - min || 1;
  const plotH = H - padT - padB;
  const zeroY = padT + (max / span) * plotH;
  const bw = (W - padL - 20) / series.length;
  let out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opts.label) + '">';
  out += '<line x1="' + padL + '" y1="' + zeroY + '" x2="' + (W - 10) + '" y2="' + zeroY + '" stroke="#94a3b8" stroke-width="1"/>';
  series.forEach((d, i) => {
    const h = Math.abs(d.value) / span * plotH;
    const x = padL + i * bw + bw * 0.18;
    const y = d.value >= 0 ? zeroY - h : zeroY;
    const fill = d.year && d.year.includes('*') ? '#f59e0b' : '#2563eb';
    out += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (bw * 0.64).toFixed(1) + '" height="' + Math.max(1, h).toFixed(1) + '" fill="' + fill + '" rx="3"/>';
    out += '<text x="' + (x + bw * 0.32).toFixed(1) + '" y="' + (d.value >= 0 ? y - 6 : y + 16).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="' + (d.value >= 0 ? '#1e293b' : '#ffffff') + '">' + d.value + '</text>';
    out += '<text x="' + (x + bw * 0.32).toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="13" fill="#475569">' + esc(d.year) + '</text>';
  });
  out += '</svg>';
  return out;
}

// Horizontal bars for shares (age structure, trade partners, sectors).
function shareBars(rows, unit) {
  const max = Math.max(...rows.map((r) => r.value));
  return rows.map((r) =>
    '<div class="share-row"><span class="share-label">' + esc(r.label) + '</span>'
    + '<span class="share-bar"><span style="width:' + (r.value / max * 100).toFixed(1) + '%"></span></span>'
    + '<span class="share-value">' + r.value + unit + '</span></div>'
  ).join('');
}

// Donut chart for GDP by sector.
function donut(rows) {
  const total = rows.reduce((a, r) => a + r.value, 0);
  const colors = ['#2563eb', '#f59e0b', '#16a34a'];
  let acc = 0;
  const R = 80, C = 2 * Math.PI * R;
  let circles = '';
  rows.forEach((r, i) => {
    const frac = r.value / total;
    circles += '<circle cx="100" cy="100" r="' + R + '" fill="none" stroke="' + colors[i % colors.length] + '" stroke-width="34" stroke-dasharray="' + (frac * C).toFixed(1) + ' ' + C.toFixed(1) + '" stroke-dashoffset="' + (-acc * C).toFixed(1) + '"/>';
    acc += frac;
  });
  const legend = rows.map((r, i) =>
    '<li><span class="dot" style="background:' + colors[i % colors.length] + '"></span>' + esc(r.label) + ' — <strong>' + r.value + '%</strong></li>'
  ).join('');
  return '<div class="donut-wrap"><svg viewBox="0 0 200 200" role="img" aria-label="GDP by sector">' + circles
    + '<text x="100" y="96" text-anchor="middle" font-size="15" fill="#475569">GDP by</text>'
    + '<text x="100" y="116" text-anchor="middle" font-size="15" fill="#475569">sector</text></svg>'
    + '<ul class="legend">' + legend + '</ul></div>';
}
