# PrettyLearning 🌸

A complete, full-stack website for an AI language-tutoring service: an 8-page frontend
(including a staff admin dashboard) plus a backend with real payments, a real database,
admin login, and optional email notifications.

## What's inside
```
prettylearning/
├── index.html          Home
├── tutors.html          Meet the 6 AI tutors (male, female, kid, old man, old woman, professional)
├── pricing.html         Plans, all ₹30–₹50 per session
├── booking.html         Booking form → real Razorpay checkout
├── confirmation.html    Booking / contact confirmation
├── about.html           About the site
├── contact.html         Contact form → saved on the backend
├── admin.html            Token-gated dashboard: view bookings & messages (not linked in nav)
├── style.css            Shared design system (floral/cartoon theme)
├── script.js            Shared behaviour: nav, booking + payment flow, forms
└── backend/             Express + SQLite server (see backend/README.md)
```

## Quick start — see it running end-to-end

**1. Start the backend** (full detail in `backend/README.md`):
```bash
cd backend
cp .env.example .env      # paste in Razorpay test keys + choose an ADMIN_TOKEN
npm install
npm start
```

**2. Open the frontend**: double-click `index.html`. `script.js` already points at
`http://localhost:4000`, so with the backend running:
- Booking a session opens a real Razorpay checkout (test card `4111 1111 1111 1111`,
  any future expiry/CVV, to simulate success)
- The contact form saves to a real SQLite database
- Open `admin.html` and enter your `ADMIN_TOKEN` to see every booking and message

Without the backend running, forms show a clear on-page error instead of failing silently.

## Putting the frontend on the internet

**Netlify Drop (easiest)**
1. https://app.netlify.com/drop → drag this unzipped folder onto the page
2. You get a live public URL in seconds (Netlify serves the HTML/CSS/JS; the `backend/`
   folder deploys separately, see below)

**GitHub Pages**
1. New GitHub repo → upload the frontend files (not `backend/`) to the repo root
2. Settings → Pages → source: `main` branch, root folder
3. Live at `https://<your-username>.github.io/<repo-name>/`

**Any regular web host**
1. Upload the frontend files into `public_html` via FTP/File Manager
2. Visit your domain — `index.html` loads automatically

## Putting the backend on the internet

Deploy the `backend/` folder to Render or Railway (both free tiers, zero config changes) —
full steps in `backend/README.md`, including switching Razorpay from test to live keys.
Then update one line in `script.js`:
```js
const API_BASE = 'https://your-backend-url.onrender.com';
```

## What's real vs. still worth adding

- ✅ Every nav link and button goes to a real page
- ✅ Booking creates a real Razorpay order and verifies payment server-side before confirming
- ✅ A real SQLite database stores bookings and contact messages permanently
- ✅ Admin dashboard protected by a token you choose
- ✅ Optional email notifications for new bookings/messages via any SMTP provider
- ⚠️ The admin token is one shared password — add real per-person accounts if more than a
  couple of people need access
- ⚠️ SQLite is file-based — fine up to moderate traffic; migrate to Postgres for high volume
  or if your host resets its filesystem on redeploy (noted in `backend/README.md`)
