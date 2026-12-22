<div align="center">

# 🔐 User Authentication App UI

### 📱 A Modern, Responsive & Reusable Authentication UI built with React Native

![React Native](https://img.shields.io/badge/React%20Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React Navigation](https://img.shields.io/badge/React%20Navigation-6B52AE?style=for-the-badge&logo=reactrouter&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-3DDC84?style=for-the-badge&logo=android&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Completed-brightgreen?style=for-the-badge)

<br/>

> 🎯 **Project Goal:** Design a modern, intuitive, and accessible user authentication interface focusing on usability, consistency, and reusability of components.

<br/>

[🚀 Features](#-features) • [📸 Screens](#-screens) • [🛠 Tech Stack](#-tech-stack) • [⚙️ Installation](#️-installation) • [📂 Structure](#-project-structure) • [🧪 Testing](#-testing)

</div>

---

## 📌 Project Overview

This project is a **React Native based User Authentication UI** that delivers a clean, modern, and user-friendly experience for onboarding users into a mobile application.

It includes a complete authentication flow starting from a branded **Splash Screen** to **Login**, **Signup**, **Forgot Password**, and **OTP Verification** — all built with **reusable components**, proper **form validation**, and clear **error/success feedback**.

The UI is designed to be:
- ✅ **Responsive** across different screen sizes
- ✅ **Accessible** with clear labels and contrast
- ✅ **Consistent** with a shared design system
- ✅ **Modular** so components can be reused in any project

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🎨 UI / UX
- 🌈 Modern & clean design system
- 📱 Fully responsive layout
- 🔔 Error & success message design
- 👁️ Password visibility toggle
- ⚡ Smooth animations on Splash Screen
- ♿ Accessibility-friendly elements

</td>
<td width="50%">

### ⚙️ Functionality
- 🚀 Splash Screen with branding
- 🔑 Login Screen with validation
- 📝 Signup Screen with confirm password
- 🔒 Forgot Password flow
- 🔢 OTP Verification screen
- 🧩 Reusable Input & Button components

</td>
</tr>
</table>

---

## 📸 Screens

<div align="center">

| 🚀 Splash | 🔑 Login | 📝 Signup |
|:---:|:---:|:---:|
| Branding + Animation | Email & Password + Validation | Full Name, Email, Password |
| ![](https://via.placeholder.com/200x400/20232A/FFFFFF?text=Splash+Screen) | ![](https://via.placeholder.com/200x400/61DAFB/000000?text=Login+Screen) | ![](https://via.placeholder.com/200x400/6B52AE/FFFFFF?text=Signup+Screen) |

| 🔒 Forgot Password | 🔢 OTP Verification |
|:---:|:---:|
| Email recovery flow | 6-digit OTP input |
| ![](https://via.placeholder.com/200x400/F7DF1E/000000?text=Forgot+Password) | ![](https://via.placeholder.com/200x400/3DDC84/000000?text=OTP+Screen) |

</div>

> 📝 **Note:** Replace the placeholder images above with actual screenshots from your app (e.g., `assets/screenshots/login.png`).

---

## 🛠 Tech Stack

<div align="center">

| Category | Technology |
|:---:|:---:|
| ⚛️ Framework | **React Native CLI** |
| 🧭 Navigation | **React Navigation** |
| 🎣 State Management | **React Hooks / Context API** |
| ✅ Validation | **Custom Validators / Formik** |
| 🎨 Styling | **StyleSheet / Styled Components** |
| 🧪 Testing | **Manual + Jest** |
| 📦 Build | **Gradle (Android APK)** |

</div>

---

## ⚙️ Installation & Setup

### 📋 Prerequisites

- Node.js `>= 18`
- npm or yarn
- React Native CLI
- Android Studio (for Android)
- Xcode (for iOS — macOS only)

### 🚀 Steps

```bash
# 1️⃣ Clone the repository
git clone https://github.com/mahnoor-yasir/User-Authentication-App-UI.git

# 2️⃣ Navigate into the project
cd User-Authentication-App-UI

# 3️⃣ Install dependencies
npm install

# 4️⃣ Install iOS pods (macOS only)
cd ios && pod install && cd ..

# 5️⃣ Run on Android
npx react-native run-android

# 6️⃣ Run on iOS
npx react-native run-ios
```

---

## 🧩 Reusable Components

| Component | 📝 Description |
|:---|:---|
| `CustomInput` | Reusable text input with label, icon & validation error |
| `PasswordInput` | Input with 👁️ show/hide password toggle |
| `CustomButton` | Gradient/primary button with loading state |
| `MessageBanner` | ✅ Success / ❌ Error inline feedback |
| `OtpInput` | 6-digit OTP boxes with auto-focus |

> 💡 All components accept props like `variant`, `size`, `disabled`, `error` for maximum flexibility.

---

## 🧪 Testing & Validation

- ✅ **Form Validation** — Empty fields, invalid email, weak password, mismatch confirm password
- ✅ **OTP Validation** — 6-digit numeric check, expiry timer, resend option
- ✅ **Error Handling** — Clear error messages, no crashes on invalid input
- ✅ **Responsive Testing** — Tested on multiple screen sizes (small / medium / large)
- ✅ **Navigation Testing** — All routes verified

```bash
# Run tests
npm test
```

---

## 📦 Build APK

```bash
cd android
./gradlew assembleRelease
```

📁 APK output:
```
android/app/build/outputs/apk/release/app-release.apk
```

---


## 📋 Requirements Coverage

| Requirement | Status |
|:---|:---:|
| 🚀 Splash screen with branding & animation | ✅ |
| 🔑 Login screen | ✅ |
| 📝 Signup screen | ✅ |
| 🔒 Forgot Password screen | ✅ |
| 🔢 OTP screen | ✅ |
| ♻️ Reusable input field component | ✅ |
| 🟦 Reusable button component | ✅ |
| 👁️ Password visibility toggle | ✅ |
| ✅ Validation UI | ✅ |
| 💬 Error & success message design | ✅ |
| 📱 Responsive layout | ✅ |

---

## 🚀 Future Improvements

- 🔥 Firebase Authentication integration
- 🔐 Biometric login (Face ID / Fingerprint)
- 🌙 Dark mode support
- 🌍 Multi-language support (i18n)
- 📊 Analytics & crash reporting
- 🧪 Automated unit & UI tests (Jest + RNTL)
- ⚡ Performance optimization & code splitting

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

<div align="center">

### ⭐ If you found this project helpful, please give it a star! ⭐


</div>




Agar aap chahein to main aap ke liye **`LICENSE` file**, **`.gitignore`** (React Native ke liye), ya **`package.json` ka sample** bhi bana sakta hoon. Bataiye! 🚀
