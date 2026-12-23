import { createDriver } from '../config/driver.js';

const driver = await createDriver();
try {
  console.log('--- SmartQueue current Android UI hierarchy ---');
  console.log(await driver.getPageSource());
} finally {
  await driver.deleteSession();
}
