import 'dotenv/config';
import { remote } from 'webdriverio';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export async function createDriver() {
  const caps = {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': process.env.DEVICE_NAME || 'Android Emulator',
    'appium:newCommandTimeout': 120,
    'appium:autoGrantPermissions': false,
    'appium:appWaitDuration': 30000
  };

  if (process.env.APP_PATH?.trim()) {
    caps['appium:app'] = path.resolve(root, process.env.APP_PATH);
  } else if (process.env.APP_PACKAGE?.trim() && process.env.APP_ACTIVITY?.trim()) {
    caps['appium:appPackage'] = process.env.APP_PACKAGE.trim();
    caps['appium:appActivity'] = process.env.APP_ACTIVITY.trim();
  } else {
    throw new Error('Set APP_PATH or both APP_PACKAGE and APP_ACTIVITY in .env');
  }

  return remote({
    hostname: process.env.APPIUM_HOST || '127.0.0.1',
    port: Number(process.env.APPIUM_PORT || 4723),
    path: '/',
    logLevel: 'warn',
    capabilities: caps
  });
}
