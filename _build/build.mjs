// Builds the search pages, sitemap.xml and robots.txt from the menu in index.html.
//   node _build/build.mjs          rebuild
//   node _build/build.mjs --check  only report whether anything is out of date
// No installs needed. The wording for each page is in pages.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from './pages.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://juniorspizzakebab.com.au';
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const must = (m, what) => { if (!m) throw new Error('Could not find ' + what + ' in index.html'); return m; };
const strip = h => h.replace(/<[^>]+>/g, '').replace(/&mdash;/g, '—').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const abs = h => h.replace(/ src="(?!\/|https?:)/g, ' src="/')
  .replace(/ srcset="([^"]+)"/g, (_, v) => ` srcset="${v.split(', ').map(p => p.startsWith('/') ? p : '/' + p).join(', ')}"`);

/* ---- read the menu ---- */
const CARD = {
  mcard: /<article class="mcard">[\s\S]*?<\/article>/g,
  figure: /<figure>[\s\S]*?<\/figure>/g,
  kb: /<div class="kb"[^>]*><div>[\s\S]*?<\/div><b>[^<]*<\/b><\/div>/g,
  ln: /<div class="ln">[\s\S]*?<\/div>/g
};
const nameOf = (kind, h) => {
  const re = kind === 'mcard' || kind === 'kb' ? /<h3>([^<]*)/ : /<span>([^<]*)/;
  return strip(must(h.match(re), 'an item name')[1]);
};
const menu = {};
for (const m of home.matchAll(/<section class="msec" id="([^"]+)">([\s\S]*?)<\/section>/g)) {
  const items = [];
  for (const [kind, re] of Object.entries(CARD)) for (const c of m[2].matchAll(re)) {
    const name = nameOf(kind, c[0]);
    const key = `${m[1]}:${name}`.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    items.push({ kind, name, veg: /class="tg v"/.test(c[0]), hot: /class="tg h"/.test(c[0]),
      sizes: [...c[0].matchAll(/<div class="pl"><b>([^<]*)/g)].map(x => strip(x[1])),
      html: abs(c[0]).replace(/^<(\w+)/, `<$1 data-item="${key}"`) });
  }
  menu[m[1]] = { items, inner: m[2], head: must(m[2].match(/<div class="msh">[\s\S]*?<\/div>/), 'heading of ' + m[1])[0] };
}
const pick = (id, names) => names.map(n => must(menu[id].items.find(i => i.name === n), `"${n}" in ${id}`));
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
const all = id => menu[id].items;

/* ---- one menu section, whole or just some items ---- */
const WRAP = { pizzas: 'mgrid', gourmet: 'mgrid', deals: 'kbs', kebabs: 'kpp', platters: 'kpp', hsp: 'hspp', sides: 'pp', parma: 'kpp' };
function section(id, { only, title, note } = {}) {
  const items = only ? pick(id, only) : all(id);
  const cls = must(menu[id].inner.match(new RegExp(`class="(${WRAP[id]}[^"]*)"`)), WRAP[id])[1];
  const cards = items.filter(i => i.kind !== 'ln').map(i => i.html).join('\n');
  const lines = items.filter(i => i.kind === 'ln').map(i => i.html).join('');
  const head = title ? `<div class="msh"><h2>${title}</h2>${note ? `<span>${note}</span>` : ''}</div>` : menu[id].head;
  let body = `<div class="${cls}">\n${cards}\n</div>`;
  if (id === 'hsp') body = `<div class="hsp">${must(menu.hsp.inner.match(/<h3>[^<]*<\/h3><p>[\s\S]*?<\/p>/), 'HSP description')[0]}${body}</div>`;
  if (lines) body += `<div class="lns">${lines}</div>`;
  return `<section class="msec" id="${id}">${head}${body}</section>`;
}

/* ---- parts shared with the homepage, so there is one copy to edit ---- */
const footer = abs(must(home.match(/<footer class="foot"[\s\S]*?<\/footer>/), 'footer')[0]);
const actbar = must(home.match(/<nav class="actbar"[\s\S]*?<\/nav>/), 'action bar')[0];
const explore = must(home.match(/<section class="explore"[\s\S]*?<\/section>/), 'explore links')[0];
const allergy = must(home.match(/<p[^>]*>We do our best to cater[\s\S]*?<\/p>/), 'allergy note')[0];
const logo = abs(must(home.match(/<a class="brand" href="#top">([\s\S]*?)<\/a>/), 'logo')[1]);
const online = must(home.match(/href="(https:\/\/order\.online\/[^"]+)"/), 'ordering link')[1];
const dash = must(home.match(/href="(https:\/\/www\.doordash\.com\/[^"]+)"/), 'DoorDash link')[1];
const ext = 'target="_blank" rel="noopener"';

function render(p) {
  const url = `${SITE}/${p.slug}/`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url, url, name: p.h1, description: p.description, inLanguage: 'en-AU',
      about: { '@id': SITE + '/#restaurant' }, primaryImageOfPage: `${SITE}/og/${p.og}.jpg` },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: p.crumb, item: url }] }] };
  const e = s => s.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');
  const others = explore.replace(new RegExp(`\\s*<li><a href="/${p.slug}/">[\\s\\S]*?</li>`), '').replace('Find what you feel like', 'More from the menu');
  const body = p.body({ section, all, pick, list, allergy, online, dash, ext });
  return `<!doctype html>
<!-- Built by _build/build.mjs. Edit _build/pages.mjs or the homepage menu, not this file. -->
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(p.title)}</title>
<meta name="description" content="${e(p.description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Juniors Pizza &amp; Kebab">
<meta property="og:locale" content="en_AU">
<meta property="og:title" content="${e(p.title)}">
<meta property="og:description" content="${e(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og/${p.og}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${e(p.photo.alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1B0F09">
<link rel="icon" href="/logo.jpg" type="image/jpeg">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
<link rel="preload" href="/fonts/karla.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/anton.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site.css">
</head>
<body>

<header class="topnav">
  <div class="wrap">
    <a class="brand" href="/">${logo}</a>
    <nav aria-label="Main">
      <a href="/#menu">Full menu</a>
      <a href="${online}" ${ext}>Order pickup</a>
      <a href="${dash}" ${ext}>Delivery</a>
      <a href="/#loyalty">Loyalty card</a>
      <a href="#location">Location</a>
    </nav>
    <a class="call" href="tel:+61395534025">Call to order</a>
  </div>
</header>

<main>
<div class="page-hero">
  <div class="wrap">
    <div>
      <p class="crumbs"><a href="/">Home</a> / ${e(p.crumb)}</p>
      <h1>${e(p.h1)}</h1>
      <p class="lede">${p.lede}</p>
      <div class="ctas">
        ${p.callFirst ? `<a class="btn btn-primary" href="tel:+61395534025">Call (03) 9553 4025</a>
        <a class="btn btn-ghost" href="${online}" ${ext}>Order pickup online</a>` : `<a class="btn btn-primary" href="${online}" ${ext}>Order pickup online</a>
        <a class="btn btn-ghost" href="tel:+61395534025">Call (03) 9553 4025</a>
        <a class="btn btn-ghost" href="${dash}" ${ext}>Get delivery on DoorDash</a>`}
      </div>
    </div>
    <div class="pic"><img src="/img/${p.photo.img}-960.webp" srcset="/img/${p.photo.img}-480.webp 480w, /img/${p.photo.img}-720.webp 720w, /img/${p.photo.img}-960.webp 960w" sizes="(max-width:700px) 92vw, 400px" width="960" height="640" alt="${e(p.photo.alt)}" fetchpriority="high"></div>
  </div>
</div>
${body}
${others}
</main>

<section class="order-cta">
  <h2>Ready to order?</h2>
  <p>Order pickup online, get delivery on DoorDash, or call us and we'll have it ready.</p>
  <a class="btn btn-primary" href="${online}" ${ext}>Order pickup online</a>
  <a class="btn btn-primary" href="${dash}" ${ext}>Get delivery on DoorDash</a>
  <a class="btn btn-ghost" href="tel:+61395534025">Call to order: (03) 9553 4025</a>
</section>

${footer}

${actbar.replace('href="#menu"', 'href="/#menu"')}

<div id="lb" aria-hidden="true"><img alt=""></div>
<script src="/site.js" defer></script>
<script src="/order.js" defer></script>
</body>
</html>
`;
}

const out = {};
for (const p of pages) out[`${p.slug}/index.html`] = render(p);
out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...pages.map(p => `/${p.slug}/`)].map(u => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}
</urlset>
`;
out['robots.txt'] = `User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;

const check = process.argv.includes('--check');
let stale = 0;
for (const [f, text] of Object.entries(out)) {
  const file = path.join(root, f);
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === text) continue;
  stale++;
  if (!check) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); }
  console.log((check ? 'out of date: ' : 'written: ') + f);
}
console.log(stale ? '' : 'Everything is up to date.');
if (check && stale) process.exit(1);
