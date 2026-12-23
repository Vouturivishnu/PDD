import { expect } from 'chai';
import { createDriver } from '../config/driver.js';
import { DiscoveryPage } from '../pages/discovery.page.js';

describe('Workflow 3 - Nearby service discovery', function () {
  this.timeout(90000);
  let driver, discovery;

  before(async () => {
    driver = await createDriver();
    discovery = new DiscoveryPage(driver);
  });

  it('SQ-DISC-001 displays service discovery screen', async () => {
    expect(await discovery.screenVisible()).to.equal(true);
  });

  it('SQ-DISC-002 exposes a configured service item', async () => {
    const item = await driver.$(`~${process.env.SERVICE_ITEM_ID}`);
    expect(await item.isDisplayed()).to.equal(true);
  });

  after(async () => { if (driver) await driver.deleteSession(); });
});
