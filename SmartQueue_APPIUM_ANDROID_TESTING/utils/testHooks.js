import fs from 'node:fs';
import path from 'node:path';

export async function saveScreenshot(driver, testTitle) {
  if (!driver) return;
  const dir = path.resolve('reports', 'screenshots');
  fs.mkdirSync(dir, { recursive: true });
  const safeName = testTitle.replace(/[^a-z0-9-_]/gi, '_');
  const image = await driver.takeScreenshot();
  fs.writeFileSync(path.join(dir, `${Date.now()}-${safeName}.png`), image, 'base64');
}

export async function findByConfiguredText(driver, envName) {
  const value = process.env[envName]?.trim();
  if (!value) {
    throw new Error(
      `${envName} is not configured. Inspect the app accessibility hierarchy and set it in .env`
    );
  }
  return driver.$(`android=new UiSelector().textContains(${JSON.stringify(value)})`);
}

export async function findByAccessibilityId(driver, envName) {
  const value = process.env[envName]?.trim();
  if (!value) {
    throw new Error(
      `${envName} is not configured. Add a Flutter Semantics label / resource id and set it in .env`
    );
  }
  return driver.$(`~${value}`);
}
