import { expect } from 'chai';
import { createDriver } from '../config/driver.js';
import { QueuePage } from '../pages/queue.page.js';

describe('Workflow 4 - Queue joining and digital token', function () {
  this.timeout(90000);
  let driver, queue;

  before(async () => {
    driver = await createDriver();
    queue = new QueuePage(driver);
  });

  it('SQ-QUEUE-001 displays queue details', async () => {
    expect(await queue.detailsVisible()).to.equal(true);
  });

  it('SQ-QUEUE-002 exposes Join Queue control', async () => {
    const button = await driver.$(`~${process.env.JOIN_QUEUE_BUTTON_ID}`);
    expect(await button.isDisplayed()).to.equal(true);
  });

  // Enable state-changing test only with a dedicated Firebase test project:
  // it('SQ-QUEUE-003 joins queue and receives a token', async () => {
  //   await queue.joinQueue();
  //   expect(await queue.tokenVisible()).to.equal(true);
  // });

  after(async () => { if (driver) await driver.deleteSession(); });
});
