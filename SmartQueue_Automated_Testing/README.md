# SmartQueue Automated Testing Pack

This pack follows the public Smart-Queue repository's architecture: Flutter Android + Flutter Web, Firebase Authentication/Firestore, and Node.js Firebase Cloud Functions.

It contains three separate automation projects:
1. `SELENIUM_WEB_TESTING` – browser tests for the deployed/local Flutter Web build.
2. `APPIUM_ANDROID_TESTING` – Android app launch and UI automation.
3. `LOAD_TESTING` – k6 HTTP load tests for an explicitly configured, authorized HTTP endpoint (for example, a deployed Cloud Function or your own API).

## Important configuration
The reference repository is Flutter/Firebase, not a conventional REST + SQL application. Do not assume there is a `/api/status` endpoint. Configure the real web URL, Android package/activity or APK, and an actual HTTP Cloud Function URL before running.

### Requirements
- Node.js 20+
- Google Chrome
- Java JDK and Android SDK / Android Studio
- Appium 2 + UiAutomator2 driver
- k6
- Flutter project / APK and access to the Firebase project, if applicable

## 1. Selenium Web
Open `SELENIUM_WEB_TESTING/.env.example`, copy it to `.env`, and set `BASE_URL`.
```bat
cd SELENIUM_WEB_TESTING
copy .env.example .env
npm install
npm test
```
The starter tests verify the site loads and that the document is usable. Add project-specific selectors after inspecting the actual Flutter Web DOM/accessibility semantics. Flutter Web can expose different DOM structures depending on its renderer and semantics settings.

## 2. Appium Android
Copy `.env.example` to `.env` and set either `APP_PATH` to your APK or `APP_PACKAGE` and `APP_ACTIVITY` for an installed app.
```bat
cd APPIUM_ANDROID_TESTING
copy .env.example .env
npm install
npx appium driver install uiautomator2
```
Start an emulator or connect a device, then run:
```bat
run-appium.bat
```
The starter test launches the app and confirms a UI hierarchy is returned. Add real accessibility IDs/resource IDs for SmartQueue flows (sign-in, guest access, queue discovery, token booking, tracking, profile, staff console). Do not guess selectors.

## 3. Load Testing
Set `BASE_URL` to a real HTTP endpoint you own/control. Start with a small smoke run. Do not point stress/spike tests at public third-party services, Firebase endpoints, or production without authorization and a test plan.
```bat
cd LOAD_TESTING
copy .env.example .env
run-smoke.bat
```
`load.js` sends GET requests only to the configured endpoint. Replace/extend it with documented Cloud Function/API requests and test credentials in a safe staging environment.

## Reports
Each project writes JSON results to its own `reports/` folder. These are execution outputs; this starter pack does not claim tests have already passed. `REPORTING` contains a Node.js ExcelJS workbook generator that creates a blank, clearly marked results workbook. Populate it from actual test output after execution.

## Suggested SmartQueue test coverage
- Auth: email/password, Google sign-in, guest entry (use dedicated test accounts).
- Queue: discover service, join queue, duplicate join prevention, token status, cancel own token.
- Appointments/bookings: validation and confirmation.
- Maps: permission handling, nearby discovery, empty/error/offline states.
- Staff: role-gated staff console and queue actions (test only with authorized test staff).
- Notifications: permission prompts and token registration (avoid sending real users notifications).
- Firestore: owner-scoped access and security rules (use Firebase Emulator Suite for rule tests where possible).

Never commit Firebase service-account keys, `google-services.json` secrets, passwords, tokens, or production user data.
