import 'dotenv/config';
import { remote } from 'webdriverio';

export async function createDriver() {
  const caps = {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': process.env.DEVICE_NAME || 'Android Emulator',
    'appium:newCommandTimeout': 120,
    'appium:autoGrantPermissions': true
  };

  if (process.env.APP_PATH) {
    caps['appium:app'] = process.env.APP_PATH;
  } else if (process.env.APP_PACKAGE && process.env.APP_ACTIVITY) {
    caps['appium:appPackage'] = process.env.APP_PACKAGE;
    caps['appium:appActivity'] = process.env.APP_ACTIVITY;
  } else {
    throw new Error('Set APP_PATH or both APP_PACKAGE and APP_ACTIVITY in .env');
  }

  return remote({
    hostname: process.env.APPIUM_HOST || '127.0.0.1',
    port: Number(process.env.APPIUM_PORT || 4723),
    path: '/',
    capabilities: caps
  });
}
