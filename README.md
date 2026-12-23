# FashionAI - 60 GitHub Actions workflows

This pack contains 60 separate GitHub Actions YAML workflow files intended for the FashionAI repository.

## Critical warning
Creating 60 workflow files does NOT guarantee 60 green ticks. Each workflow must run and pass its checks. Some workflows are meaningful source/build/security inventories; the Appium, Selenium and k6 workflows require the corresponding test folders, an Android APK or test URL, and GitHub secrets.

The prior project context indicates a Vite + Three.js frontend in `web_frontend/` and PHP backend in `backend/`. If your actual repository uses different folder names, update the paths before running.

## Upload
Extract this ZIP and upload the CONTENTS of `.github/workflows/` directly into the existing repository folder `.github/workflows/`. Do not upload the outer `FashionAI_60_GitHub_Workflows` folder as a nested folder.

## Triggering
- Workflows 01-25 run on push and pull request (plus manual dispatch).
- Workflows 26-33 are manual dispatch to avoid unnecessary mobile/load runner costs.
- Workflows 34-60 are manual dispatch.
Open Actions, select a workflow, and click Run workflow for manually triggered workflows.

## Required repository structure
- `web_frontend/package.json`
- `web_frontend/index.html`
- `backend/`
- `SELENIUM_WEB_TESTING/package.json` and runnable tests
- `APPIUM_ANDROID_TESTING/package.json` and runnable tests
- `android-app/FashionAI.apk` for native Android Appium
- `LOAD_TESTING/scenarios/load.js`

## Required GitHub secrets
- `FASHIONAI_TEST_URL`: deployed test website URL for Selenium.
- `FASHIONAI_STAGING_URL`: authorized staging HTTP endpoint for k6.

## Safety / truthful results
Some checks are inventories and source presence checks, not full functional tests. They must not be presented as proof that a feature works. The Appium job requires a real APK. The k6 job must target only an authorized staging endpoint. Review failed logs and fix actual issues; never add steps that force a successful exit code.
