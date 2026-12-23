import 'dotenv/config';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

export async function createDriver() {
  const options = new chrome.Options();
  if (process.env.HEADLESS === 'true') {
    options.addArguments('--headless=new');
  }
  options.addArguments('--window-size=1440,1000');
  options.addArguments('--disable-notifications');

  return new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();
}
