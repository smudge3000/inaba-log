'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const repoRoot = path.resolve(__dirname, '..');
const previewRoot = path.join(repoRoot, 'preview', 'v0.8.29');
const read = (file) => fs.readFileSync(path.join(previewRoot, file), 'utf8');
const html = read('index.html');
const sw = read('sw.js');
const manifest = JSON.parse(read('manifest.webmanifest'));

assert.match(html, /aria-label="App version 0\.8\.29"/, 'preview HTML has the v0.8.29 version label');
assert.match(html, /\.month-grid/, 'preview includes the compact month-grid styles');
assert.match(html, /\.combat-dock/, 'preview includes the mobile Combat dock styles');
assert.match(sw, /inaba-web-v0829-month-grid-combat-dock-1/, 'preview service-worker cache matches v0.8.29');

// Every local script referenced by the preview must exist beside the preview index.
const scripts = [...html.matchAll(/<script\\b[^>]*\\bsrc=["']([^"']+)["']/g)].map((m) => m[1]);
assert.ok(scripts.length > 0, 'preview includes local scripts');
for (const src of scripts) {
  if (/^(?:https?:)?\\/\\//.test(src)) continue;
  const target = path.resolve(previewRoot, src.replace(/^\\.\\//, ''));
  assert.ok(target.startsWith(previewRoot + path.sep), `script path stays inside preview: ${src}`);
  assert.ok(fs.existsSync(target), `preview script exists: ${src}`);
}

// The service worker's offline allow-list must also resolve inside the preview folder.
const assetBlock = sw.match(/const ASSETS=\\[([\\s\\S]*?)\\];/);
assert.ok(assetBlock, 'service worker declares an asset list');
const assets = [...assetBlock[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1]);
for (const asset of assets) {
  const target = path.resolve(previewRoot, asset.replace(/^\\.\\//, ''));
  assert.ok(target.startsWith(previewRoot), `offline asset stays inside preview: ${asset}`);
  assert.ok(fs.existsSync(target), `offline asset exists: ${asset}`);
}
for (const icon of manifest.icons || []) {
  assert.ok(fs.existsSync(path.join(previewRoot, icon.src)), `manifest icon exists: ${icon.src}`);
}

// A preview-only addition must not change the currently published root application.
const liveHtml = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
const liveSw = fs.readFileSync(path.join(repoRoot, 'sw.js'), 'utf8');
assert.match(liveHtml, /v0\.8\.25/, 'production root remains v0.8.25');
assert.match(liveSw, /inaba-web-v0825-daily-walkthrough-priority-1/, 'production root cache remains unchanged');

console.log(`Pages preview smoke checks passed (${scripts.length} scripts, ${assets.length} offline assets).`);
