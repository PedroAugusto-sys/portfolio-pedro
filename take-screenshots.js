import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  // Desktop PT-BR
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('http://localhost:5173');
  await page.waitForTimeout(3000);
  await page.screenshot({ path: '/opt/cursor/artifacts/screenshots-after/desktop-pt-hero.png', fullPage: false });
  
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 4));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/opt/cursor/artifacts/screenshots-after/desktop-pt-about.png', fullPage: false });
  
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/opt/cursor/artifacts/screenshots-after/desktop-pt-projects.png', fullPage: false });

  // Mobile PT-BR
  await page.setViewportSize({ width: 375, height: 812 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/opt/cursor/artifacts/screenshots-after/mobile-pt-hero.png', fullPage: false });
  
  await page.evaluate(() => window.scrollTo(0, 500));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: '/opt/cursor/artifacts/screenshots-after/mobile-pt-nav.png', fullPage: false });

  await browser.close();
  console.log('Screenshots saved successfully!');
})();
