# SmartQueue GitHub Actions workflow pack

This pack is intended to be copied into the root of the Smart-Queue Flutter repository. It adds separate GitHub Actions workflows for Appium Android, Selenium Web, k6 load testing, and workflow YAML validation.

## Upload these paths
Copy the `.github` and `ci-tests` folders into the root of your Smart-Queue repository, preserving the directory structure. Do not upload only the YAML files without their matching test scripts.

## Required GitHub repository secret
Open repository Settings -> Secrets and variables -> Actions -> New repository secret.

1. `GOOGLE_SERVICES_JSON_BASE64`: Base64-encoded contents of your Firebase Android `google-services.json`. Needed by Android CI build.
2. `SMARTQUEUE_STAGING_URL`: HTTP URL for a staging endpoint you own and are authorized to load test. Do not use a production endpoint or third-party map service.

PowerShell command to encode Firebase config:
`[Convert]::ToBase64String([IO.File]::ReadAllBytes("android/app/google-services.json"))`

Do not commit the raw Firebase config, private keys, service-account files, passwords or tokens.

## How to upload through GitHub website
1. Open your repository -> Add file -> Upload files.
2. Drag the `.github` folder and `ci-tests` folder from the extracted ZIP into the upload area. GitHub's browser uploader sometimes does not preserve hidden `.github` folders when dragging the folder; if so, create `.github/workflows` manually using Add file -> Create new file and use the full path in the filename.
3. Commit directly to `main` or create a pull request.
4. Open Actions and inspect each workflow run.

## What each workflow verifies
- Appium: builds the Flutter Android x86_64 debug APK, starts an Android emulator and Appium UiAutomator2, installs/launches the APK and captures UI hierarchy/screenshot.
- Selenium: builds Flutter Web, serves the build locally in CI, opens it in headless Chrome and verifies the page renders.
- k6: runs a conservative 2-to-5 virtual-user test against the configured staging URL. It intentionally fails if no authorized staging URL is configured.
- Workflow validation: runs actionlint against GitHub Actions YAML.

## Green checks
A green check is earned only when the workflow's real steps complete successfully. A failed run must be opened in Actions -> select failed run -> select failed job -> expand the red step and fix the first error. These workflows do not fake success.

## Important limits
The Appium workflow is a real Android install/launch smoke test, not yet full sign-in/queue/token functional coverage. Add semantic labels and test accounts before automating state-changing flows. The Selenium workflow is a browser-load smoke test; add stable Flutter web semantics/selectors for detailed user journeys. k6 tests only the configured staging URL's GET response; replace/extend it with documented, safe Cloud Function/API scenarios after verifying request contracts.
