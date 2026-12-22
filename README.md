# AuthApp · User Authentication App UI

## About

**[▶ Try AuthApp in your browser](https://htmlpreview.github.io/?https://github.com/mahnoor-yasir/User-Authentication-App-UI/blob/main/docs/authapp.html)** · [Part 3](#part-3--notifications-error-handling-and-security) · [Project team](#project-team)

Create a sample account to try login and password recovery. This React Native classroom demo runs in memory. Use fictional details only. Reloading clears the accounts.

[<img src="docs/authapp-qr.svg" width="160" alt="Scan to try AuthApp on your phone">](https://htmlpreview.github.io/?https://github.com/mahnoor-yasir/User-Authentication-App-UI/blob/main/docs/authapp.html)

**React Native mobile app project** · Instructor Muhammad Shahbaz Ali

### Project team

| Name | Student ID |
| --- | --- |
| Maliha Ehsan | F2023266730 |
| Aneeqa Rao | F2023266940 |
| Mahnoor Yasir | F2023266580 |
| Misbah Ahmad | F2023266786 |
| Hafza Bibi | F2023266437 |

For the Android demo, run `npm run prepare:android` from the repository root. In `dist/AuthApp`, run `npm ci` and `npm start`, then run `npm run android` in a second terminal from that folder.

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

### Original UI screenshots

These images document the original design. Use the live demo above for the current verification flow.

| Splash Screen | Login Screen | Signup Screen |
|:---:|:---:|:---:|
| ![Splash](Misbah-UI-Components/screenshots/01-%20splash.png) | ![Login](Misbah-UI-Components/screenshots/02-%20login.png) | ![Signup](Misbah-UI-Components/screenshots/03-signup.png) |

| Forgot Password | OTP Verification | Reset Password |
|:---:|:---:|:---:|
| ![Forgot](Misbah-UI-Components/screenshots/04-%20forgot.png) | ![OTP](Misbah-UI-Components/screenshots/05-%20otp.png) | ![Reset](Misbah-UI-Components/screenshots/06-%20reset.png) |

### Home Screen

<img src="Misbah-UI-Components/screenshots/07-%20home.png" width="260" alt="Home Screen">

### Source Code

[View original UI at its introduction](https://github.com/mahnoor-yasir/User-Authentication-App-UI/tree/91e231f0e95fa4c73833a658053f1824b24b9a5a/Misbah-UI-Components)

## Part 3 · Notifications, error handling and security

**Maliha Ehsan · F2023266730**

I built [separate demo extensions](auth-feedback/) for the team’s AuthApp screens so users can see what happened, correct a mistake and recover their demo account. I focused on the following three areas.

| Area | What I implemented |
| --- | --- |
| In-app notifications | I added distinct success and error banners with icons, text and accessibility labels. I connected feedback to signup, login, code replacement, password changes and logout. |
| Error handling | I cleared stale errors as users edited fields, added reset confirmation and showed remaining attempts for incorrect codes. I kept failed login messages the same for unknown accounts and wrong passwords. |
| Security in the demo | I replaced the fixed code with a six-digit code for each request. Each code lasts two minutes, allows five attempts and has a 30-second resend delay. Verification allows one reset for the same account within five minutes. |

| Signup confirmation | Failed login | Code recovery |
| :---: | :---: | :---: |
| ![Success banner](docs/created.png) | ![Login feedback](docs/error.png) | ![Countdown and attempts](docs/recovery.png) |

### Try my contribution

1. Select **New here? Create an account** and use a fictional email and a throwaway password with at least eight characters, a letter and a number.
2. Try a wrong password. Correct the input and see the old message disappear.
3. Select **Forgot password?** and enter the registered email. Try **000000** to see the remaining attempts.
4. Wait 30 seconds, request a replacement and try the previous code. Verify with the newest code and enter matching new passwords.
5. Confirm that the old password fails, the new password works and **Log out** returns to login.

**Implementation** · [Notifications](auth-feedback/src/components.js) · [Recovery screens](auth-feedback/src/screens/Recovery.js) · [Demo service](auth-feedback/src/authService.js) · [Part 3 tests](auth-feedback/tests/feedback.test.mjs)

**Demo boundaries** · Passwords and codes exist in plain text in memory. The code appears on screen for classroom testing. All checks run locally. There is no server, email, SMS or push delivery.

### Run and test

Use Node.js 22.11 or newer. Run `npm test` at the repository root for the six Part 3 tests. Run `npm ci` then `npm run build` to regenerate [the browser demo](docs/authapp.html). It uses the same screen components and service with a browser navigation adapter.


