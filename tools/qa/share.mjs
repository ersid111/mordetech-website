import { launch } from './browser.mjs';

// Render the current hero with the real logo, fonts and static inspection state.
const browser = await launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
  await page.goto('http://127.0.0.1:3500/');
  await page.addStyleTag({ content: `
    * { transition: none !important; }
    body header.sticky { position: absolute; width: 100%; background: transparent; border: 0; top: 24px; }
    header .shell > :not(:first-child), .hero-actions, .inspection figcaption, .spot { display: none !important; }
    header .brand-name { font-size: 30px; }
    header .brand-name small { font-size: 12px; }
    header .shell a img { width: 54px; height: 54px; }
    body .plant-hero .intro { height: 630px; padding-block: 100px 0; }
    body .hero-copy .eyebrow { font-size: 14px; }
    body .hero-copy .hero-description { font-size: 21px; }
  ` });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.querySelector('.plant-hero').offsetHeight === 630, null, { timeout: 3000 });
  await page.screenshot({ path: 'public/images/og-preview.png' });
} finally {
  await browser.close();
}
