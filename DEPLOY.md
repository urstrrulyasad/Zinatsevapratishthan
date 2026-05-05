# Deployment Guide — Zinat Janseva Pratisthan Website

This document covers every step needed to deploy or redeploy the website using the modern free stack: **Vercel** for Frontend Hosting and **Supabase** for Backend Storage and Database.

---

## Architecture Overview
- **Frontend Hosting:** Vercel (Free forever, Custom Domains supported)
- **Backend Services:** Supabase (Database, Auth, Storage)

---

## Initial Setup (First Time Only)

### 1. Supabase Backend Setup
You must have a Supabase project initialized and configured.
1. Create a free project at [Supabase](https://supabase.com).
2. Run the `supabase_schema.sql` script in the Supabase SQL Editor. This initializes the `pages` and `settings` tables, enables Row Level Security (RLS), and sets up the `images` public storage bucket.
3. Keep your **Project URL** and **`anon` `public` API Key** handy. You will need them for Vercel.

### 2. Connect to Vercel
1. Go to [Vercel](https://vercel.com/) and sign up with your GitHub account.
2. Click **Add New... > Project**.
3. Import the `Zinatsevapratishthan` repository from GitHub.

### 3. Configure Environment Variables
During the Vercel import process, locate the **Environment Variables** section and add the following two keys:

- `VITE_SUPABASE_URL` = `your-supabase-project-url`
- `VITE_SUPABASE_ANON_KEY` = `your-supabase-anon-key`

*(Ensure there are no trailing spaces or quotes. These variables are identical to what you put in your local `.env.local` file.)*

### 4. Deploy
Click **Deploy**. Vercel will automatically build the React/Vite application. Once finished, you will be assigned a `.vercel.app` domain. You can then add your **Custom Domain** via the Vercel dashboard Settings > Domains.

---

## Standard Deployment (Subsequent Deploys)

Because Vercel is directly connected to your GitHub repository, **deployments are completely automatic**.

### Step 1: Push Changes
```bash
git add .
git commit -m "Update layout or fix bugs"
git push origin main
```

### Step 2: Vercel Auto-Build
Vercel immediately detects the push, spins up a build environment, and updates your live site. 

*If you need to trigger a manual deploy, you can do so from the Vercel Dashboard by clicking "Redeploy" on the top right.*

---

## Creating the Admin User

Since we migrated away from Firebase Auth, you must create your Admin User in Supabase:
1. Go to the **Supabase Dashboard**.
2. Navigate to **Authentication** > **Users**.
3. Click **Add User** > **Create New User**.
4. Enter the admin email and a secure password. Make sure auto-confirm is checked.
5. The admin can now log in at `/admin/login`.

---

## Troubleshooting

### Deployment Errors
| Error | Solution |
|---|---|
| `Build command "vite build" failed` | Ensure all dependencies are in `package.json`. Make sure you didn't push `.env.local` to git. |
| The site is live but data won't save | Validate that the environment variables are correctly set in the Vercel project settings. |

### Runtime Errors
| Error | Solution |
|---|---|
| Image Upload Fails | Verify that you ran the SQL commands to create the `images` bucket and its security policies in Supabase. |
| User not authorized | Ensure your admin user was created in the Supabase Auth dashboard, not Firebase. |

---

**For any persistent issues, check the Vercel Build Logs and the Supabase API Logs.**
