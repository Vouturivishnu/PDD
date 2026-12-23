import { expect } from 'chai';
import { createDriver } from '../config/driver.js';

describe('Workflow 1 - Launch and permissions', function () {
  this.timeout(90000);
  let driver;

  before(async () => { driver = await createDriver(); });

  it('SQ-APP-001 launches SmartQueue and exposes UI hierarchy', async () => {
    const source = await driver.getPageSource();
    expect(source).to.be.a('string');
    expect(source.length).to.be.greaterThan(30);
  });

  it('SQ-APP-002 app remains responsive after launch', async () => {
    const source = await driver.getPageSource();
    expect(source.length).to.be.greaterThan(30);
  });

  after(async () => { if (driver) await driver.deleteSession(); });
});
