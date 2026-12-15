import { launch } from './browser.mjs';
import assert from 'node:assert/strict';

const browser = await launch();
const base = 'http://127.0.0.1:3500/';
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 940 } });
    await page.goto(base);
    await page.waitForSelector('.plant-hero[data-running="true"]');
    const arc = () => page.locator('.welding-arc').evaluate(canvas => canvas.toDataURL());
    const frame = await arc();
    await page.waitForTimeout(300);
    assert.notEqual(await arc(), frame);
    await page.getByRole('button', {name:'Pause scene animation'}).click();
    await page.waitForSelector('.plant-hero[data-running="false"]');
    const still = await arc();
    await page.waitForTimeout(200);
    assert.equal(await arc(), still);
    await page.getByRole('button', {name:'Play scene animation'}).press('Enter');
    for (const name of ['controls', 'optics', 'welding']) {
      await page.getByRole('button', {name:'Next scene'}).click();
      await page.waitForSelector('.scene.' + name + '[data-active=true]');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await page.locator('.inspection').scrollIntoViewIfNeeded();
    await page.waitForSelector('.inspection[data-paused="false"]');
    const toggle = page.getByRole('button', { name: /^(Play|Pause) inspection animation/ });
    const state = () => page.locator('.sweep').evaluate(el => getComputedStyle(el).transform);
    await page.waitForTimeout(500);
    const initial = await state();
    await page.waitForTimeout(350);
    assert.notEqual(await state(), initial, 'scan moves');
    await toggle.click();
    await page.waitForSelector('.inspection[data-paused="true"]');
    await page.waitForTimeout(100);
    const paused = await state();
    await page.waitForTimeout(400);
    assert.equal(await state(), paused, 'scan stays paused');
    await toggle.press('Enter');
    await page.waitForTimeout(350);
    assert.notEqual(await state(), paused, 'keyboard resumes simulation');
    await page.getByRole('button', { name: 'Replay inspection animation' }).click();
    const phase = () => page.locator('.phase b').evaluateAll(elements =>
      elements.findIndex(el => getComputedStyle(el).opacity === '1'));
    assert.equal(await phase(), 0);
    for (const index of [1, 2, 3]) {
      await page.waitForFunction(i => getComputedStyle(document.querySelectorAll('.phase b')[i]).opacity === '1', index, { timeout: 4000 });
    }
    for (const spot of await page.locator('.spot').all()) {
      await spot.click();
      assert.equal(await spot.getAttribute('aria-expanded'), 'true');
      assert.match(await page.locator('#equipment-detail a').getAttribute('href'), /^\/solutions\//);
      await page.keyboard.press('Escape');
      assert.equal(await spot.getAttribute('aria-expanded'), 'false');
    }
    if (width > 1024) {
      const nav = page.getByRole('button', { name: 'Show Industries menu' });
      await nav.click();
      assert.equal(await page.locator('.subnav a').count(), 6);
      await page.keyboard.press('Tab');
      await page.keyboard.press('Escape');
      assert.equal(await nav.getAttribute('aria-expanded'), 'false');
    }
    await page.getByRole('link', { name: 'Explore solutions' }).click();
    await page.waitForURL(base + '#solutions');
    await page.locator('.signal-chain').scrollIntoViewIfNeeded();
    await page.waitForSelector('.signal-chain .transmitting');
    await page.locator('.signal-chain').evaluate(el => el.scrollIntoView({block:'start',behavior:'instant'}));
    await page.waitForSelector('.inspection[data-paused="true"]');
    await page.getByRole('button', { name: 'Replay signal flow' }).click();
    await page.waitForFunction(() => document.querySelector('.signal-chain').getAnimations({subtree:true}).length > 0);
    console.log(width + 'px: scan, pause, keyboard resume, four phases, equipment details, anchor, auto-pause and signal flow OK');
    await page.close();
  }
  const reduced = await browser.newPage({ reducedMotion: 'reduce' });
  await reduced.goto(base);
  await reduced.locator('.signal-chain').scrollIntoViewIfNeeded();
  await reduced.waitForSelector('.signal-chain .transmitting');
  assert.equal(await reduced.locator('.simulation button, .signal-chain button, .scene-play').filter({visible:true}).count(), 0);
  assert.equal(await reduced.evaluate(() => document.getAnimations().filter(a => a instanceof CSSAnimation).length), 0);
  assert.equal(await reduced.locator('.phase b:last-child').evaluate(el => getComputedStyle(el).opacity), '1');
  console.log('Reduced motion: static scene, visible verdict and no motion controls OK');
} finally {
  await browser.close();
}
