import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const manifest = JSON.parse(await fs.readFile(path.join(root, 'docs/asset-manifest.json'), 'utf8'));
let modules = 0;
for (const asset of manifest.assets) {
  const filename = path.join(root, asset.local);
  const bytes = await fs.readFile(filename);
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), asset.sha256, `Asset changed: ${asset.local}`);
  if (!/\.(?:mjs|js)$/.test(filename)) continue;
  modules++;
  for (const match of bytes.toString().matchAll(/(?:from\s*|import\s*\()\s*["'`]([^"'`]+)["'`]/g)) {
    const specifier = match[1];
    if (specifier.startsWith('.')) await fs.access(path.resolve(path.dirname(filename), specifier));
    if (specifier.startsWith('/assets/')) await fs.access(path.join(root, specifier));
  }
}
for (const page of manifest.pages) {
  const html = await fs.readFile(path.join(root, page.file), 'utf8');
  assert(!/<iframe\b/i.test(html), `Unexpected iframe in ${page.file}`);
  assert(!html.includes('https://void.framer.photos'), `Old host in ${page.file}`);
  assert(html.includes('data-void-route') || html.includes('data-void-page'), `Missing page identity: ${page.file}`);
  if (html.includes('data-void-page')) {
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `Expected one page heading: ${page.file}`);
    assert.equal((html.match(/<main\b/g) || []).length, 1, `Expected one main landmark: ${page.file}`);
    assert(!html.includes('Currently designing at Linear'), `Template copy: ${page.file}`);
    assert(!html.includes('href="https://x.com/"'), `Placeholder link: ${page.file}`);
    assert(!html.includes('GALLARY'), `Uncorrected gallery label: ${page.file}`);
    for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"#?]+)(?:[?#][^"]*)?"/g)) await fs.access(path.join(root, match[1]));
  }
  for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"#?]+)(?:[?#][^"]*)?"/g)) {
    await fs.access(path.join(root, match[1]));
  }
}
assert.equal(manifest.pages.length, 34);
const scanAlias = await fs.readFile(path.join(root, 'scan.html'), 'utf8');
assert(scanAlias.includes('data-void-route') && scanAlias.includes('/scan.html'), 'Missing scan entry alias');
const gallery = JSON.parse(await fs.readFile(path.join(root, 'assets/void-ui/gallery.json'), 'utf8'));
assert.equal(gallery.length, 40, 'Expected 40 unique photographs after duplicate cleanup');
assert.equal(new Set(gallery.map(p => p.src)).size, gallery.length, 'Duplicate gallery photograph');
for (const photo of gallery) {
  assert(['object', 'macro', 'urban', 'nature'].includes(photo.category), 'Invalid gallery category');
  assert(photo.width > 0 && photo.height > 0, 'Missing image dimensions');
  await fs.access(path.join(root, photo.src));
}
const stylesheetFile = path.join(root, 'assets/void-ui/site.v2.css');
const stylesheet = await fs.readFile(stylesheetFile, 'utf8');
for (const match of stylesheet.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
  const url = match[1];
  assert(!/^https?:/.test(url), 'New UI font or texture must be local');
  await fs.access(url.startsWith('/') ? path.join(root, url) : path.resolve(path.dirname(stylesheetFile), url));
}
const home = await fs.readFile(path.join(root, 'index.html'), 'utf8');
assert(!home.includes('play-reel'), 'Reel must be removed');
const homeMain = home.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
for (const image of homeMain.matchAll(/<img\b[^>]*src="([^"]+)"/g)) {
  assert(image[1].startsWith('/assets/brand/'), 'Homepage must not contain portfolio photographs');
}
assert(homeMain.includes('id="skull-card"'), 'Missing requested interactive skull card');
for (const route of ['', 'gallary/', 'personal/', 'about/', 'academic/', 'contact/', '404/']) {
  for (const language of ['en', 'fa']) {
    const prefix = language === 'fa' ? 'fa/' : '';
    const html = await fs.readFile(path.join(root, prefix, route, 'index.html'), 'utf8');
    assert(html.includes(`<html lang="${language}" dir="${language === 'fa' ? 'rtl' : 'ltr'}">`), `Invalid language: ${prefix}${route}`);
    assert.equal((html.match(/data-language-switch\s/g) || []).length, 2, 'Expected startup and header switches');
    assert.equal((html.match(/<h1\b/g) || []).length, 1, 'Expected one main heading');
    assert(html.includes('hreflang="fa"') && html.includes('hreflang="en"'), 'Missing alternate language metadata');
    assert(!html.includes('PLAY REEL'), 'Removed reel returned');
    for (const match of html.matchAll(/(?:src|href|data-full-src|data-language-target)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
      const url = match[1];
      await fs.access(path.join(root, url, url.endsWith('/') ? 'index.html' : ''));
    }
    if (route === 'personal/') {
      assert.equal((html.match(/data-process-photo=/g) || []).length, 10, 'All process photographs must open');
      assert(html.includes('id="lightbox"'), 'Missing process photo viewer');
    }
    if (language === 'fa') assert(!html.includes('Follow the thought.'), 'Untranslated Persian page');
  }
}
await fs.access(path.join(root, 'assets/void-ui/fonts/Vazirmatn.ttf'));
await fs.access(path.join(root, 'assets/void-ui/fonts/OFL.txt'));
const glass = await fs.readFile(path.join(root, 'assets/void-ui/glass.js'), 'utf8');
assert(glass.includes('feDisplacementMap') && glass.includes('feColorMatrix'), 'Missing refractive RGB glass');
for (const id of ['home', 'gallery', 'process', 'about', 'academic', 'contact', '404']) {
  const source = manifest.pages.find(p => p.file === ({home:'index.html',gallery:'gallary/index.html',process:'personal/index.html',about:'about/index.html',academic:'academic/index.html',contact:'contact/index.html','404':'404/index.html'})[id]);
  const html = await fs.readFile(path.join(root, source.file), 'utf8');
  assert(html.includes(`data-void-page="${id}"`), `Wrong page identity for ${id}`);
  assert(html.includes('aria-label="Main navigation"') && html.includes('aria-label="Footer navigation"'), `Missing navigation landmarks: ${id}`);
  for (const match of html.matchAll(/href="(\/[^"?#]*)"/g)) {
    const url = match[1];
    if (url === '/' || url.endsWith('/')) await fs.access(path.join(root, url, 'index.html'));
    else await fs.access(path.join(root, url));
  }
}
console.log(`Verified 14 bilingual public pages, 10 full-size process links, home without portfolio photos, RGB glass, ${manifest.assets.length} original asset checksums, and ${modules} original modules.`);
