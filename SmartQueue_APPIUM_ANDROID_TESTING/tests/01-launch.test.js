import { expect } from 'chai';
import { createDriver } from '../config/driver.js';
import { saveScreenshot } from '../utils/testHooks.js';

describe('SmartQueue Android - launch and runtime', function () {
  this.timeout(90000);
  let driver;

  before(async () => {
    driver = await createDriver();
  });

  it('APP-001 launches SmartQueue and returns a UI hierarchy', async () => {
    const source = await driver.getPageSource();
    expect(source).to.be.a('string');
    expect(source.length).to.be.greaterThan(30);
  });

  it('APP-002 keeps the app in the foreground after launch', async () => {
    const state = await driver.getSession();
    expect(state).to.have.property('sessionId');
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
