#!/usr/bin/env node
// Builds the Clawd Chain docs site: content/*.md -> public/*.html. No dependencies.
// Run: node docs/site/build.js   (output is committed so the explorer image can serve it)
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = __dirname, OUT = path.join(ROOT, 'public'), CONTENT = path.join(ROOT, 'content');
const REPO = path.join(ROOT, '..', '..');
const SITE = 'https://docs.clawdchain.trade';
const SOURCE = 'https://github.com/themusebook/clawd-chain';

// Navigation: [section, [slug, title]...]. Slug "index" is the home page.
const NAV = [
  ['Get started', [['index', 'Overview'], ['quickstart', 'Quickstart'], ['wallets', 'Wallets'], ['network', 'Network endpoints'], ['faucet', 'Faucet']]],
  ['The chain', [['alpenglow', 'Alpenglow consensus'], ['pq-registry', 'Post-quantum key registry'], ['anchor-runtime', 'Anchor-compatible runtime'], ['programs', 'Programs on chain'], ['validators', 'Validators and operators']]],
  ['Build', [['sdk', 'SDK (Rust and JS)'], ['api', 'API reference'], ['mcp', 'MCP server and agents'], ['explorer', 'Explorer'], ['skill', 'Agent skill (SKILL.md)']]],
  ['Apps', [['payments', 'Payments (x402)'], ['shield', 'Shield'], ['mint', 'Public mint'], ['launch', 'Launchpad'], ['airdrop', 'Airdrop preview'], ['percolator', 'Percolator perps'], ['ore', 'ORE mining']]],
  ['Reference', [['faq', 'FAQ'], ['changelog', 'Changelog'], ['to-verify', 'Open questions']]],
];
const PAGES = NAV.flatMap(([, items]) => items);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = s => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[`*]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
      const ext = /^https?:/.test(u);
      return `<a href="${u}"${ext ? ' rel="noopener"' : ''}>${t}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/(^|[\s(])(https:\/\/[^\s<)]+[^\s<).,;:])/g, '$1<a href="$2" rel="noopener">$2</a>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
}

function md(src) {
  const lines = src.split('\n'), out = [], toc = [];
  let i = 0;
  const isTable = l => /^\|.*\|\s*$/.test(l);
  while (i < lines.length) {
    const l = lines[i];
    const fence = l.match(/^(`{3,})(.*)$/);
    if (fence) {
      const lang = fence[2].trim(); const buf = []; i++;
      while (i < lines.length && lines[i].trim() !== fence[1]) buf.push(lines[i++]);
      i++; out.push(`<pre><code${lang ? ` class="lang-${esc(lang)}"` : ''}>${esc(buf.join('\n'))}</code></pre>`); continue;
    }
    const h = l.match(/^(#{1,4})\s+(.*)$/);
    if (h) { const n = h[1].length, id = slugify(h[2]); if (n === 2 || n === 3) toc.push([n, id, h[2]]);
      out.push(`<h${n} id="${id}">${inline(h[2])}${n > 1 ? ` <a class="anchor" href="#${id}">#</a>` : ''}</h${n}>`); i++; continue; }
    if (/^---\s*$/.test(l)) { out.push('<hr>'); i++; continue; }
    if (/^<\/?(div|details|summary|aside|p|table|section)/.test(l)) { out.push(l); i++; continue; }
    if (isTable(l) && i + 1 < lines.length && /^\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const cells = r => r.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => inline(c.trim().replace(/\\\|/g, '|')));
      const head = cells(l); i += 2; const rows = [];
      while (i < lines.length && isTable(lines[i])) rows.push(cells(lines[i++]));
      out.push(`<div class="table"><table><thead><tr>${head.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^>\s?/.test(l)) { const buf = []; while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      const m = buf[0].match(/^\[!(NOTE|WARNING|VERIFY)\]\s*/); let kind = 'note';
      if (m) { kind = m[1].toLowerCase(); buf[0] = buf[0].slice(m[0].length); }
      out.push(`<blockquote class="${kind}">${md(buf.join('\n')).html}</blockquote>`); continue; }
    if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
      const ordered = /^\s*\d+\./.test(l); const items = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        let item = lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, '');
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) item += ' ' + lines[i++].trim();
        items.push(`<li>${inline(item)}</li>`);
      }
      out.push(`<${ordered ? 'ol' : 'ul'}>${items.join('')}</${ordered ? 'ol' : 'ul'}>`); continue;
    }
    if (!l.trim()) { i++; continue; }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(```|#{1,4}\s|>|\s*([-*]|\d+\.)\s+|---\s*$|<\/?(div|details))/.test(lines[i]) && !isTable(lines[i])) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return { html: out.join('\n'), toc };
}

// Generated blocks ------------------------------------------------------------
function openapiBlock() {
  const spec = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'openapi.snapshot.json'), 'utf8'));
  const base = (spec.servers && spec.servers[0] && spec.servers[0].url) || '';
  const rows = [];
  for (const [p, item] of Object.entries(spec.paths)) {
    const itemServer = item.servers && item.servers[0] && item.servers[0].url;
    for (const [m, op] of Object.entries(item)) {
      if (!op || typeof op !== 'object' || Array.isArray(op)) continue;
      const server = (op.servers && op.servers[0] && op.servers[0].url) || itemServer || base;
      const params = (op.parameters || []).filter(x => x && x.name).map(x => `\`${x.name}\`${x.in ? ' (' + x.in + ')' : ''}`).join(', ') || '—';
      rows.push(`| \`${m.toUpperCase()}\` | \`${server}${p}\` | ${(op.summary || '').replace(/\|/g, '\\|')} | ${params} |`);
    }
  }
  return ['| Method | URL | Summary | Parameters |', '|---|---|---|---|', ...rows].join('\n');
}
function liveBlock(name) {
  const f = path.join(ROOT, 'data', 'live', name);
  return '```json\n' + fs.readFileSync(f, 'utf8').trim() + '\n```';
}
function expand(src) {
  return src.replace(/\{\{openapi\}\}/g, openapiBlock).replace(/\{\{live:([\w.-]+)\}\}/g, (_, n) => liveBlock(n))
    .replace(/\{\{file:([\w./-]+)\}\}/g, (_, f) => fs.readFileSync(path.join(REPO, f), 'utf8'));
}

function frontMatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/); const meta = {};
  if (!m) return [meta, src];
  for (const line of m[1].split('\n')) { const kv = line.match(/^(\w+):\s*(.*)$/); if (kv) meta[kv[1]] = kv[2]; }
  return [meta, src.slice(m[0].length)];
}

const LOGO = fs.readFileSync(path.join(REPO, 'explorer', 'public', 'logo.svg'), 'utf8');
function layout(slug, title, desc, body, toc) {
  const href = s => (s === 'index' ? './' : s);
  const nav = NAV.map(([sec, items]) => `<div class="nav-sec"><div class="nav-h">${esc(sec)}</div>${items.map(([s, t]) => `<a href="${href(s)}"${s === slug ? ' class="on" aria-current="page"' : ''}>${esc(t)}</a>`).join('')}</div>`).join('');
  const idx = PAGES.findIndex(([s]) => s === slug), prev = PAGES[idx - 1], next = PAGES[idx + 1];
  const tocHtml = toc.length > 2 ? `<nav class="toc"><div class="nav-h">On this page</div>${toc.map(([n, id, t]) => `<a class="l${n}" href="#${id}">${inline(t)}</a>`).join('')}</nav>` : '';
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} · Clawd Chain docs</title><meta name="description" content="${esc(desc || title)}">
<link rel="canonical" href="${SITE}/${slug === 'index' ? '' : slug}"><link rel="icon" href="logo.svg" type="image/svg+xml"><link rel="stylesheet" href="style.css">
<link rel="alternate" type="text/plain" href="llms.txt" title="llms.txt"></head><body>
<header class="top"><button class="menu" aria-label="Menu" onclick="document.body.classList.toggle('nav-open')">☰</button><a class="brand" href="./">${LOGO}<span>Clawd Chain <b>docs</b></span></a>
<input id="q" type="search" placeholder="Search docs…" aria-label="Search docs" autocomplete="off"><div id="qr" hidden></div>
<nav class="links"><a href="https://clawdchain.trade">Site</a><a href="https://explorer.clawdchain.trade">Explorer</a><a href="https://faucet.clawdchain.trade">Faucet</a><a href="${SOURCE}">GitHub</a></nav></header>
<div class="banner">Test network · CLAWD has no monetary value · state may be reset</div>
<div class="wrap"><aside class="side">${nav}</aside><main><article>${body}</article>
<div class="pn">${prev ? `<a href="${href(prev[0])}">← ${esc(prev[1])}</a>` : '<span></span>'}${next ? `<a href="${href(next[0])}">${esc(next[1])} →</a>` : ''}</div>
<footer>Clawd Chain docs · <a href="${SOURCE}/tree/main/docs/site/content/${slug}.md">Page source</a> · <a href="llms.txt">llms.txt</a> · <a href="SKILL.md">SKILL.md</a> · Facts marked <span class="tv">to verify</span> are unconfirmed.</footer></main>${tocHtml}</div>
<script src="search.js" defer></script></body></html>\n`;
}

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const index = [], full = [];
  for (const [slug, navTitle] of PAGES) {
    const file = path.join(CONTENT, slug + '.md');
    if (!fs.existsSync(file)) throw new Error('missing page ' + file);
    const [meta, raw] = frontMatter(fs.readFileSync(file, 'utf8'));
    const src = expand(raw);
    const { html, toc } = md(src);
    const title = meta.title || navTitle;
    const body = html.split(/(<pre>[\s\S]*?<\/pre>)/).map((part, n) => n % 2 ? part : part.replace(/(?<![\w-])to verify(?![\w-])/g, '<span class="tv">to verify</span>')).join('');
    fs.writeFileSync(path.join(OUT, slug + '.html'), layout(slug, title, meta.description, body, toc));
    const text = src.replace(/```[\s\S]*?```/g, ' ').replace(/[#*`>|]/g, ' ').replace(/\s+/g, ' ').trim();
    index.push({ s: slug === 'index' ? './' : slug, t: title, h: toc.map(x => [x[1], x[2].replace(/[`*]/g, '')]), x: text.slice(0, 4000) });
    full.push(`\n\n# ${title}\nURL: ${SITE}/${slug === 'index' ? '' : slug}\n\n${src.trim()}`);
  }
  fs.writeFileSync(path.join(OUT, 'search-index.json'), JSON.stringify(index));
  for (const f of ['style.css', 'search.js']) fs.copyFileSync(path.join(ROOT, 'assets', f), path.join(OUT, f));
  fs.copyFileSync(path.join(REPO, 'explorer', 'public', 'logo.svg'), path.join(OUT, 'logo.svg'));
  fs.copyFileSync(path.join(REPO, 'docs', 'backpack-listing', 'logos', 'clawd-chain-icon-256.png'), path.join(OUT, 'clawd-chain-icon-256.png'));
  fs.copyFileSync(path.join(REPO, 'SKILL.md'), path.join(OUT, 'SKILL.md'));
  fs.copyFileSync(path.join(ROOT, 'data', 'openapi.snapshot.json'), path.join(OUT, 'openapi.snapshot.json'));
  const llms = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8')
    + '\n## Pages\n\n' + PAGES.map(([s, t]) => `- [${t}](${SITE}/${s === 'index' ? '' : s})`).join('\n') + '\n';
  fs.writeFileSync(path.join(OUT, 'llms.txt'), llms);
  fs.writeFileSync(path.join(OUT, 'llms-full.txt'), '# Clawd Chain docs (full text)\n' + full.join('\n') + '\n');
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map(([s]) => `  <url><loc>${SITE}/${s === 'index' ? '' : s}</loc></url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, '404.html'), layout('404', 'Not found', 'Page not found', '<h1>Page not found</h1><p>Try the <a href="./">overview</a> or the search box.</p>', []));
  return PAGES.length;
}
module.exports = { build, md, PAGES, NAV };
if (require.main === module) console.log('built', build(), 'pages into', path.relative(process.cwd(), OUT));
