import assert from 'node:assert/strict';
import { launch } from './browser.mjs';

const browser = await launch();
try {
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: width > 400 ? 900 : 780 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(process.env.PREVIEW_URL || 'http://127.0.0.1:3500/');
    await page.evaluate(() => document.fonts.ready);
    const click = name => page.getByRole('button', { name }).click({ timeout: 6000 });
    await page.waitForTimeout(700);
    await page.screenshot({path: '.next/hero-ai-' + width + '.png'});
    await click('Try AI vision');
    await page.waitForSelector('dialog[open] canvas');
    assert.match(await page.innerText('.verdict'), /Pass/);
    await click('Part 02');
    assert.match(await page.innerText('.camera-view'), /Blocked bore/);
    assert.match(await page.innerText('.verdict'), /Reject/);
    await page.waitForTimeout(800);
    await page.screenshot({path: '.next/demo-ai-' + width + '.png'});
    await click('Part 03');
    assert.match(await page.innerText('.camera-view'), /Chipped rim/);
    await click('Show on line');
    await page.waitForSelector('figure[data-reject="true"]');
    assert.match(await page.locator('.phase').textContent(), /PLC received · Reject/);
    assert.equal(await page.locator('dialog[open]').count(), 0);
    await click('Try AI vision');
    await click('Part 01');
    await click('Show on line');
    await page.waitForSelector('figure[data-reject="false"]');
    assert.deepEqual(errors, []);
    console.log(width + 'px: clear, blocked, chipped, controller reject and recovery verified');
    await page.close();
  }
} finally {
  await browser.close();
}
