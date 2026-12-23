# SmartQueue Appium Android Testing

This is a Node.js + WebdriverIO + Appium 2 + UiAutomator2 starter test suite for the SmartQueue Flutter Android app.

## Project-specific coverage
- App launch and Android runtime
- Authentication/welcome screen visibility
- Dashboard and queue screen visibility
- Join Queue control
- Digital token UI
- Cancel token UI

The SmartQueue repository documents Flutter Android, Firebase Authentication (email/password, Google and anonymous guest), Firestore queue tokens, location-based discovery, FCM notifications and role-gated staff tools. These tests start with launch and UI verification. To automate real sign-in, queue creation, token cancellation and staff actions, add the exact selectors and dedicated test account after inspecting the app.

## Setup (Windows)
1. Install Node.js 20+, Java JDK, Android Studio and Android SDK Platform Tools.
2. Start an Android emulator in Android Studio, or connect a real Android phone with USB debugging enabled.
3. Confirm `adb devices` shows your device.
4. Put the SmartQueue APK at `artifacts/SmartQueue.apk` OR configure installed package/activity in `.env`.
5. Copy `.env.example` to `.env` and configure it.
6. Run `run-appium.bat`.

## Get the APK
The repository README describes building an ARM64 APK using:
`flutter build apk --release --no-pub --target-platform=android-arm64`
The release asset availability depends on a published GitHub Release. Obtain the APK from the repository's Releases page or build from the source repository.

## Determine package and launcher activity
If using an already installed app, run:
`adb shell pm list packages | findstr /i smart`
Then inspect launcher activity with Android tooling / APK analyzer. Set APP_PACKAGE and APP_ACTIVITY in `.env`.

## Find Flutter accessibility selectors
Start Appium and run the launch smoke test. Use:
`driver.getPageSource()`
The XML hierarchy is returned by the test session. Inspect labels, text and resource IDs. For reliable Flutter automation, add `Semantics(label: 'join_queue_button', button: true, child: ...)` around interactive widgets, then set `JOIN_QUEUE_ACCESSIBILITY_ID=join_queue_button`.

Do not assume labels in the sample `.env` exist. Empty values intentionally make project-specific tests fail with an actionable setup message rather than passing falsely.

## Run
`npm install`
`npx appium driver install uiautomator2`
Start Appium server: `npx appium`
In another terminal: `npm test`

Or run `run-appium.bat` (starts Appium in a separate terminal).

## Notes
- Do not use a production user account or create/cancel real customer tokens.
- Use a Firebase test project / Emulator Suite and dedicated test accounts for state-changing tests.
- Never commit `.env`, credentials, service account keys, Firebase configuration secrets or user data.
