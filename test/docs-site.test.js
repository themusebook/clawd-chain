// Docs site: generated pages exist, the explorer serves them at /docs/ and on the docs host, and /SKILL.md works.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const http = require('http');
const { PAGES } = require('../docs/site/build.js');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'docs', 'site', 'public');

function get(port, p, host) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port, path: p, headers: host ? { host } : {} }, res => {
      let body = ''; res.on('data', d => { body += d; }); res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
    }).on('error', reject);
  });
}

test('every page in the nav is built and the build is current', () => {
  for (const [slug] of PAGES) assert.ok(fs.existsSync(path.join(PUBLIC, slug + '.html')), slug);
  for (const f of ['llms.txt', 'llms-full.txt', 'SKILL.md', 'style.css', 'search.js', 'search-index.json', 'sitemap.xml', '404.html']) assert.ok(fs.existsSync(path.join(PUBLIC, f)), f);
  assert.strictEqual(fs.readFileSync(path.join(PUBLIC, 'SKILL.md'), 'utf8'), fs.readFileSync(path.join(ROOT, 'SKILL.md'), 'utf8'), 'run node docs/site/build.js');
});

test('internal links point at built pages', () => {
  const names = new Set(fs.readdirSync(PUBLIC));
  for (const f of names) {
    if (!f.endsWith('.html') || f === '404.html') continue;
    const html = fs.readFileSync(path.join(PUBLIC, f), 'utf8');
    for (const [, href] of html.matchAll(/href="([^"#]*)(?:#[^"]*)?"/g)) {
      if (!href || /^(https?:|mailto:)/.test(href)) continue;
      const target = href === './' ? 'index.html' : (path.extname(href) ? href : href + '.html');
      assert.ok(names.has(target), `${f} links to missing ${href}`);
    }
  }
});

test('copy rules: no banned phrases, no private repo names', () => {
  const text = fs.readdirSync(PUBLIC).filter(f => /\.(html|txt|md)$/.test(f)).map(f => fs.readFileSync(path.join(PUBLIC, f), 'utf8')).join('\n');
  assert.doesNotMatch(text, /Anza SVM Kit/i);
  assert.doesNotMatch(text, /world'?s first|\bthe first (SVM|chain|blockchain|network)/i);
  assert.doesNotMatch(text, /\bmolt\b/i);
  assert.doesNotMatch(text, /(PRIVATE KEY|sk-[A-Za-z0-9]{20}|ghp_[A-Za-z0-9]{20}|hf_[A-Za-z0-9]{20})/);
});

test('explorer serves /docs/, the docs host and /SKILL.md', async () => {
  const port = 20000 + Math.floor(Math.random() * 20000);
  const proc = spawn(process.execPath, [path.join(ROOT, 'explorer', 'server.js')], { env: { ...process.env, PORT: String(port), DOCS_DIR: PUBLIC }, stdio: 'ignore' });
  try {
    for (let i = 0; i < 50; i++) { try { await get(port, '/health'); break; } catch { await new Promise(r => setTimeout(r, 100)); } }
    const redirect = await get(port, '/docs');
    assert.strictEqual(redirect.status, 301); assert.strictEqual(redirect.headers.location, '/docs/');
    const home = await get(port, '/docs/');
    assert.strictEqual(home.status, 200); assert.match(home.body, /Clawd Chain documentation/);
    const quick = await get(port, '/docs/quickstart');
    assert.strictEqual(quick.status, 200); assert.match(quick.body, /<h1[^>]*>Quickstart/);
    assert.strictEqual((await get(port, '/docs/llms.txt')).status, 200);
    assert.strictEqual((await get(port, '/docs/..%2fserver.js')).status, 404);
    assert.strictEqual((await get(port, '/docs/nope')).status, 404);
    const skill = await get(port, '/SKILL.md');
    assert.strictEqual(skill.status, 200); assert.match(skill.body, /^---\nname: clawd-chain/);
    const docsHost = await get(port, '/', 'docs.clawdchain.trade');
    assert.strictEqual(docsHost.status, 200); assert.match(docsHost.body, /Clawd Chain documentation/);
    const docsNet = await get(port, '/network', 'docs.clawdchain.trade');
    assert.match(docsNet.body, /<h1[^>]*>Network endpoints/);
    const site = await get(port, '/alpenglow');
    assert.strictEqual(site.status, 200); assert.doesNotMatch(site.body, /Clawd Chain documentation/);
  } finally { proc.kill(); }
});
