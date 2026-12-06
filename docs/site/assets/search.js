// Tiny client-side search over search-index.json (titles, headings, text).
(function () {
  var q = document.getElementById('q'), box = document.getElementById('qr'), idx = null;
  if (!q) return;
  function load(cb) { if (idx) return cb(); fetch('search-index.json').then(function (r) { return r.json(); }).then(function (j) { idx = j; cb(); }); }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function run() {
    var term = q.value.trim().toLowerCase();
    if (term.length < 2) { box.hidden = true; return; }
    var hits = [];
    idx.forEach(function (p) {
      var score = 0, href = p.s, label = p.t, snip = '';
      if (p.t.toLowerCase().indexOf(term) >= 0) score += 10;
      p.h.forEach(function (h) { if (h[1].toLowerCase().indexOf(term) >= 0 && score < 8) { score += 6; href = p.s + '#' + h[0]; label = p.t + ' › ' + h[1]; } });
      var at = p.x.toLowerCase().indexOf(term);
      if (at >= 0) { score += 2; snip = p.x.slice(Math.max(0, at - 50), at + 90); }
      if (score) hits.push({ score: score, href: href, label: label, snip: snip });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    box.innerHTML = hits.slice(0, 12).map(function (h) { return '<a href="' + h.href + '">' + esc(h.label) + (h.snip ? '<small>…' + esc(h.snip) + '…</small>' : '') + '</a>'; }).join('') || '<a>No results</a>';
    box.hidden = false;
  }
  q.addEventListener('input', function () { load(run); });
  q.addEventListener('keydown', function (e) { if (e.key === 'Escape') { q.value = ''; box.hidden = true; } if (e.key === 'Enter') { var a = box.querySelector('a[href]'); if (a) location.href = a.getAttribute('href'); } });
  document.addEventListener('keydown', function (e) { if (e.key === '/' && document.activeElement !== q) { e.preventDefault(); q.focus(); } });
  document.addEventListener('click', function (e) { if (!box.contains(e.target) && e.target !== q) box.hidden = true; });
})();
