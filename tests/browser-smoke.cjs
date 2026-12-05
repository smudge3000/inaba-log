'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const url = process.env.INABA_PREVIEW_URL || 'https://smudge3000.github.io/p0gger0n1/preview/v0.8.29/';
const output = path.resolve('artifacts/browser-qa');
fs.mkdirSync(output, { recursive: true });

async function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
async function openApp(page) {
  let lastError;
  for (let attempt = 0; attempt < 8; attempt++) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await page.waitForFunction(() => document.body && !document.body.classList.contains('not-ready'), { timeout: 30000 });
      const version = await page.locator('.version').innerText();
      assert.equal(version, 'v0.8.29', 'the deployed preview shows v0.8.29');
      return;
    } catch (error) {
      lastError = error;
      await wait(4000);
    }
  }
  throw lastError || new Error('Could not open the deployed v0.8.29 preview');
}
async function go(page, name) {
  const button = page.locator('#nav button[data-go="' + name + '"]');
  await button.waitFor({ state: 'attached', timeout: 10000 });
  await button.click();
  await page.locator('#main h1').first().waitFor({ state: 'visible', timeout: 10000 });
}
async function goMobile(page, name) {
  await page.locator('#menuToggle').click();
  await page.waitForFunction(() => document.body.classList.contains('navopen'));
  const button = page.locator('#nav button[data-go="' + name + '"]');
  await button.evaluate(el => el.click());
  await page.waitForTimeout(100);
  if (await page.locator('body').evaluate(el => el.classList.contains('navopen'))) {
    await page.locator('#menuToggle').click();
  }
  await page.locator('#main h1').first().waitFor({ state: 'visible', timeout: 10000 });
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const errors = [];
  try {
    // Desktop navigation and core reference pages.
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 }, serviceWorkers: 'allow' });
    const page = await desktop.newPage();
    page.on('dialog', dialog => dialog.accept());
    page.on('pageerror', error => errors.push('desktop: ' + error.message));
    await openApp(page);
    await go(page, 'Calendar');
    await page.locator('#main button[data-act="nextmonth"]').click();
    await page.waitForTimeout(500);
    const calendarDebug = await page.evaluate(() => ({
      month: document.querySelector('#timelineMonth')?.value,
      gridCount: document.querySelectorAll('#main .month-grid').length,
      dayCount: document.querySelectorAll('#main .month-day:not(.month-day-empty)').length,
      heading: document.querySelector('#main h1')?.textContent,
      preview: document.querySelector('#main')?.innerText.slice(0, 700)
    }));
    console.log('Desktop Calendar debug:', JSON.stringify(calendarDebug));
    await page.screenshot({ path: path.join(output, 'desktop-calendar.png'), fullPage: true });
    assert.equal(calendarDebug.dayCount, 9, 'desktop Calendar shows only the supported May 23–31 dates');
    await go(page, 'Combat');
    assert.equal(await page.locator('.combat-dock').isVisible(), false, 'the mobile Combat dock stays hidden on desktop');
    assert.ok(await page.locator('#enemyq').isVisible(), 'desktop Combat search remains available');
    assert.ok(await page.locator('#weak').isVisible(), 'desktop Combat weakness selector remains available');
    await page.screenshot({ path: path.join(output, 'desktop-combat.png') });
    await go(page, 'Today');
    await page.locator('#nav button[data-go="Today"]').click();
    await page.locator('[data-act="homeTab"][data-tab="Plan"]').first().click();
    assert.ok(await page.locator('#main .daily-plan-date-nav').count() > 0, 'Daily Plan date navigation renders');
    await go(page, 'Quests');
    assert.ok((await page.locator('#main').innerText()).toLowerCase().includes('quest'), 'Quest Journal content renders');
    await go(page, 'Inventory');
    assert.ok((await page.locator('#main h1').innerText()).toLowerCase().includes('inventory'), 'Inventory page renders');
    await go(page, 'Rescue Tracker');
    assert.ok((await page.locator('#main').innerText()).includes('Upcoming and active rescues'), 'Rescue Tracker upcoming section renders');
    assert.ok((await page.locator('#main').innerText()).includes('Completed rescues'), 'Rescue Tracker completed section renders');
    const rescueStatuses = await page.locator('.rescue-card .pill').allTextContents();
    assert.ok(!rescueStatuses.some(x => /^(missed|failed)$/i.test(x.trim())), 'Rescue Tracker does not introduce missed/failed states');

    // Date and rescue checklist persistence use the existing browser save key.
    await page.locator('#date').fill('2011-05-30');
    await page.locator('#date').press('Tab');
    await page.waitForFunction(() => {
      try { return JSON.parse(localStorage.getItem('inaba-log-v01') || '{}').date === '2011-05-30'; }
      catch (_) { return false; }
    }, { timeout: 10000 });
    await go(page, 'Rescue Tracker');
    const rescueCheck = page.locator('[data-rescue-stage="preparation"]').first();
    await rescueCheck.waitFor({ state: 'visible', timeout: 10000 });
    await rescueCheck.check();
    await page.waitForFunction(() => {
      try { return !!JSON.parse(localStorage.getItem('inaba-log-v01') || '{}').rescueProgress?.['2011-06-04']?.preparation; }
      catch (_) { return false; }
    }, { timeout: 10000 });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.body && !document.body.classList.contains('not-ready'));
    await go(page, 'Rescue Tracker');
    assert.equal(await page.locator('[data-rescue-stage="preparation"]').first().isChecked(), true, 'rescue checklist persists after reload');

    // Mobile layout, one-handed Combat dock, and mobile Calendar.
    const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'allow' });
    const mobilePage = await mobile.newPage();
    mobilePage.on('pageerror', error => errors.push('mobile: ' + error.message));
    await openApp(mobilePage);
    await goMobile(mobilePage, 'Calendar');
    await mobilePage.locator('#main button[data-act="nextmonth"]').click();
    await mobilePage.waitForFunction(() => document.querySelectorAll('#main .month-day:not(.month-day-empty)').length === 9);
    assert.equal(await mobilePage.locator('#main .month-day:not(.month-day-empty)').count(), 9, 'mobile Calendar shows only the supported May 23–31 dates');
    await mobilePage.screenshot({ path: path.join(output, 'mobile-calendar.png'), fullPage: true });
    await goMobile(mobilePage, 'Combat');
    assert.equal(await mobilePage.locator('.combat-dock').isVisible(), true, 'mobile Combat dock is visible');
    assert.ok(await mobilePage.locator('#combatDungeonQuick').isVisible(), 'mobile quick dungeon selector is visible');
    const fire = mobilePage.locator('.combat-dock-weaknesses button[data-weakness="Fire"]');
    await fire.click();
    assert.equal(await fire.getAttribute('aria-pressed'), 'true', 'mobile weakness chip updates the active filter');
    await mobilePage.locator('#combatDungeonQuick').selectOption('Castle');
    assert.equal(await mobilePage.locator('#combatDungeonQuick').inputValue(), 'Castle', 'mobile quick dungeon selector changes area');
    await mobilePage.screenshot({ path: path.join(output, 'mobile-combat.png'), fullPage: true });

    // The deployed service worker caches its complete allow-list and serves the app offline.
    const swInfo = await mobilePage.evaluate(async () => {
      const registration = await navigator.serviceWorker.ready;
      const keys = await caches.keys();
      const cacheName = 'inaba-web-v0829-month-grid-combat-dock-1';
      const cache = await caches.open(cacheName);
      return { scope: registration.scope, keys, cached: (await cache.keys()).length };
    });
    assert.ok(swInfo.scope.endsWith('/preview/v0.8.29/'), 'service worker scope is isolated to the preview folder');
    assert.ok(swInfo.keys.includes('inaba-web-v0829-month-grid-combat-dock-1'), 'v0.8.29 offline cache is installed');
    assert.ok(swInfo.cached >= 25, 'the offline cache contains the preview app and runtime assets');
    await mobilePage.evaluate(async () => { await navigator.serviceWorker.ready; });
    await mobilePage.reload({ waitUntil: 'domcontentloaded' });
    await mobilePage.waitForFunction(() => !!navigator.serviceWorker.controller, { timeout: 15000 });
    await mobile.setOffline(true);
    await mobilePage.reload({ waitUntil: 'domcontentloaded', timeout: 30000 });
    await mobilePage.waitForFunction(() => document.body && !document.body.classList.contains('not-ready'), { timeout: 15000 });
    assert.equal(await mobilePage.locator('.version').innerText(), 'v0.8.29', 'the preview app reloads while offline');
    await mobile.setOffline(false);

    assert.deepEqual(errors, [], 'no uncaught browser JavaScript errors');
    console.log(JSON.stringify({
      result: 'passed',
      url,
      desktop: ['Calendar', 'Combat', 'Daily Plan', 'Quest Journal', 'Inventory', 'Rescue Tracker'],
      mobile: ['Calendar', 'Combat dock', 'weakness filter', 'quick dungeon selector'],
      savePersistence: 'date and rescue checklist survive reload',
      offline: { scope: swInfo.scope, cachedAssets: swInfo.cached, offlineReload: 'passed' },
      browserErrors: errors.length,
      screenshots: fs.readdirSync(output)
    }, null, 2));
    await desktop.close();
    await mobile.close();
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
