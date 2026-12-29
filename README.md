# meeCrebit

**Track Every Rupee.** A 100% offline, privacy-first Android personal finance tracker built with Kotlin and Jetpack Compose. No bank logins, no cloud sync, no ads, and **zero `INTERNET` permission**.

- **Package ID:** `dev.up.meecrebit`
- **Version:** `1.0` (`versionCode = 1`)
- **Platform:** Android 7.0+ (`minSdk = 24`, `targetSdk = 36`)
- **Latest Release:** [GitHub Releases](https://github.com/Uttham68/meeCrebit/releases/latest)
- **Direct APK:** [`meeCrebit-v1.0.apk`](https://github.com/Uttham68/meeCrebit/releases/latest/download/meeCrebit-v1.0.apk)

---

## Features

- **Offline SMS & Payment Alert Parsing** — Automatically detects bank/UPI debits and credits locally via `SmsBroadcastReceiver`, `SmsInboxScanner`, `SmsInboxObserver`, and `PaymentNotificationListenerService` (with self-transfer detection).
- **On-Device ML Categorization** — Local categorization model (`LocalCategorizationModel`) with merchant rules, customizable built-in category icons, and custom categories.
- **Smart Budgets & Safe-to-Spend** — Hero overview with dynamic budget-health color indicators (green → amber → red), per-month custom category budgets, and budget planning sheets.
- **Insights, Custom Reports & Analytics** — Spending trend charts, custom filtered reports, and card/account usage breakdowns.
- **Savings Goals, Bill Reminders & Split Expenses** — Local tracking with scheduled alarms (`BillReminderReceiver` / `BillReminderScheduler`).
- **Home Screen Widgets** — Three widgets included: Budget Overview (3×2), Safe Pace (2×2), and Rich Dashboard (4×2).
- **Security & Backups** — Biometric app lock (`BiometricAuthManager`), encrypted local backups (`EncryptedBackupManager`), and hold-to-wipe data reset.
- **Landing Page** — Modern static showcase site in `landing-page/` wired to download the signed APK from GitHub Releases.

---

## Project Structure

```text
meecrebit/
├── app/                                 # Native Android app (Kotlin + Jetpack Compose)
│   ├── build.gradle.kts                 # App config, dependencies, release signing setup
│   └── src/
│       ├── main/
│       │   ├── AndroidManifest.xml      # Permissions, receivers, services, widgets, FileProvider
│       │   └── java/com/example/
│       │       ├── MainActivity.kt
│       │       ├── MeeCrebitApp.kt
│       │       ├── data/
│       │       │   ├── db/              # Room database, DAOs, type converters
│       │       │   ├── model/           # Entities, reports, category customization models
│       │       │   ├── prefs/           # AppPreferences
│       │       │   └── repository/      # FinanceRepository
│       │       ├── engine/              # SMS parser, inbox scanner/observer, analytics, self-transfer
│       │       │   └── ml/              # LocalCategorizationModel
│       │       ├── notification/        # NotificationHelper
│       │       ├── receiver/            # SMS, notification listener, bill reminder receivers
│       │       ├── security/            # BiometricAuthManager, EncryptedBackupManager
│       │       ├── ui/
│       │       │   ├── components/      # Reusable sheets, dialogs, charts, overlays, icons
│       │       │   ├── screens/         # Home, Budget, Reports, Analytics, Settings, etc.
│       │       │   └── theme/           # Material 3 colors, typography, theme
│       │       ├── viewmodel/           # FinanceViewModel
│       │       └── widget/              # 3 home screen AppWidget providers
│       ├── test/                        # JVM, Robolectric, and Roborazzi screenshot tests
│       └── androidTest/                 # Instrumented Android tests
├── gradle/                              # Gradle wrapper & version catalog (libs.versions.toml)
├── landing-page/                        # Marketing & APK download website (React + Vite)
│   ├── public/                          # Static favicon & app screenshots
│   └── src/
│       ├── components/                  # Sections, modals, navigation, footer
│       └── data/content.ts              # Centralized site copy & APK_CONFIG download URL
├── keystore.properties.example          # Template for release signing config (copy locally)
├── build.gradle.kts                     # Root Gradle plugins
├── settings.gradle.kts                  # Gradle settings (rootProject.name = "meeCrebit")
└── README.md
```

---

## Tech Stack

### Android App
- **Language:** Kotlin `2.2.10` (Java 11 target)
- **Build:** Android Gradle Plugin `9.1.1`, Gradle `9.6.0`, KSP `2.3.5`
- **UI:** Jetpack Compose (BOM `2024.09.00`), Material 3, Navigation Compose `2.8.9`
- **Persistence:** Room `2.7.0`, SharedPreferences
- **Concurrency & Security:** Kotlin Coroutines `1.10.2`, AndroidX Biometric `1.2.0-alpha05`
- **Testing:** JUnit 4, Robolectric `4.16.1`, Roborazzi `1.59.0`, Compose UI Test

### Landing Page (`landing-page/`)
- React `18.3.1`, TypeScript `5.7.2`, Vite `6.0.5`
- Tailwind CSS `4.0.0`, Framer Motion `11.15.0`, Lenis `1.1.18`, Lucide React

---

## Permissions

Declared in `app/src/main/AndroidManifest.xml` (no `INTERNET` permission):

| Permission | Purpose |
|---|---|
| `RECEIVE_SMS` / `READ_SMS` | Parse incoming & historical bank/UPI SMS alerts locally |
| `POST_NOTIFICATIONS` | Display transaction alerts and bill reminders |
| `USE_BIOMETRIC` | Optional biometric app lock |
| `BIND_NOTIFICATION_LISTENER_SERVICE` | Read payment app/bank notification alerts locally |

---

## Local Development

### Android App
**Prerequisites:** Android Studio (bundled JBR / JDK 17+) and Android SDK 36.

1. Open `D:\Projects\meecrebit` in Android Studio and wait for Gradle sync.
2. Build debug APK:
   ```powershell
   .\gradlew.bat :app:assembleDebug
   ```
3. Run unit tests:
   ```powershell
   .\gradlew.bat :app:testDebugUnitTest
   ```
4. Install & run on a connected device/emulator via Android Studio **Run**.

### Landing Page
```powershell
cd landing-page
npm install
npm run dev     # local dev server
npm run build   # production build → landing-page/dist/
```

---

## Release Signing & Publishing

1. **Generate a permanent keystore (one-time) and back it up outside this repo:**
   ```powershell
   keytool -genkeypair -v -keystore my-upload-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias upload
   ```
   > Never commit `*.jks`, `*.keystore`, `my-upload-key`, or `keystore.properties` to Git. Keep backups safe—future app updates require the exact same signing key.

2. **Create `keystore.properties`** (copied from `keystore.properties.example`) in the project root:
   ```properties
   storeFile=D:/path/to/my-upload-key.jks
   storePassword=YOUR_STORE_PASSWORD
   keyAlias=upload
   keyPassword=YOUR_KEY_PASSWORD
   ```
   *(Alternatively, set environment variables `KEYSTORE_PATH`, `STORE_PASSWORD`, `KEY_ALIAS`, and `KEY_PASSWORD`.)*

3. **Build the signed release APK:**
   ```powershell
   .\gradlew.bat :app:assembleRelease
   ```
   Bump `versionCode` and `versionName` in `app/build.gradle.kts` before every release.

4. **Verify signature & get SHA-256 fingerprint** (using Android Studio's bundled JBR if `JAVA_HOME` isn't set):
   ```powershell
   $env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"
   $bt = Get-ChildItem "$env:LOCALAPPDATA\Android\Sdk\build-tools" | Sort-Object Name -Descending | Select-Object -First 1
   & "$($bt.FullName)\apksigner.bat" verify --print-certs "app\build\outputs\apk\release\app-release.apk"
   ```

5. **Publish on GitHub Releases:**
   - Rename the signed APK to `meeCrebit-v1.0.apk`.
   - Create a release on [Uttham68/meeCrebit](https://github.com/Uttham68/meeCrebit/releases) tagged `v1.0` and attach `meeCrebit-v1.0.apk`.
   - The landing page download link in `landing-page/src/data/content.ts` (`APK_CONFIG.downloadUrl`) points directly to `releases/latest/download/meeCrebit-v1.0.apk`.

---

## Sideloading Notes for Users

- **Play Protect warning:** Sideloaded apps that request `READ_SMS`, `RECEIVE_SMS`, and Notification Listener access may trigger Google Play Protect warnings or blocks until installed via an approved store or reviewed. Users can follow the modal instructions on the landing page to install safely.
- **Android 13+ Restricted Settings:** If SMS or notification access toggles appear greyed out after sideloading, open **App info → ⋮ → Allow restricted settings**.
- **Upgrades:** Users switching from a debug build to the release-signed APK must uninstall the debug build once before installing the release build (different signing keys).
