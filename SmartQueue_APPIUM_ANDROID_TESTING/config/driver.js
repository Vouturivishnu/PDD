import 'dotenv/config';
import { remote } from 'webdriverio';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, '..');

export async function createDriver() {
  const capabilities = {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': process.env.DEVICE_NAME || 'Android Emulator',
    'appium:newCommandTimeout': 120,
    'appium:autoGrantPermissions': false,
    'appium:appWaitDuration': 30000,
    'appium:fullReset': false
  };

  if (process.env.APP_PATH?.trim()) {
    capabilities['appium:app'] = path.resolve(projectRoot, process.env.APP_PATH);
  } else if (process.env.APP_PACKAGE?.trim() && process.env.APP_ACTIVITY?.trim()) {
    capabilities['appium:appPackage'] = process.env.APP_PACKAGE.trim();
    capabilities['appium:appActivity'] = process.env.APP_ACTIVITY.trim();
  } else {
    throw new Error(
      'Configure APP_PATH OR both APP_PACKAGE and APP_ACTIVITY in .env'
    );
  }

  return remote({
    hostname: process.env.APPIUM_HOST || '127.0.0.1',
    port: Number(process.env.APPIUM_PORT || 4723),
    path: '/',
    logLevel: 'warn',
    capabilities
  });
}
