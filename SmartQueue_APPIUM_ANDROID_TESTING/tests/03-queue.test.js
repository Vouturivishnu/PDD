import { expect } from 'chai';
import { createDriver } from '../config/driver.js';
import { findByConfiguredText, findByAccessibilityId, saveScreenshot } from '../utils/testHooks.js';

describe('SmartQueue Android - queue and digital token UI', function () {
  this.timeout(90000);
  let driver;

  before(async () => {
    driver = await createDriver();
  });

  it('QUEUE-001 displays the configured dashboard', async () => {
    const dashboard = await findByConfiguredText(driver, 'DASHBOARD_TEXT');
    await dashboard.waitForDisplayed({ timeout: 20000 });
    expect(await dashboard.isDisplayed()).to.equal(true);
  });

  it('QUEUE-002 displays the configured queue screen', async () => {
    const queue = await findByConfiguredText(driver, 'QUEUE_SCREEN_TEXT');
    await queue.waitForDisplayed({ timeout: 20000 });
    expect(await queue.isDisplayed()).to.equal(true);
  });

  it('QUEUE-003 exposes the Join Queue control', async () => {
    const join = await findByAccessibilityId(driver, 'JOIN_QUEUE_ACCESSIBILITY_ID');
    await join.waitForDisplayed({ timeout: 15000 });
    expect(await join.isDisplayed()).to.equal(true);
  });

  it('QUEUE-004 exposes the digital token control or token view', async () => {
    const token = await findByAccessibilityId(driver, 'TOKEN_ACCESSIBILITY_ID');
    await token.waitForDisplayed({ timeout: 15000 });
    expect(await token.isDisplayed()).to.equal(true);
  });

  it('QUEUE-005 exposes the cancel-token control when a test token exists', async () => {
    const cancel = await findByAccessibilityId(driver, 'CANCEL_TOKEN_ACCESSIBILITY_ID');
    await cancel.waitForDisplayed({ timeout: 15000 });
    expect(await cancel.isDisplayed()).to.equal(true);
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
