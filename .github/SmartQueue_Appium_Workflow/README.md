# SmartQueue Appium Android Test Workflow

This project is organized around the SmartQueue user journey:
1. App launch and permissions
2. Authentication / guest access
3. Discover nearby services
4. Open a service and view queue information
5. Join queue and receive digital token
6. Track queue and cancel token
7. Notifications and profile / staff checks

Technology: Node.js, Mocha, Chai, WebdriverIO, Appium 2, UiAutomator2.

## Important
This is a runnable starter structure, but project-specific selectors and actions must be configured from the real SmartQueue APK. Do not assume the example text labels exist. The workflow tests fail with a clear configuration error when selectors are missing rather than falsely passing.

## Setup (Windows)
- Install Node.js 20+, Java JDK, Android Studio + Android SDK Platform Tools.
- Start Android emulator or connect Android device with USB debugging.
- Verify device: `adb devices`
- Put APK at `app/SmartQueue.apk`, or configure installed package/activity in `.env`.
- Copy `.env.example` to `.env` and fill in actual app labels/accessibility IDs.
- Run `run-appium.bat`.

## Workflow selector configuration
Use the included `tools/inspect-screen.js` or Appium Inspector to inspect the actual UI hierarchy. Prefer Flutter `Semantics(label: "...")` labels for stable accessibility IDs. Configure `.env` values to match actual labels/IDs.

## Test data
Use a dedicated Firebase test project and test account. Do not run queue join/cancel workflows against real customer queues or production data.
