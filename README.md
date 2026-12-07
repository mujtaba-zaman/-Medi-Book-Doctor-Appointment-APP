# MediBook — Doctor Appointment App

MediBook is an educational Android/mobile app prototype built as a Mobile Application Development course project. It demonstrates separate patient, doctor, and administrator experiences, email/password sign-in, doctor discovery, appointment requests, and appointment status management. The app connects directly to Firebase; it does not include a separate application server.

> **Project status:** Course prototype. The screens and basic Firebase flows are implemented, but this repository is not a production healthcare system. Do not use it to store real patient or medical data without a security, privacy, and clinical review.

## CV summary

Built MediBook, an Expo/React Native appointment-booking app prototype with patient, doctor, and admin flows, Firebase email/password authentication, and real-time Firestore profiles and appointment records. Implemented doctor browsing, appointment requests and status updates, with separate role-based screens.

## Features implemented

### Patient
- Sign up and sign in with email and password.
- Browse the doctor records in Firestore.
- Request an appointment by selecting a doctor, date, time, consultation type, and reason.
- View appointment history and appointment details/status.
- View and edit a patient profile.

### Doctor
- View appointment requests assigned to the signed-in doctor.
- Review appointment details and change a pending request's status (for example, approve or reject).
- View and edit a doctor profile.

### Administrator
- View dashboard summaries, patient/doctor lists, and appointments.
- Remove a user's Firestore profile record (this does not delete that user's Firebase Authentication account).
- View/edit the admin profile and open security/notification preference screens.
- Check whether the optional Supabase configuration responds. Supabase is **not** used for the app's authentication or appointment database in this codebase.

### Shared app behavior
- Role-dependent navigation for `patient`, `doctor`, and `admin` profiles.
- Firestore `onSnapshot` listeners keep doctor and appointment lists current while the app is open.
- Patient, doctor, and admin interfaces use bottom-tab navigation, with stack screens for booking, profile editing, and appointment details.

## Technology stack

- **JavaScript**, **React 19**, **React Native 0.81**
- **Expo SDK 54**, Expo CLI, Expo Status Bar, Expo vector icons
- **React Navigation 6**: native stack and bottom tabs
- **Firebase JS SDK 12**: Firebase Authentication and Cloud Firestore
- **AsyncStorage**: persistent React Native Firebase Auth session and optional Supabase session storage
- **Supabase JS 2**: optional connectivity probe only; no Supabase table queries or app data flow were found
- **EAS configuration** (`eas.json` and Expo project ID) for Expo Application Services builds
- Android package identifier: `com.mujtaba0323.medibook`

## Repository layout

```text
Doctor Appointment App/
├── New Project/             Expo application source
│   ├── App.js                Role-aware navigation and app entry
│   ├── app.json              Expo metadata (credentials removed from tracked file)
│   ├── app.config.js         Loads local EXPO_PUBLIC_* configuration
│   ├── contexts/AuthContext.js
│   ├── lib/                  Firebase and optional Supabase clients
│   ├── screens/              auth, patient, doctor, admin, splash screens
│   ├── components/           Shared cards and UI components
│   ├── assets/               App logo
│   ├── firestore.rules       Firestore access rules supplied with the project
│   └── firebase.json         Firebase CLI configuration
├── Project design/           Screen mockups and their HTML source files
├── Apk/                      Previously exported Android APK
└── Logo MAD Project.png      Course project logo
```

## Run locally

1. Install Node.js LTS and Android Studio (or use the Expo Go app where compatible).
2. Open a terminal in `Doctor Appointment App/New Project` and install dependencies:

   ```bash
   npm install
   ```

3. Create a Firebase project, enable **Email/Password** in Authentication, and create a Cloud Firestore database.
4. Copy `.env.example` to `.env` in `New Project/` and fill in the Firebase client configuration. The optional Supabase values can be left blank.
5. In the Firebase console, review and deploy the included Firestore rules, then start Expo:

   ```bash
   npx expo start
   ```

   Press `a` to launch an Android emulator, or scan the QR code with a compatible Expo Go client. For a device build, configure EAS and use `eas build --platform android`.

The APK in `Apk/` is an existing build supplied with the copied project; it may not match every source change in this repository.

## Environment configuration

The app reads Firebase and optional Supabase values from Expo's `EXPO_PUBLIC_*` environment variables. Expo client-side variables are bundled into the app, so they are **not secrets**. Never put a Firebase Admin SDK credential or Supabase `service_role` key in this app or in a public repository. Restrict Firebase API keys where appropriate and rely on correctly configured database rules for authorization.

Example variable names are in `Doctor Appointment App/New Project/.env.example`. The real `.env` file is ignored by Git.

## Firestore data model used by the app

### `users/{firebaseUid}`

The app creates/reads profile fields including `email`, `name`, `role`, `phone`, `age`, `address`, `bloodType`, `emergencyContact`, doctor fields such as `specialization`, `experience`, `workType`, `rating`, `reviews`, and `createdAt`. The exact fields vary by role and screen.

Roles currently used by app navigation: `patient`, `doctor`, and `admin`.

### `appointments/{appointmentId}`

Appointment records include `patientId`, `patientName`, `doctorId`, `doctorName`, `date`, `time`, `status`, `consultationType`, `reason`, `specialty`, `createdAt`, and `createdAtMs`. New requests are created with `Pending` status.

## Important security and functionality notes

- The included Firestore rules allow a signed-in user to create their own profile with either `patient` **or** `doctor` role. That is suitable only for a demo; a real service should verify doctor credentials and assign doctor/admin roles through a trusted server or controlled admin process.
- The rules permit a patient to update their own appointment document. A production ruleset should restrict which fields and status transitions a patient may change.
- Admin status is represented by the Firestore profile role. Do not grant this role to users from an untrusted client.
- The UI has security and notification screens, but no backend notification delivery service was found. The doctor “add” guidance requires creating the Firebase Authentication account in the Firebase console and then creating its Firestore profile.
- The booking form has an “Upload Medical Report” consultation-type choice, but no medical-file upload/storage flow was found in the source.
- No payment processing, video consultation, SMS/email notification integration, or dedicated backend API was found.
- Supabase connectivity is checked from an admin screen; the actual login, profiles, and appointments use Firebase.
- Review Firebase rules before using real user data. The included rules are documented as project-supplied prototype rules, not a security audit.

## Included design and build files

`Project design/` contains screen mockups and HTML design exports. `Apk/Doctor-Appointment.apk` is the Android package that came with the copied project. The repository excludes `node_modules`, Expo's local `.expo` state, and local environment files.

## License

No license was supplied with the project. All rights remain with their respective owner(s) unless a license is added.
