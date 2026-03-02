# Vlore Explorer — How to Run Your Website

This is a simple step-by-step guide written for non-technical users.

---

## Before you start — one-time setup

### Step 1 — Install Node.js
1. Go to https://nodejs.org
2. Download the "LTS" version (the green button)
3. Run the installer, click Next → Next → Install
4. Restart your computer

### Step 2 — Set up your email (so contact forms reach you)
1. In the project folder, find the file called `.env.local.example`
2. Make a COPY of it and rename the copy to `.env.local`
3. Open `.env.local` with Notepad and fill in:
   - `EMAIL_FROM` = your Gmail address
   - `EMAIL_APP_PASSWORD` = your Gmail App Password (see instructions inside the file)
   - `EMAIL_TO` = where you want to receive enquiries

---

## Updating your info

All your personalisation is in one file: `src/lib/constants.ts`

Open it with Notepad or any text editor and change:
- Your phone number
- Your email
- Your WhatsApp number
- Your Instagram URL
- Tour prices, descriptions, and more

---

## Running the website locally (to preview it on your computer)

1. Open the project folder: `C:\Users\Fabio\Desktop\vlore-explorer`
2. Hold `Shift` and right-click inside the folder → "Open PowerShell window here"
   (or open Command Prompt and navigate to the folder)
3. Type this command and press Enter:
   ```
   npm run dev
   ```
4. Open your browser and go to: **http://localhost:3000**
5. Your website is running! Press `Ctrl + C` in the terminal to stop it.

---

## Making your website live on the internet (free hosting)

The easiest and free way is **Vercel** (made by the same people who made Next.js):

1. Go to https://vercel.com and create a free account
2. Click "Add New Project"
3. Upload your project folder OR connect your GitHub account
4. Vercel will automatically build and deploy your site
5. You'll get a free URL like `vlore-explorer.vercel.app`
6. Later, you can connect your own domain (e.g. `vlore-explorer.com`)

**Important:** On Vercel, add your environment variables:
- Go to your project → Settings → Environment Variables
- Add `EMAIL_FROM`, `EMAIL_APP_PASSWORD`, and `EMAIL_TO` with the same values

---

## Replacing the photos

The site currently uses photos from Unsplash (a free photo website).
To use your OWN photos:

1. Add your photos to the `public/images/` folder
2. Open `src/lib/constants.ts`
3. Replace the Unsplash URLs with `/images/your-photo.jpg`

---

## Need help?

If you need any changes or run into problems, just ask!
