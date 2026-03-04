# Deployment Guide — Zinat Janseva Pratisthan Website

This document covers every step needed to deploy or redeploy the website, from initial setup to production deployment.

---

## Table of Contents

- [Prerequisites](#prerequisites)
- [Initial Setup (First Time Only)](#initial-setup-first-time-only)
- [Standard Deployment (Subsequent Deploys)](#standard-deployment-subsequent-deploys)
- [Firebase Project Setup](#firebase-project-setup)
- [Firebase Storage CORS](#firebase-storage-cors)
- [Firestore Security Rules](#firestore-security-rules)
- [Environment Configuration](#environment-configuration)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before deploying, ensure you have:

| Requirement | Version | Check Command |
|---|---|---|
| Node.js | v18+ | `node --version` |
| npm | v9+ | `npm --version` |
| Firebase CLI | Latest | `firebase --version` |
| Git | Any | `git --version` |

### Install Firebase CLI (if not installed)

```bash
npm install -g firebase-tools
```

---

## Initial Setup (First Time Only)

### 1. Clone the Repository

```bash
git clone https://github.com/urstrrulyasad/Zinatsevapratishthan.git
cd Zinatsevapratishthan
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Login to Firebase

```bash
firebase login
```

This opens a browser window for Google account authentication. Use the account that owns the Firebase project.

### 4. Verify Firebase Project

```bash
firebase projects:list
```

Ensure `zinat-janseva` appears in the list. If you need to select the project:

```bash
firebase use zinat-janseva
```

### 5. Set Up Firebase Services

See the [Firebase Project Setup](#firebase-project-setup) section below for details on:
- Enabling Firestore
- Enabling Authentication
- Enabling Storage
- Enabling Hosting

### 6. Configure Firebase Storage CORS

```bash
gsutil cors set cors.json gs://zinat-janseva.firebasestorage.app
```

> **Note:** You need `gsutil` installed (comes with Google Cloud SDK). This only needs to be done once.

### 7. Create the First Admin User

1. Go to [Firebase Console](https://console.firebase.google.com/project/zinat-janseva/authentication/users)
2. Click **Add User**
3. Enter an email and password
4. This user can now log in at `/admin/login`

---

## Standard Deployment (Subsequent Deploys)

Every time you want to deploy changes to production, follow these steps:

### Step 1: Verify Changes Locally

```bash
# Start the dev server
npm run dev
```

Open `http://localhost:5173` and verify everything works.

### Step 2: Build for Production

```bash
npm run build
```

This creates an optimized production bundle in the `dist/` directory.

**Expected output:**
```
✓ 1815 modules transformed.
dist/index.html          1.73 kB
dist/assets/index-*.css  ~65 kB
dist/assets/index-*.js   ~770 kB
✓ built in ~5s
```

> **Warning:** If the build fails, fix any errors before proceeding.

### Step 3: Deploy to Firebase

```bash
# Deploy everything (Hosting + Firestore rules)
firebase deploy
```

Or deploy only specific services:

```bash
# Deploy only the website (hosting)
firebase deploy --only hosting

# Deploy only Firestore security rules
firebase deploy --only firestore:rules

# Deploy both
firebase deploy --only hosting,firestore:rules
```

**Expected output:**
```
✔ hosting[zinat-janseva]: release complete
✔ Deploy complete!

Hosting URL: https://zinat-janseva.web.app
```

### Step 4: Verify Live Site

Open [https://zinat-janseva.web.app](https://zinat-janseva.web.app) and verify the deployment.

---

## Firebase Project Setup

### Firebase Console Configuration

The following services must be enabled in the [Firebase Console](https://console.firebase.google.com/project/zinat-janseva):

#### 1. Firestore Database

1. Go to **Build → Firestore Database**
2. Click **Create Database**
3. Select **Start in production mode**
4. Choose the nearest region (e.g., `asia-south1` for India)
5. Security rules are deployed via `firebase deploy` from `firestore.rules`

#### 2. Authentication

1. Go to **Build → Authentication**
2. Click **Get Started**
3. Enable **Email/Password** sign-in provider
4. Add admin user(s) in the **Users** tab

#### 3. Storage

1. Go to **Build → Storage**
2. Click **Get Started**
3. Select the same region as Firestore
4. Default security rules allow authenticated uploads

#### 4. Hosting

1. Go to **Build → Hosting**
2. Click **Get Started**
3. Follow the setup wizard (project is already configured if `firebase.json` exists)

### firebase.json Configuration

```json
{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      { "source": "**", "destination": "/index.html" }
    ]
  },
  "firestore": {
    "rules": "firestore.rules"
  }
}
```

- `public: "dist"` — serves the Vite build output
- `rewrites` — all routes fall through to `index.html` for client-side routing
- `firestore.rules` — deployed alongside hosting

---

## Firebase Storage CORS

The `cors.json` file configures Cross-Origin Resource Sharing for Firebase Storage:

```json
[
  {
    "origin": ["*"],
    "method": ["GET", "HEAD", "PUT", "POST", "DELETE"],
    "maxAgeSeconds": 3600,
    "responseHeader": [
      "Content-Type",
      "Access-Control-Allow-Origin",
      "x-goog-resumable"
    ]
  }
]
```

**Apply CORS config:**

```bash
gsutil cors set cors.json gs://zinat-janseva.firebasestorage.app
```

This is required for image uploads to work from the browser.

---

## Firestore Security Rules

The security rules in `firestore.rules` provide:

- **Public read** on `pages` and `settings` collections (required for the live site)
- **Authenticated write** only (only logged-in admin users can modify data)

To update rules:

1. Edit `firestore.rules`
2. Run `firebase deploy --only firestore:rules`

---

## Environment Configuration

### Firebase Config

The Firebase configuration is in `src/firebase.js`. For a new Firebase project, update these values:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.firebasestorage.app",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

> **Security Note:** The Firebase config is public (it's in the client bundle). Security is enforced via Firestore security rules and Firebase Auth, not by hiding the config.

---

## Troubleshooting

### Build Errors

| Error | Solution |
|---|---|
| `Module not found` | Run `npm install` to install missing dependencies |
| `LANGUAGES is not defined` | Ensure `LanguageContext.jsx` imports from `translations.js` |
| `Settings is not defined` | Ensure `Settings` icon is imported from `lucide-react` in `PageEditor.jsx` |

### Deployment Errors

| Error | Solution |
|---|---|
| `Missing or insufficient permissions` | Deploy Firestore rules: `firebase deploy --only firestore:rules` |
| `firebase: command not found` | Install Firebase CLI: `npm install -g firebase-tools` |
| `Not logged in` | Run `firebase login` |
| `Project not found` | Run `firebase use zinat-janseva` |

### Runtime Errors

| Error | Solution |
|---|---|
| Theme listener error: permissions | Firestore rules must allow public read on `settings` collection |
| CORS error on image upload | Apply CORS config: `gsutil cors set cors.json gs://BUCKET` |
| Images not loading | Check Firebase Storage rules and CORS configuration |
| Nav links not scrolling | Ensure `DynamicPage.jsx` wraps blocks with section IDs |

### Useful Commands

```bash
# Check which Firebase project is active
firebase use

# View Firebase project in browser
firebase open

# Run production build locally
npm run preview

# Check Firebase hosting status
firebase hosting:channel:list

# View deployed site
firebase open hosting:site
```

---

## Quick Deployment Checklist

```
[ ] Code changes tested locally (npm run dev)
[ ] Build succeeds (npm run build)
[ ] No console errors in browser
[ ] Firebase CLI is logged in (firebase login)
[ ] Correct project selected (firebase use zinat-janseva)
[ ] Deploy runs successfully (firebase deploy)
[ ] Live site verified (https://zinat-janseva.web.app)
```

---

**For any issues, contact the development team or raise an issue on the GitHub repository.**
