import { expect } from 'chai';
import { createDriver } from '../config/driver.js';
import { QueuePage } from '../pages/queue.page.js';

describe('Workflow 5 - Queue tracking and cancellation', function () {
  this.timeout(90000);
  let driver, queue;

  before(async () => {
    driver = await createDriver();
    queue = new QueuePage(driver);
  });

  it('SQ-TRACK-001 displays queue position when a test token exists', async () => {
    expect(await queue.queuePositionVisible()).to.equal(true);
  });

  it('SQ-TRACK-002 exposes cancellation control for an owned test token', async () => {
    const cancel = await driver.$(`~${process.env.CANCEL_TOKEN_BUTTON_ID}`);
    expect(await cancel.isDisplayed()).to.equal(true);
  });

  // Enable only in a test Firebase project and create a disposable test token:
  // it('SQ-TRACK-003 cancels the current test token', async () => {
  //   await queue.cancelToken();
  // });

  after(async () => { if (driver) await driver.deleteSession(); });
});
