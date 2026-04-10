const fs = require('fs');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  const urls = fs.readFileSync('urls.txt', 'utf-8').split('\n');

  for (let url of urls) {
    if (!url) continue;

    console.log(`📸 Capturing ${url}`);

    await page.goto(url, { waitUntil: 'networkidle2' });

    await page.screenshot({
      path: `${url.replace(/https?:\/\//, '')}.png`,
      fullPage: true
    });
  }

  await browser.close();
})();