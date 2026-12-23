import 'dotenv/config';
import { expect } from 'chai';
import { createDriver } from '../config/driver.js';

describe('SmartQueue Flutter Web - smoke checks', function () {
  this.timeout(45000);
  let driver;

  before(async () => {
    if (!process.env.BASE_URL) throw new Error('Set BASE_URL in .env');
    driver = await createDriver();
  });

  it('opens the configured SmartQueue web application', async () => {
    await driver.get(process.env.BASE_URL);
    const currentUrl = await driver.getCurrentUrl();
    expect(currentUrl).to.include(new URL(process.env.BASE_URL).host);
  });

  it('renders a non-empty page title or visible body', async () => {
    const title = await driver.getTitle();
    const bodyText = await driver.findElement({ css: 'body' }).getText();
    expect(title.length + bodyText.trim().length).to.be.greaterThan(0);
  });

  after(async () => {
    if (driver) await driver.quit();
  });
});
