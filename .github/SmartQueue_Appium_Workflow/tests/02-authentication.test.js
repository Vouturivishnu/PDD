import { expect } from 'chai';
import { createDriver } from '../config/driver.js';
import { AuthPage } from '../pages/auth.page.js';

describe('Workflow 2 - Authentication and guest access', function () {
  this.timeout(90000);
  let driver, auth;

  before(async () => {
    driver = await createDriver();
    auth = new AuthPage(driver);
  });

  it('SQ-AUTH-001 displays the configured welcome screen', async () => {
    expect(await auth.welcomeVisible()).to.equal(true);
  });

  it('SQ-AUTH-002 displays the configured login screen', async () => {
    expect(await auth.loginVisible()).to.equal(true);
  });

  it('SQ-AUTH-003 provides guest access control', async () => {
    const guest = await auth.guestButton();
    expect(await guest.isDisplayed()).to.equal(true);
  });

  // Use only a dedicated Firebase test account before enabling this:
  // it('SQ-AUTH-004 signs in with valid test credentials', async () => {
  //   await auth.login(process.env.TEST_EMAIL, process.env.TEST_PASSWORD);
  // });

  after(async () => { if (driver) await driver.deleteSession(); });
});
