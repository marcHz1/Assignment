const puppeteer = require('puppeteer');

function parsePrice(text) {
  if (!text) return null;
  const cleaned = text.replace(/[^0-9,\.]/g, '').replace(',', '.');
  const price = parseFloat(cleaned);
  return isNaN(price) ? null : price;
}

async function scrapePage(url, selector) {
  let browser;
  try {
    browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    await page.setUserAgent(
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 13_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/118.0.5993.90 Safari/537.36'
    );

    await page.goto(url, { waitUntil: 'networkidle2' });

    await page.waitForSelector(selector, { timeout: 5000 });

    const priceText = await page.$eval(selector, el => el.textContent.trim());
    return parsePrice(priceText);
  } catch (err) {
    console.error(`Scraping failed for ${url}:`, err.message);
    return null;
  } finally {
    if (browser) await browser.close();
  }
}

async function getAmbitoQuote() {
  const url = 'https://www.ambito.com/contenidos/dolar.html';
  const selector = '.variation__value';
  const usdPrice = await scrapePage(url, selector);
  return { source: 'ambito', usdPrice };
}

async function getDolarHoyQuote() {
  const url = 'https://www.dolarhoy.com';
  const selector = '.tile.is-child h2';
  const usdPrice = await scrapePage(url, selector);
  return { source: 'dolarhoy', usdPrice };
}

async function getCronistaQuote() {
  const url =
    'https://www.cronista.com/MercadosOnline/moneda.html?id=ARSB';
  const selector = '.buy-value';
  const usdPrice = await scrapePage(url, selector);
  return { source: 'cronista', usdPrice };
}

module.exports = {
  getAmbitoQuote,
  getDolarHoyQuote,
  getCronistaQuote,
};
