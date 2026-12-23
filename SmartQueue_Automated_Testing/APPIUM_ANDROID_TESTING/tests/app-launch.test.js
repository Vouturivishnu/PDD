import 'dotenv/config';
import { expect } from 'chai';
import { createDriver } from '../config/driver.js';

describe('SmartQueue Android - launch smoke test', function () {
  this.timeout(90000);
  let driver;

  before(async () => {
    driver = await createDriver();
  });

  it('launches the app and exposes a UI hierarchy', async () => {
    const source = await driver.getPageSource();
    expect(source).to.be.a('string');
    expect(source.length).to.be.greaterThan(20);
  });

  after(async () => {
    if (driver) await driver.deleteSession();
  });
});
