#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');
const failures = [];

function fail(message) {
  failures.push(message);
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, files);
    else files.push(path);
  }
  return files;
}

function read(path) {
  return readFileSync(path, 'utf8');
}

function sha(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

if (!existsSync(dist)) {
  console.error('dist/ is missing. Run npm run build first.');
  process.exit(1);
}

const files = walk(dist);
const textFiles = files.filter((file) => /\.(html|txt|xml|md|json|svg|css|js)$/i.test(file));
const lisbonRedirects = new Set([
  'rooms/lisbon-2026/index.html',
  'rooms/lisbon-2026.md/index.html',
]);
const renamedRoomRedirects = new Map([
  ['rooms/buenos-aires-2024/index.html', '/rooms/buenos-aires-2025'],
  ['rooms/buenos-aires-2024.md/index.html', '/rooms/buenos-aires-2025.md'],
  ['rooms/seoul-2026/index.html', '/rooms/seoul-2025'],
  ['rooms/seoul-2026.md/index.html', '/rooms/seoul-2025.md'],
]);
const publicText = textFiles.map((file) => ({ file, text: read(file), rel: relative(dist, file) }));

const banned = [
  { re: /\bTODO\b/, label: 'TODO' },
  { re: /lisbon/i, label: 'Lisbon' },
  { re: /draft[- ]placeholder/i, label: 'draft placeholder' },
  { re: /placeholder/i, label: 'placeholder' },
  { re: /not in this repository/i, label: 'internal repository gap' },
  { re: /Gaps stay marked/i, label: 'internal gap copy' },
  { re: /Produced by Grow With Guava/i, label: 'old producer chip copy' },
];

for (const { text, rel } of publicText) {
  if (lisbonRedirects.has(rel)) {
    if (!text.includes('url=/rooms') || !text.includes('Redirecting to: /rooms')) {
      fail(`${rel} is not a redirect to /rooms`);
    }
    continue;
  }
  if (renamedRoomRedirects.has(rel)) {
    const destination = renamedRoomRedirects.get(rel);
    if (!text.includes(`url=${destination}`) || !text.includes(`Redirecting to: ${destination}`)) {
      fail(`${rel} is not a redirect to ${destination}`);
    }
    continue;
  }
  for (const rule of banned) {
    if (rule.re.test(text)) fail(`${rel} still contains ${rule.label}`);
  }
}

const requiredPages = [
  'index.html',
  'about/index.html',
  'about.md',
  'rooms/index.html',
  'rooms/new-york/index.html',
  'rooms/seoul-2025/index.html',
  'rooms/buenos-aires-2025/index.html',
  'rooms/miami-2026/index.html',
  'rooms/cdmx-2026/index.html',
  'rooms/new-york.md',
  'rooms/seoul-2025.md',
  'rooms/buenos-aires-2025.md',
  'rooms/miami-2026.md',
  'rooms/cdmx-2026.md',
  'llms.txt',
  'rss.xml',
  'sitemap-index.xml',
];

for (const page of requiredPages) {
  if (!existsSync(join(dist, page))) fail(`missing ${page}`);
}

if (existsSync(join(dist, 'rooms/lisbon-2026.md')) && !existsSync(join(dist, 'rooms/lisbon-2026.md/index.html'))) {
  fail('Lisbon markdown room page is still published');
}
for (const gone of ['rooms/lisbon-2026.html']) {
  if (existsSync(join(dist, gone))) fail(`Lisbon output still present: ${gone}`);
}
for (const rel of lisbonRedirects) {
  if (!existsSync(join(dist, rel))) fail(`missing Lisbon redirect page ${rel}`);
}
for (const rel of renamedRoomRedirects.keys()) {
  if (!existsSync(join(dist, rel))) fail(`missing renamed-room redirect page ${rel}`);
}
for (const gone of ['rooms/buenos-aires-2024.md', 'rooms/seoul-2026.md']) {
  const path = join(dist, gone);
  if (existsSync(path) && statSync(path).isFile()) fail(`outdated room markdown still published: ${gone}`);
}

const home = read(join(dist, 'index.html'));
if (!home.includes('Where builders meet growth.')) fail('homepage headline missing');
if (!home.includes('A curated room where CMOs and operators give real feedback, and the work actually gets done.')) {
  fail('homepage subhead missing');
}
if (!home.includes('A Grow With Guava series')) fail('homepage series eyebrow missing');
if ((home.match(/A Grow With Guava series/g) || []).length !== 2) {
  fail('homepage should mention the series in the eyebrow and footer only');
}
if (home.includes('Date TBA') || home.includes('draft-playbook') || home.includes('draft-episode')) {
  fail('homepage still shows TBA dates or draft URLs');
}
if (home.includes('Report coming')) fail('homepage still shows Report coming');
if (!home.includes('June 26, 2025')) fail('homepage is missing the New York date');
if (!home.includes('September 24, 2025')) fail('homepage is missing the Seoul date');
if (!home.includes('November 20, 2025')) fail('homepage is missing the Buenos Aires date');
{
  const order = ['New York', 'Seoul', 'Buenos Aires', 'Miami', 'Mexico City'].map((city) => home.indexOf(`>${city}<`));
  if (order.some((index) => index < 0) || order.some((index, i) => i > 0 && index < order[i - 1])) {
    fail('homepage rooms are not in chronological order');
  }
}
if (/buenos-aires-2024|seoul-2026|inaugural|250\+|Argentina 2024/i.test(home)) {
  fail('homepage still contains outdated room claims or URLs');
}
if (home.includes('Markdown version')) fail('homepage still shows a Markdown version link');
if (!home.includes('Partner with us')) fail('Partner with us missing');
if (!home.includes('guava-wordmark-tone-white.svg')) fail('homepage is missing the Guava wordmark SVG');
if (!home.includes('Marketers in the Arena')) fail('homepage is missing the sub-brand name');
if (home.includes('Presented by Myosin')) fail('homepage still shows a Myosin hero credit');
if (home.includes('/favicon.png') && home.includes('brand')) {
  // header should use the wordmark, not the old flower favicon
}
if (/src="\/favicon\.png"/.test(home)) fail('homepage still uses favicon.png as the header mark');

const about = read(join(dist, 'about/index.html'));
if (!about.includes('Marketers in the Arena is a Grow With Guava series: curated rooms where CMOs and operators give real feedback, and the work actually gets done. Every leap is sweeter with the right people in the room.')) {
  fail('about page is missing the approved positioning line');
}
if (about.includes('Each room page keeps the facts already published')) {
  fail('about page still has internal room-page copy');
}
if (about.includes('class="eyebrow">About') || about.includes('>ABOUT<')) {
  fail('about page still has the ABOUT eyebrow');
}
if (about.includes('Date TBA')) fail('about page still shows Date TBA');
if (about.includes('Report coming')) fail('about page still shows Report coming');
if (!about.includes('June 26, 2025')) fail('about page is missing the New York date');
if (!about.includes('New York, Seoul, Buenos Aires, Miami, and Mexico City')) {
  fail('about city list is not chronological');
}
if (/buenos-aires-2024|seoul-2026|inaugural|250\+|Argentina 2024/i.test(about)) {
  fail('about page still contains outdated room claims or URLs');
}
if (about.includes('Markdown version')) fail('about page still shows a Markdown version link');
if (!about.includes('rel="alternate"') || !about.includes('type="text/markdown"') || !about.includes('href="/about.md"')) {
  fail('about page is missing the markdown alternate link');
}

const miami = read(join(dist, 'rooms/miami-2026/index.html'));
if (!miami.includes('Presented by Myosin × Stellar') && !miami.includes('Presented by')) {
  fail('Miami page is missing the partner credit');
}
if (!miami.includes('Myosin × Stellar')) fail('Miami page is missing Myosin × Stellar credit');
if (!miami.includes('fourth edition')) fail('Miami page is missing the fourth edition wording');
if (miami.includes('third edition') || miami.includes('returned to Miami')) {
  fail('Miami page still uses the old edition or returned-to-Miami wording');
}

const cdmx = read(join(dist, 'rooms/cdmx-2026/index.html'));
if (!cdmx.includes('Stellar × Myosin')) fail('Mexico City page is missing the Stellar × Myosin credit');

const llms = read(join(dist, 'llms.txt'));
if (!llms.includes('/about')) fail('llms.txt is missing /about');
if (llms.includes('lisbon')) fail('llms.txt still mentions Lisbon');
if (/draft-/.test(llms)) fail('llms.txt still lists draft URLs');
if (llms.includes('Date TBA')) fail('llms.txt still shows Date TBA');

const rss = read(join(dist, 'rss.xml'));
if (rss.toLowerCase().includes('lisbon')) fail('RSS still mentions Lisbon');
if (/draft-/.test(rss)) fail('RSS still lists draft URLs');

const sitemap = files.filter((file) => file.includes('sitemap')).map(read).join('\n');
if (sitemap.toLowerCase().includes('lisbon')) fail('sitemap still mentions Lisbon');
if (!sitemap.includes('/about')) fail('sitemap is missing /about');
if (/draft-/.test(sitemap)) fail('sitemap still lists draft URLs');
if (sitemap.includes('buenos-aires-2024') || sitemap.includes('seoul-2026')) {
  fail('sitemap still lists outdated room URLs');
}
if (!sitemap.includes('/rooms/buenos-aires-2025') || !sitemap.includes('/rooms/seoul-2025')) {
  fail('sitemap is missing the renamed room URLs');
}

const newYork = read(join(dist, 'rooms/new-york/index.html'));
if (newYork.includes('Date TBA') || newYork.includes('>TBA<')) fail('New York page still shows a TBA date');
if (!newYork.includes('June 26, 2025')) fail('New York page is missing June 26, 2025');
if (!newYork.includes('Completed')) fail('New York page is missing Completed status');
if (newYork.includes('Report coming')) fail('New York page still shows Report coming');
if (newYork.includes('Markdown version')) fail('New York page still shows a Markdown version link');
if (!newYork.includes('rel="alternate"') || !newYork.includes('href="/rooms/new-york.md"')) {
  fail('New York page is missing the markdown alternate link');
}
if (!newYork.includes('2025-06-26')) fail('New York structured data is missing 2025-06-26');
if (!newYork.includes('/rooms/new-york')) fail('New York URL changed');
for (const fact of ['First edition', '99+ guests', '15+ speakers', 'Public Records in Brooklyn', 'Marketing Roasts']) {
  if (!newYork.includes(fact)) fail(`New York page is missing ${fact}`);
}
if (/second edition|250\+|GTM sessions/i.test(newYork)) fail('New York page still has outdated claims');

const newYorkMd = read(join(dist, 'rooms/new-york.md'));
if (!newYorkMd.includes('June 26, 2025')) fail('New York markdown is missing June 26, 2025');
if (!newYorkMd.includes('Status: Completed')) fail('New York markdown is missing Completed status');
if (/Report:\s*Coming/i.test(newYorkMd) || newYork.includes('Coming soon')) {
  fail('New York still shows a placeholder Report row');
}

const seoul = read(join(dist, 'rooms/seoul-2025/index.html'));
const seoulMd = read(join(dist, 'rooms/seoul-2025.md'));
for (const fact of ['Second edition', 'September 24, 2025', 'Off The Record', 'Korea Blockchain Week', 'Stellar × Cookie3 × Myosin']) {
  if (!seoul.includes(fact)) fail(`Seoul page is missing ${fact}`);
  if (!seoulMd.includes(fact) && fact !== 'Stellar × Cookie3 × Myosin') fail(`Seoul markdown is missing ${fact}`);
}
if (!seoulMd.includes('Stellar × Cookie3 × Myosin')) fail('Seoul markdown is missing the partner credit');
if (!seoul.includes('2025-09-24')) fail('Seoul structured data is missing 2025-09-24');
if (/seoul-2026|marketing talks|live roasts|\b\d+\+?\s*(attendees|guests)\b/i.test(`${seoul}\n${seoulMd}`)) {
  fail('Seoul still has outdated year, format, or attendance claims');
}
if (seoul.includes('Date: 2026') || seoulMd.includes('Date: 2026') || seoul.includes('>2026<')) {
  fail('Seoul still shows 2026 as the room date');
}

const buenosAires = read(join(dist, 'rooms/buenos-aires-2025/index.html'));
const buenosAiresMd = read(join(dist, 'rooms/buenos-aires-2025.md'));
for (const fact of ['Third edition', 'November 20, 2025', '200+ attendees', 'Artlab', 'hyperinflation', 'dollarization', 'stablecoin adoption']) {
  if (!buenosAires.includes(fact)) fail(`Buenos Aires page is missing ${fact}`);
  if (!buenosAiresMd.includes(fact)) fail(`Buenos Aires markdown is missing ${fact}`);
}
if (!buenosAires.includes('2025-11-20')) fail('Buenos Aires structured data is missing 2025-11-20');
if (/2024|inaugural|Argentina 2024/i.test(`${buenosAires}\n${buenosAiresMd}`)) {
  fail('Buenos Aires still has 2024 or inaugural claims');
}

for (const slug of ['buenos-aires-2025', 'seoul-2025']) {
  const page = read(join(dist, `rooms/${slug}/index.html`));
  const markdown = read(join(dist, `rooms/${slug}.md`));
  if (page.includes('Report coming')) fail(`${slug} still shows Report coming`);
  if (!page.includes('Completed')) fail(`${slug} is missing Completed status`);
  if (page.includes('Markdown version')) fail(`${slug} still shows a Markdown version link`);
  if (page.includes('>Coming<') || /Report:\s*Coming/i.test(markdown)) {
    fail(`${slug} still shows a placeholder Report row`);
  }
}

if (llms.includes('Report coming')) fail('llms.txt still shows Report coming');
if (!llms.includes('June 26, 2025')) fail('llms.txt is missing the New York date');
if (!llms.includes('/rooms/buenos-aires-2025') || !llms.includes('/rooms/seoul-2025')) {
  fail('llms.txt is missing the renamed room URLs');
}
if (llms.includes('buenos-aires-2024') || llms.includes('seoul-2026')) {
  fail('llms.txt still lists outdated room URLs');
}
if (rss.includes('Report coming')) fail('RSS still shows Report coming');
if (rss.includes('buenos-aires-2024') || rss.includes('seoul-2026') || rss.includes('250+') || rss.includes('inaugural')) {
  fail('RSS still contains outdated room claims or URLs');
}

const schemaLogo = home.match(/"logo":"([^"]+)"/);
if (!schemaLogo) fail('homepage structured data is missing a logo');
else if (!/icon-512\.png|guava-monogram|favicon\.svg|apple-touch-icon/.test(schemaLogo[1])) {
  fail(`structured-data logo is not the Guava monogram: ${schemaLogo[1]}`);
}

const wordmarkSrc = join(root, 'public/brand/guava-wordmark-tone-white.svg');
const monogramSrc = join(root, 'public/brand/guava-monogram-white-on-charcoal.svg');
if (!existsSync(wordmarkSrc) || !existsSync(monogramSrc)) fail('official Guava SVG exports are missing from public/brand');
if (existsSync(join(dist, 'brand/guava-wordmark-tone-white.svg'))) {
  if (sha(wordmarkSrc) !== sha(join(dist, 'brand/guava-wordmark-tone-white.svg'))) {
    fail('built wordmark SVG does not match the official export');
  }
} else {
  fail('built site is missing the wordmark SVG');
}

const vercel = JSON.parse(read(join(root, 'vercel.json')));
const redirects = vercel.redirects ?? [];
for (const source of ['/rooms/lisbon-2026', '/rooms/lisbon-2026.md']) {
  const match = redirects.find((item) => item.source === source);
  if (!match) fail(`vercel.json is missing a redirect for ${source}`);
  else {
    if (match.destination !== '/rooms') fail(`${source} does not redirect to /rooms`);
    if (match.permanent !== true) fail(`${source} redirect is not permanent`);
  }
}

const renamedRedirects = {
  '/rooms/buenos-aires-2024': '/rooms/buenos-aires-2025',
  '/rooms/buenos-aires-2024.md': '/rooms/buenos-aires-2025.md',
  '/rooms/seoul-2026': '/rooms/seoul-2025',
  '/rooms/seoul-2026.md': '/rooms/seoul-2025.md',
};
for (const [source, destination] of Object.entries(renamedRedirects)) {
  const match = redirects.find((item) => item.source === source);
  if (!match) fail(`vercel.json is missing a redirect for ${source}`);
  else {
    if (match.destination !== destination) fail(`${source} does not redirect to ${destination}`);
    if (match.permanent !== true) fail(`${source} redirect is not permanent`);
  }
}

const draftRedirects = {
  '/playbooks/draft-playbook': '/playbooks',
  '/blog/draft-room-note': '/blog',
  '/blog/draft-roast-breakdown': '/blog',
  '/blog/draft-episode-playbook': '/blog',
  '/blog/draft-local-market-guide': '/blog',
  '/podcast/draft-episode': '/podcast',
};
for (const [source, destination] of Object.entries(draftRedirects)) {
  const match = redirects.find((item) => item.source === source);
  if (!match) fail(`vercel.json is missing a redirect for ${source}`);
  else {
    if (match.destination !== destination) fail(`${source} does not redirect to ${destination}`);
    if (match.permanent !== true) fail(`${source} redirect is not permanent`);
  }
}

const astro = read(join(root, 'astro.config.mjs'));
for (const path of ['/miami', '/cdmx', '/recap', '/rooms/lisbon-2026', '/rooms/lisbon-2026.md', ...Object.keys(draftRedirects), ...Object.keys(renamedRedirects)]) {
  if (!astro.includes(`'${path}'`)) fail(`astro.config.mjs is missing redirect ${path}`);
}

if (failures.length) {
  console.error(`check-site failed (${failures.length}):`);
  for (const item of failures) console.error(`- ${item}`);
  process.exit(1);
}

console.log(`check-site passed (${files.length} files in dist)`);
