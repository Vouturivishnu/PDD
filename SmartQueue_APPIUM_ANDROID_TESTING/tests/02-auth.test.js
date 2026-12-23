import { expect } from 'chai';
import { createDriver } from '../config/driver.js';
import { findByConfiguredText, saveScreenshot } from '../utils/testHooks.js';

describe('SmartQueue Android - authentication screen', function () {
  this.timeout(90000);
  let driver;

  before(async () => {
    driver = await createDriver();
  });

  it('AUTH-001 displays the configured welcome or sign-in screen', async () => {
    const element = await findByConfiguredText(driver, 'WELCOME_TEXT');
    await element.waitForDisplayed({ timeout: 20000 });
    expect(await element.isDisplayed()).to.equal(true);
  });

  it('AUTH-002 displays the configured login screen label', async () => {
    const element = await findByConfiguredText(driver, 'LOGIN_SCREEN_TEXT');
    await element.waitForDisplayed({ timeout: 20000 });
    expect(await element.isDisplayed()).to.equal(true);
  });

  afterEach(async function () {
    if (this.currentTest?.state === 'failed') {
      await saveScreenshot(driver, this.currentTest.title);
    }
  });

  after(async () => {
    if (driver) await driver.deleteSession();
  });
});
