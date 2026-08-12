# 📱 Akoma Health - Mobile Production & Release Guide (Android & iOS)

This comprehensive guide explains how to convert, compile, and release **Akoma Health** as a native mobile application on the **Google Play Store (Android)** and **Apple App Store (iOS)**.

---

## 1. Selected Mobile Strategy & Framework Choice

### Selected Approach: **Capacitor (Vite + React + TypeScript + Firebase)**

#### Why Capacitor Was Chosen:
1. **100% Business Logic & UI Code Reuse**: The existing React components, Tailwind CSS styling, TypeScript cycle prediction calculations (`cycleCalculations.ts`), Firebase Auth, and Firestore persistence architecture are preserved without throwing away a single screen or algorithm.
2. **Native iOS & Android Outputs**: Capacitor compiles directly into standard native Android Studio (`android/`) and iOS Xcode (`ios/`) projects.
3. **Native Bridge Integration**: Provides lightweight native wrappers for 4-digit PIN / Biometric lock, Local Notifications, Device Calendar (.ics), Safe Area Insets, and Offline Firestore Storage.
4. **No Unnecessary Rewrites**: Avoids months of rewriting in Flutter or React Native while producing indistinguishable native app performance and touch interactions.

---

## 2. Software Requirements on Your Computer

To build and run Akoma Health locally on mobile devices, install the following tools:

### For Both Platforms:
* **Node.js**: v18.0 or v20.0+ ([nodejs.org](https://nodejs.org))
* **Git**: ([git-scm.com](https://git-scm.com))

### For Android Development:
* **Android Studio**: Jellyfish or higher ([developer.android.com/studio](https://developer.android.com/studio))
* **Android SDK**: API Level 34 (Android 14) or higher
* **Java Development Kit (JDK)**: JDK 17 (bundled with Android Studio)

### For iOS Development (Requires macOS):
* **macOS**: Sonoma 14.0 or higher
* **Xcode**: Xcode 15.0 or higher ([Mac App Store](https://apps.apple.com/app/xcode/id497799835))
* **CocoaPods**: Install via terminal: `sudo gem install cocoapods`

---

## 3. Step-by-Step Instructions: Building & Running Locally

### Step 1: Clone Project & Install Dependencies
```bash
git clone <your-repository-url>
cd akoma-health
npm install
```

### Step 2: Build Web Production Bundle
```bash
npm run build
```
*This outputs the optimized production build into the `/dist` directory.*

### Step 3: Add Native Android & iOS Platforms
```bash
# Add Android native project
npx cap add android

# Add iOS native project (macOS only)
npx cap add ios
```

### Step 4: Sync Web Assets to Native Containers
Whenever you modify UI or business logic, run:
```bash
npm run build
npx cap sync
```

---

## 4. Running on Physical Phones & Simulators

### A. Running on Android Phone:
1. Enable **Developer Options** and **USB Debugging** on your Android device (*Settings > About Phone > Tap 'Build Number' 7 times*).
2. Connect phone via USB cable.
3. Run command:
   ```bash
   npx cap run android
   ```
   *Alternatively, open Android Studio:*
   ```bash
   npx cap open android
   ```
   *Select your connected phone from the device dropdown and click the green **Play (Run)** button.*

### B. Running on iPhone:
1. Connect iPhone to Mac via Lightning / USB-C cable.
2. Open Xcode project:
   ```bash
   npx cap open ios
   ```
3. In Xcode, select your connected iPhone or a Simulator (e.g., iPhone 15 Pro).
4. Under **Signing & Capabilities**, select your **Personal Team** or **Apple Developer Account**.
5. Click **Run (⌘R)**.

---

## 5. Generating Production Release Builds

### A. Generating Android App Bundle (`.aab`) for Google Play
1. Generate a production signing key (Keystore):
   ```bash
   keytool -genkey -v -keystore akoma-release-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias akoma-key
   ```
2. Open Android Studio: `npx cap open android`.
3. Go to **Build > Generate Signed Bundle / APK...**.
4. Select **Android App Bundle (.aab)**.
5. Provide your `akoma-release-key.jks` path and passwords.
6. Select **release** destination folder and click **Create**.

### B. Generating iOS Archive (`.ipa`) for Apple App Store
1. Open Xcode: `npx cap open ios`.
2. Ensure bundle ID is set to `com.akomahealth.app`.
3. Select **Any iOS Device (arm64)** in target dropdown.
4. Go to **Product > Archive**.
5. When build finishes, click **Distribute App > App Store Connect > Upload**.

---

## 6. Google Play Store & Apple App Store Connect Checklist

### Required Store Assets:
* **App Icon**: 512x512 PNG (32-bit with alpha)
* **Feature Graphic (Android)**: 1024x500 PNG
* **Screenshots**: At least 4 high-resolution screenshots for 6.7" iPhone and 10" Android tablets
* **Privacy Policy URL**: Link pointing to your hosted privacy notice
* **Data Safety Questionnaire**:
  * *Data Collected*: Menstrual dates, health symptoms, daily wellness logs, account email.
  * *Encryption*: All data transmitted over HTTPS/TLS and encrypted in Google Firestore.
  * *Deletion*: Full user account deletion & data erasure supported directly inside app Settings.

---

## 7. Required Credentials & Developer Accounts (Missing Requirements)

To publish live on app stores, you must obtain:

1. **Google Play Developer Account**:
   * One-time fee: **$25 USD**
   * Register at: [play.google.com/console](https://play.google.com/console)
2. **Apple Developer Program Membership**:
   * Annual fee: **$99 USD/year**
   * Register at: [developer.apple.com/programs](https://developer.apple.com/programs)
3. **Android Keystore Password & Release Certificate**:
   * Created during Step 5A above. Keep safe and backed up!
4. **App Store Connect App Entry**:
   * Created in App Store Connect console under your Apple ID.

---

## 8. App Updates After First Release

For future updates to Akoma Health:
1. Update `"version"` in `package.json` (e.g., `1.0.1`) and `versionCode` in `android/app/build.gradle` (e.g., `2`).
2. Re-run `npm run build && npx cap sync`.
3. Re-build signed `.aab` for Google Play or upload new Xcode archive for iOS.
4. Users will receive automatic updates via Google Play and App Store!
