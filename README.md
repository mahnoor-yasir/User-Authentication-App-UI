# Cove · User Authentication App UI

## [▶ Live testing · Open Cove in your browser](https://htmlpreview.github.io/?https://github.com/mahnoor-yasir/User-Authentication-App-UI/blob/75513be3765941264b1a50e75e6c76e1b767cae9/docs/index.html)

Scan the QR code or follow the link above. No download or GitHub account is required. Select **Create account** first and use fictional details. Reloading clears the demo accounts.

[<img src="docs/try-cove.svg" width="190" alt="Scan to open the public Cove browser demo">](https://htmlpreview.github.io/?https://github.com/mahnoor-yasir/User-Authentication-App-UI/blob/75513be3765941264b1a50e75e6c76e1b767cae9/docs/index.html)

The live link uses GitHub HTML Preview to run a saved version of this repository’s web app.

**React Native mobile app project** · Instructor Muhammad Shahbaz Ali

### Project team

| Name | Student ID |
| --- | --- |
| Maliha Ehsan | F2023266730 |
| Aneeqa Rao | F2023266940 |
| Mahnoor Yasir | F2023266580 |
| Misbah Ahmad | F2023266786 |
| Hafza Bibi | F2023266437 |

Cove is an offline classroom demo built with Expo SDK 54. The animated logo opens onto a sign-in screen with a custom SVG coastline. Each form uses the same labeled inputs, password controls, action buttons and notification banners.

## Screenshots

These screenshots come from the running React Native Web build in Chromium at a phone width of 390 pixels. Taller forms use extra height to show every control. The account and code are fictional.

| Animated splash | Sign in | Create account |
| :---: | :---: | :---: |
| ![Animated splash](docs/screenshots/splash.png) | ![Sign in](docs/screenshots/login.png) | ![Create account](docs/screenshots/signup.png) |

| Forgot password | Verify code | Set new password |
| :---: | :---: | :---: |
| ![Forgot password](docs/screenshots/forgot.png) | ![Verify code](docs/screenshots/otp.png) | ![Set new password](docs/screenshots/reset.png) |

| Account created | Signed in | Signed out |
| :---: | :---: | :---: |
| ![Account created](docs/screenshots/created.png) | ![Signed in](docs/screenshots/home.png) | ![Signed out](docs/screenshots/logout.png) |

### Validation and recovery messages

| Missing login details | Incorrect verification code | Password updated |
| :---: | :---: | :---: |
| ![Missing login details](docs/screenshots/validation.png) | ![Incorrect verification code](docs/screenshots/incorrect.png) | ![Password updated](docs/screenshots/updated.png) |

## Run the app

Use Node.js 22 LTS and npm. From the project folder, run

```sh
npm ci
npm start
```

Open the QR code with a compatible Expo Go client for SDK 54, or press **a** for an Android emulator or **i** for an iOS simulator on macOS. Use **npm run web** for a browser preview.

### Android test build

The [Android test APK workflow](https://github.com/mahnoor-yasir/User-Authentication-App-UI/actions/workflows/android.yml) builds a standalone ARM phone app. Download the **Cove-Android** artifact from a successful run while signed in to GitHub. Extract the ZIP before opening the APK. This test build includes its JavaScript bundle and uses Expo’s development signing key.

### Publish the web version

Run `npx expo export --platform web` followed by `node publish-web.cjs` and commit `docs/index.html`. For GitHub Pages, a maintainer can select **Settings → Pages → Deploy from a branch → main → /docs → Save**. The preview link and QR code above point to a fixed version. Update both when publishing a new demo.

## Classroom walkthrough

1. Submit the empty login form to see field errors. Select **Create account**.
2. Enter a sample name, a fictional address such as alex@example.com and a throwaway password of at least 10 characters. Try a mismatched confirmation and the visibility buttons.
3. Create the account, then select **Forgot password?** and **Get code**.
4. Try 000000 to see the attempt warning. Enter the six digits shown in the demo banner. A code lasts two minutes and allows five attempts. Resending after 30 seconds replaces the previous code.
5. Set a new password. Check that the old password fails and the new one works. Sign out to return to login.

## Scope and privacy

Use fictional data only. The simulator holds accounts and plain-text passwords in JavaScript memory until reload or process exit. Sign-out leaves the demo accounts available for another login. No account data is sent to a server or written to app storage. Codes are generated locally for display. Notifications are in-app messages. This app sends no email, SMS or push notifications.

The timers and attempt counts demonstrate UI behavior and can be bypassed by restarting the flow. For a live application, replace the simulator with a backend authentication provider that handles credential storage, verification, delivery, rate limiting and sessions. Remove the visible demo code.

## Project guide

| File | Purpose |
| --- | --- |
| App.js | Animated splash with reduced-motion support, forms, keyboard handling, safe areas, signed-in view and Android back behavior |
| components/Coast.js | Original SVG illustration and Cove logo |
| components/Controls.js | Reusable fields, visibility controls, buttons and accessible message banners |
| auth.js | Validation, in-memory accounts and single-use reset logic |
| tests/auth.test.js | Seven automated logic tests with a simulated clock |

## Verification

Run `npm test` for the logic tests and `npx expo export --platform all` to compile the Android, iOS and web bundles. The browser walkthrough was checked at 320 × 568, 390 × 844 and 768 × 1024. Native device testing remains open, especially for soft keyboards, VoiceOver, TalkBack and large text.

---

## Original Authentication UI Implementation

**Developed by:** Misbah Ahmad  
**Student ID:** F2023266786

### Individual Contribution

- User interface design for all authentication screens
- Reusable UI components
- Form validation
- Screen navigation
- Authentication flow interface
- Consistent styling and theme

### Application Screenshots

| Splash Screen | Login Screen | Signup Screen |
|:---:|:---:|:---:|
| ![Splash](Misbah-UI-Components/screenshots/01-%20splash.png) | ![Login](Misbah-UI-Components/screenshots/02-%20login.png) | ![Signup](Misbah-UI-Components/screenshots/03-signup.png) |

| Forgot Password | OTP Verification | Reset Password |
|:---:|:---:|:---:|
| ![Forgot](Misbah-UI-Components/screenshots/04-%20forgot.png) | ![OTP](Misbah-UI-Components/screenshots/05-%20otp.png) | ![Reset](Misbah-UI-Components/screenshots/06-%20reset.png) |

### Home Screen

<img src="Misbah-UI-Components/screenshots/07-%20home.png" width="260" alt="Home Screen">

### Source Code

[View Original Implementation](Misbah-UI-Components/)

