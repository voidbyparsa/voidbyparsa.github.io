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
  assert(html.includes('data-void-route'), `Missing route normalization: ${page.file}`);
  for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"#?]+)(?:[?#][^"]*)?"/g)) {
    await fs.access(path.join(root, match[1]));
  }
}
assert.equal(manifest.pages.length, 34);
const scanAlias = await fs.readFile(path.join(root, 'scan.html'), 'utf8');
assert(scanAlias.includes('data-void-route') && scanAlias.includes('/scan.html'), 'Missing scan entry alias');
console.log(`Verified ${manifest.pages.length} English pages, ${manifest.assets.length} asset checksums, and ${modules} JavaScript modules. No iframe wrapper or original-host page dependencies.`);
