# Golden Dunes Travel

Professional travel agency website: customers explore destinations and packages, register,
and book one or multiple destinations/packages. The admin manages all content, bookings,
inquiries and settings from a secure panel. Every new booking sends an email alert with a
Google Gemini AI summary (email is still sent if Gemini is unavailable).

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Prisma 6 · MySQL
**Requires:** Node.js 24.x (developed on v24.19.0) · MySQL 8 (or MariaDB)

## Setup on Windows (PowerShell)

```powershell
# 1. Clone and enter the project
git clone https://github.com/AreebaGhaffar/golden-dunes-travel.git
cd golden-dunes-travel

# 2. Create the MySQL database (in MySQL Workbench or mysql CLI)
#    CREATE DATABASE golden_dunes;
#    CREATE USER 'golden'@'localhost' IDENTIFIED BY 'golden_local_pw';
#    GRANT ALL PRIVILEGES ON golden_dunes.* TO 'golden'@'localhost';

# 3. Create your .env from the example, then edit it with your own values
Copy-Item .env.example .env
notepad .env

# 4. Install dependencies
npm install

# 5. Create the database tables
npx prisma db push
#    (or, for migration history: npx prisma migrate dev --name init)

# 6. Seed sample destinations, packages, articles, gallery, settings and the admin user
npm run db:seed

# 7. Run
npm run dev
```

Open http://localhost:3000

## Admin login

Seeded from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env`
(defaults in `.env.example`: `admin@goldendunes.travel` / `Admin@12345` — **change these**).

Admin panel: http://localhost:3000/admin

## Environment variables (.env)

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | MySQL connection string |
| `AUTH_SECRET` | Long random string for login tokens + encrypting the Gemini key |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Seeded admin account |
| `NEXT_PUBLIC_SITE_URL` | Public site URL (SEO, password-reset links) |
| `SMTP_HOST/PORT/USER/PASS/FROM` | Email sending. Leave `SMTP_HOST` blank to log emails to the console (dev) |
| `GEMINI_API_KEY` | Optional. Can also be set in Admin → Settings (stored encrypted) |
| `GEMINI_MODEL` | Default `gemini-2.5-flash` |

Never commit `.env`. It is already in `.gitignore`.

## Booking alerts + Gemini

Admin → Settings: set the **booking alert email** and paste a **Gemini API key**
(free at https://aistudio.google.com). Each new booking then emails that address with
customer name, phone, destinations, packages, date, travellers and estimated total,
plus a short Gemini-written summary. If Gemini fails or no key is set, the alert email
is still sent with the full details. If SMTP is not configured, alerts are logged to
the server console and bookings still succeed.

## Scripts

- `npm run dev` — development server
- `npm run build` / `npm start` — production build and server
- `npm run db:push` — sync schema to MySQL
- `npm run db:seed` — seed sample data + admin
- `npm run db:studio` — Prisma Studio (database GUI)

## Notes

- Uploaded images are saved to `public/uploads/` (git-ignored). Image URL fields also accept external URLs.
- Passwords are hashed with bcrypt; sessions are JWTs in httpOnly cookies; admin routes are protected by middleware and server-side checks.
- See `USER_GUIDE.md` for the client admin guide.
