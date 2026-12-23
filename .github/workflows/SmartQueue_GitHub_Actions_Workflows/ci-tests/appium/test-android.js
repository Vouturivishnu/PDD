import { remote } from 'webdriverio';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const appPath = process.env.APP_PATH;
assert.ok(appPath, 'APP_PATH must point to the built SmartQueue APK');
assert.ok(fs.existsSync(appPath), `APK not found: ${appPath}`);

fs.mkdirSync('reports', { recursive: true });

const driver = await remote({
  hostname: '127.0.0.1',
  port: 4723,
  path: '/',
  capabilities: {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'GitHub Actions Emulator',
    'appium:app': appPath,
    'appium:autoGrantPermissions': false,
    'appium:newCommandTimeout': 120
  }
});

try {
  const source = await driver.getPageSource();
  assert.ok(source && source.length > 30, 'Android UI hierarchy is empty');
  const screenshot = await driver.takeScreenshot();
  fs.writeFileSync('reports/smartqueue-android-launch.png', screenshot, 'base64');
  fs.writeFileSync('reports/android-ui-hierarchy.xml', source);
  console.log('PASS: SmartQueue APK installed and launched; Android UI hierarchy captured.');
} finally {
  await driver.deleteSession();
}
