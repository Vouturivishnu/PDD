import { Builder, By } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:8080/';
const options = new chrome.Options();
if (process.env.HEADLESS === 'true') {
  options.addArguments('--headless=new', '--no-sandbox', '--disable-dev-shm-usage');
}
options.addArguments('--window-size=1440,1000');

const driver = await new Builder().forBrowser('chrome').setChromeOptions(options).build();
fs.mkdirSync('reports', { recursive: true });

try {
  await driver.get(baseUrl);
  await driver.wait(async () => {
    const body = await driver.findElement(By.css('body'));
    return (await body.getText()).length > 0 || (await driver.getTitle()).length > 0;
  }, 20000, 'Flutter Web page did not render a title or body text');

  const title = await driver.getTitle();
  const currentUrl = await driver.getCurrentUrl();
  assert.ok(currentUrl.startsWith(baseUrl), `Unexpected URL: ${currentUrl}`);
  console.log(`PASS: SmartQueue web loaded. Title="${title}", URL=${currentUrl}`);

  const screenshot = await driver.takeScreenshot();
  fs.writeFileSync('reports/smartqueue-web.png', screenshot, 'base64');
} finally {
  await driver.quit();
}
