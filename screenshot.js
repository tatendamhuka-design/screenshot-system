const puppeteer = require('puppeteer');

const url = process.argv[2];

if (!url) {
  console.log('❌ Please provide a URL');
  process.exit(1);
}

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.goto(url, { waitUntil: 'networkidle2' });

  await autoScroll(page);

  await page.screenshot({
    path: `${url.replace(/https?:\/\//, '')}.png`,
    fullPage: true
  });

  console.log(`✅ Screenshot saved for ${url}`);

  await browser.close();
})();

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 300;

      const timer = setInterval(() => {
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= document.body.scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 200);
    });
  });
}