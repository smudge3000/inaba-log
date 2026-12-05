'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const expectedVersion = process.env.INABA_EXPECTED_VERSION || 'v0.8.30';
const cacheName = process.env.INABA_CACHE_NAME || 'inaba-web-v0830-daily-plan-rescue-polish-1';
const expectedScope = process.env.INABA_SCOPE_SUFFIX || '/preview/v0.8.30/';
const url = process.env.INABA_PREVIEW_URL || 'https://127.0.0.1:4173/preview/v0.8.30/';
const output = path.resolve('artifacts/browser-qa');
fs.mkdirSync(output, { recursive: true });

async function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
async function openApp(page) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
      await page.waitForLoadState('load', { timeout: 15000 });
      await page.waitForFunction(() => document.body && !document.body.classList.contains('not-ready'), null, { timeout: 15000 });
      const version = await page.locator('.version').innerText();
      assert.equal(version, expectedVersion, 'the candidate preview shows the expected app version');
      return;
    } catch (error) {
      lastError = error;
      if (attempt < 2) await wait(1000);
    }
  }
  throw lastError || new Error('Could not open the candidate preview');
}
async function go(page, name) {
  const button = page.locator('#nav button[data-go="' + name + '"]');
  await button.waitFor({ state: 'attached', timeout: 10000 });
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await page.locator('#main h1').first().waitFor({ state: 'visible', timeout: 10000 });
}
async function goMobile(page, name) {
  await page.locator('#menuToggle').click();
  await page.waitForFunction(() => document.body.classList.contains('navopen'), null, { timeout: 10000 });
  const button = page.locator('#nav button[data-go="' + name + '"]');
  await button.scrollIntoViewIfNeeded();
  await button.click();
  await page.waitForTimeout(100);
  if (await page.locator('body').evaluate(el => el.classList.contains('navopen'))) {
    await page.locator('#menuToggle').click();
  }
  await page.locator('#main h1').first().waitFor({ state: 'visible', timeout: 10000 });
}

(async () => {
  const browser = await chromium.launch({ headless: true, args: ['--ignore-certificate-errors'] });
  const errors = [];
  try {
    // Desktop navigation and core reference pages.
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 1000 }, serviceWorkers: 'allow', ignoreHTTPSErrors: true });
    const page = await desktop.newPage();
    page.setDefaultTimeout(15000);
    page.setDefaultNavigationTimeout(20000);
    page.on('dialog', dialog => dialog.accept());
    page.on('pageerror', error => errors.push('desktop: ' + error.message));
    await openApp(page);
    await go(page, 'Calendar');
    await page.locator('#main button[data-act="nextmonth"]').click();
    await page.waitForTimeout(500);
    const calendarDebug = await page.evaluate(() => {
      const text = document.querySelector('#main')?.innerText || '';
      const earlierMayDates = [...document.querySelectorAll('#main [data-date]')].filter(el => /^2011-05-(?:0[1-9]|1[0-9]|2[0-2])$/.test(el.getAttribute('data-date') || '')).length;
      return {
        month: document.querySelector('#timelineMonth')?.value,
        gridCount: document.querySelectorAll('#main .month-grid').length,
        dayCount: document.querySelectorAll('#main .month-day:not(.month-day-empty)').length,
        earlierMayDates,
        gridBeforeTimeline: text.indexOf('May 23–31') >= 0 && text.indexOf('May 23–31') < text.indexOf('Daily timeline'),
        hasEarlierMayIndex: text.includes('researched datebook index'),
        heading: document.querySelector('#main h1')?.textContent,
        preview: text.slice(0, 700)
      };
    });
    console.log('Desktop Calendar debug:', JSON.stringify(calendarDebug));
    await page.screenshot({ path: path.join(output, 'desktop-calendar.png'), fullPage: true });
    assert.equal(calendarDebug.dayCount, 9, 'desktop Calendar shows only the supported May 23–31 dates');
    assert.equal(calendarDebug.earlierMayDates, 0, 'desktop Calendar does not present unsupported earlier-May dates');
    assert.equal(calendarDebug.gridBeforeTimeline, true, 'desktop Calendar places the supported month grid before the daily timeline');
    assert.equal(calendarDebug.hasEarlierMayIndex, false, 'desktop Calendar omits the misleading earlier-May date index');
    await go(page, 'Combat');
    assert.equal(await page.locator('.combat-dock').isVisible(), false, 'the mobile Combat dock stays hidden on desktop');
    assert.ok(await page.locator('#enemyq').isVisible(), 'desktop Combat search remains available');
    assert.ok(await page.locator('#weak').isVisible(), 'desktop Combat weakness selector remains available');
    await page.screenshot({ path: path.join(output, 'desktop-combat.png') });
    await go(page, 'Today');
    await page.locator('#nav button[data-go="Today"]').click();
    assert.ok(await page.locator('.next-action-primary').isVisible(), 'Today leads with one save-informed next action');
    assert.ok(await page.locator('[role="progressbar"][aria-label="Confirmed rescue progress"]').count() > 0, 'Today exposes an accessible rescue progress meter');
    await page.locator('#date').fill('2011-05-26');
    await page.locator('#date').press('Tab');
    await page.locator('[data-act="homeTab"][data-tab="Plan"]').first().click();
    assert.ok((await page.locator('#main').innerText()).includes('Upcoming deadlines and one-time events'), 'Plan surfaces near-term deadlines');
    assert.ok((await page.locator('#main').innerText()).includes('May 29'), 'Plan gives the next indexed opportunity a visible date');
    assert.ok(await page.locator('#main .daily-plan-date-nav').count() > 0, 'Daily Plan date navigation renders');
    assert.match(await page.locator('.dash-stats').innerText(), /Rescues\s+0\/6/, 'the mini rescue tracker summarizes all six rescues');
    await page.locator('#date').fill('2011-08-23');
    await page.locator('#date').press('Tab');
    await page.waitForFunction(() => document.querySelector('#main .daily-plan-day-activities')?.innerText.includes('Beach outing and homework choice'), null, { timeout: 10000 });
    assert.ok(await page.locator('#main .daily-plan-day-activities').isVisible(), 'date-specific activities are surfaced above secondary reference material');
    const sourceDisclosure = page.locator('details.daily-plan-source-note').first();
    assert.ok(await sourceDisclosure.count() > 0, 'Afternoon/Evening schedule source disclosure renders');
    assert.equal(await sourceDisclosure.evaluate(el => el.open), false, 'schedule source starts collapsed');
    await sourceDisclosure.locator('summary').click();
    assert.equal(await sourceDisclosure.evaluate(el => el.open), true, 'schedule source opens on user interaction');
    await sourceDisclosure.locator('summary').click();
    assert.equal(await page.locator('details.daily-plan-more-details').first().evaluate(el => el.open), false, 'secondary datebook reference material starts collapsed');
    assert.ok(await page.locator('details.daily-plan-priorities').count() > 0, 'suggested checks remain available in a disclosure');
    assert.equal(await page.locator('details.daily-plan-priorities').first().evaluate(el => el.open), true, 'current-date suggested checks start expanded');
    await page.locator('#date').fill('2011-05-23');
    await page.locator('#date').press('Tab');
    await page.waitForTimeout(250);
    assert.ok(await page.locator('details.daily-plan-candidate-accordion').count() >= 2, 'Afternoon and Evening candidate lists remain available');
    assert.equal(await page.locator('details.daily-plan-candidate-accordion').evaluateAll(els => els.every(el => el.open)), true, 'Afternoon and Evening activity checklists start expanded');
    assert.ok(await page.locator('[role="progressbar"][aria-label$="activity checklist progress"]').count() > 0, 'activity checklists expose accessible completion progress when candidates are indexed');
    const activityCheckboxLabel = await page.locator('[data-plan-check="true"]').first().getAttribute('aria-label');
    assert.match(activityCheckboxLabel || '', /^Mark .+ complete for .+ \(Afternoon\)$/, 'activity checkboxes identify the activity they complete to assistive technology');
    assert.equal(await page.locator('details.daily-plan-secondary').first().evaluate(el => el.open), false, 'long-term progress/reference material starts collapsed');
    await page.screenshot({ path: path.join(output, 'desktop-daily-plan.png'), fullPage: true });
    await page.locator('#date').fill('2011-06-01');
    await page.locator('#date').press('Tab');
    await go(page, 'Quests');
    assert.ok((await page.locator('#main').innerText()).toLowerCase().includes('quest'), 'Quest Journal content renders');
    assert.ok(await page.locator('.quest-item-dependencies span[data-visible-identity-name="true"]').count() > 0, 'quest item/acquisition descriptions render safe formatted text');
    assert.equal(await page.locator('.quest-item-dependencies').evaluateAll(els => els.some(el => el.textContent.includes('<span data-visible-identity-name'))), false, 'Quest Journal does not display HTML tags as description text');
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
    }, null, { timeout: 10000 });
    await go(page, 'Rescue Tracker');
    const rescueCheck = page.locator('[data-rescue-stage="preparation"]').first();
    await rescueCheck.waitFor({ state: 'visible', timeout: 10000 });
    await rescueCheck.check();
    await page.waitForFunction(() => {
      try { return !!JSON.parse(localStorage.getItem('inaba-log-v01') || '{}').rescueProgress?.['2011-06-04']?.preparation; }
      catch (_) { return false; }
    }, null, { timeout: 10000 });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.body && !document.body.classList.contains('not-ready'), null, { timeout: 15000 });
    await go(page, 'Rescue Tracker');
    assert.equal(await page.locator('[data-rescue-stage="preparation"]').first().isChecked(), true, 'rescue checklist persists after reload');

    // Mobile layout, one-handed Combat dock, and mobile Calendar.
    const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, serviceWorkers: 'allow', ignoreHTTPSErrors: true });
    const mobilePage = await mobile.newPage();
    mobilePage.setDefaultTimeout(15000);
    mobilePage.setDefaultNavigationTimeout(20000);
    mobilePage.on('dialog', dialog => dialog.accept());
    mobilePage.on('pageerror', error => errors.push('mobile: ' + error.message));
    await openApp(mobilePage);
    await goMobile(mobilePage, 'Calendar');
    await mobilePage.locator('#main button[data-act="nextmonth"]').click();
    await mobilePage.waitForFunction(() => document.querySelectorAll('#main .month-day:not(.month-day-empty)').length === 9, null, { timeout: 10000 });
    assert.equal(await mobilePage.locator('#main .month-day:not(.month-day-empty)').count(), 9, 'mobile Calendar shows only the supported May 23–31 dates');
    const mobileCalendarDebug = await mobilePage.evaluate(() => {
      const text = document.querySelector('#main')?.innerText || '';
      const earlier = [...document.querySelectorAll('#main [data-date]')].filter(el => /^2011-05-(?:0[1-9]|1[0-9]|2[0-2])$/.test(el.getAttribute('data-date') || '')).length;
      return { earlier, gridBeforeTimeline: text.indexOf('May 23–31') >= 0 && text.indexOf('May 23–31') < text.indexOf('Daily timeline') };
    });
    assert.equal(mobileCalendarDebug.earlier, 0, 'mobile Calendar does not present unsupported earlier-May dates');
    assert.equal(mobileCalendarDebug.gridBeforeTimeline, true, 'mobile Calendar places the supported month grid first');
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
    await goMobile(mobilePage, 'Today');
    const mobilePlanShortcut = mobilePage.locator('#bottomnav button[data-act="homeTab"][data-tab="Plan"]');
    assert.ok(await mobilePlanShortcut.isVisible(), 'mobile quick navigation exposes a direct Plan destination');
    await mobilePlanShortcut.click();
    assert.equal(await mobilePlanShortcut.getAttribute('aria-pressed'), 'true', 'mobile Plan destination exposes its selected state');
    await mobilePage.locator('#main .daily-plan-date-nav').waitFor({ state: 'visible', timeout: 10000 });
    assert.ok(await mobilePage.locator('details.daily-plan-secondary').count() > 0, 'mobile Daily Plan keeps secondary planning material available');
    assert.equal(await mobilePage.locator('#main h3').filter({ hasText: 'What is happening' }).count(), 0, 'mobile Daily Plan does not show an empty datebook placeholder');
    assert.equal(await mobilePage.locator('details.daily-plan-secondary').first().evaluate(el => el.open), false, 'mobile secondary planning details start collapsed');
    assert.equal(await mobilePage.locator('details.daily-plan-candidate-accordion').evaluateAll(els => els.every(el => el.open)), true, 'mobile Afternoon and Evening activity checklists start expanded');
    await mobilePage.locator('#date').fill('2011-05-23');
    await mobilePage.locator('#date').press('Tab');
    await mobilePage.waitForTimeout(250);
    assert.ok(await mobilePage.locator('[role="progressbar"][aria-label$="activity checklist progress"]').count() > 0, 'mobile activity checklists expose accessible progress when candidates are indexed');
    const mobileActivityCheckboxLabel = await mobilePage.locator('[data-plan-check="true"]').first().getAttribute('aria-label');
    assert.match(mobileActivityCheckboxLabel || '', /^Mark .+ complete for .+ \(Afternoon\)$/, 'mobile activity checkboxes have item-specific accessible names');
    await mobilePage.locator('#date').fill('2011-08-23');
    await mobilePage.locator('#date').press('Tab');
    await mobilePage.waitForFunction(() => document.querySelector('#main .daily-plan-day-activities')?.innerText.includes('Beach outing and homework choice'), null, { timeout: 10000 });
    assert.ok(await mobilePage.locator('#main .daily-plan-day-activities').isVisible(), 'mobile Daily Plan displays a real date-specific activity when indexed');
    assert.equal(await mobilePage.locator('details.daily-plan-source-note').first().evaluate(el => el.open), false, 'mobile Afternoon/Evening schedule source starts collapsed');
    assert.ok(await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'mobile Daily Plan has no horizontal overflow');
    await mobilePage.emulateMedia({ reducedMotion: 'reduce' });
    const reducedMotionDuration = await mobilePage.locator('#backdrop').evaluate(el => parseFloat(getComputedStyle(el).transitionDuration));
    assert.ok(reducedMotionDuration <= 0.001, 'reduced-motion preference suppresses drawer transition');
    await mobilePage.screenshot({ path: path.join(output, 'mobile-daily-plan.png'), fullPage: true });
    await goMobile(mobilePage, 'Quests');
    assert.ok((await mobilePage.locator('#main').innerText()).toLowerCase().includes('quest'), 'mobile Quest Journal renders');
    await goMobile(mobilePage, 'Inventory');
    assert.ok((await mobilePage.locator('#main h1').innerText()).toLowerCase().includes('inventory'), 'mobile Inventory renders');
    await goMobile(mobilePage, 'Rescue Tracker');
    assert.ok((await mobilePage.locator('#main').innerText()).includes('Upcoming and active rescues'), 'mobile Rescue Tracker renders');

    // The deployed service worker caches its complete allow-list and serves the app offline.
    const swInfo = await mobilePage.evaluate(async (cacheName) => {
      const registration = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise((_, reject) => setTimeout(() => reject(new Error('Service worker readiness timed out')), 15000))
      ]);
      const keys = await caches.keys();
      const cache = await caches.open(cacheName);
      return { scope: registration.scope, keys, cached: (await cache.keys()).length };
    }, cacheName);
    assert.ok(swInfo.scope.endsWith(expectedScope), 'service worker scope is isolated to the candidate preview folder');
    assert.ok(swInfo.keys.includes(cacheName), 'candidate offline cache is installed');
    assert.ok(swInfo.cached >= 25, 'the offline cache contains the preview app and runtime assets');
    await mobilePage.reload({ waitUntil: 'domcontentloaded' });
    await mobilePage.waitForFunction(() => !!navigator.serviceWorker.controller, null, { timeout: 15000 });
    await mobile.setOffline(true);
    await mobilePage.reload({ waitUntil: 'domcontentloaded', timeout: 30000 });
    await mobilePage.waitForFunction(() => document.body && !document.body.classList.contains('not-ready'), null, { timeout: 15000 });
    assert.equal(await mobilePage.locator('.version').innerText(), expectedVersion, 'the preview app reloads while offline');
    await mobile.setOffline(false);

    assert.deepEqual(errors, [], 'no uncaught browser JavaScript errors');
    console.log(JSON.stringify({
      result: 'passed',
      url,
      desktop: ['Calendar', 'Combat', 'Daily Plan', 'Quest Journal', 'Inventory', 'Rescue Tracker'],
      mobile: ['Calendar', 'Combat dock', 'weakness filter', 'quick dungeon selector', 'Daily Plan', 'Quest Journal', 'Inventory', 'Rescue Tracker'],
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
