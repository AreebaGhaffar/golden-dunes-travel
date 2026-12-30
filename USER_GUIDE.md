# Golden Dunes Travel — Admin User Guide

## Logging in
Go to `/login` and sign in with your admin email and password.
You will land on the **Admin Panel** (`/admin`). Customers who register see their own account instead.

## Dashboard
Shows counts of destinations, packages, articles, bookings, inquiries and users,
plus the latest bookings. Click any card to jump to that section.

## Destinations & Packages
- **+ Add** creates a new item. **Edit** changes it. **Delete** removes it.
- Fill in name/title, country (destinations), price and duration (packages),
  short + full description, and inclusions (one per line).
- **Image:** click **Upload** to upload a photo (max 5 MB), or paste an image URL.
  Gallery images: one URL per line.
- **Featured** highlights the item; uncheck **Active** to hide it from the website without deleting.
- The **slug** is the page URL (e.g. `/packages/dubai-desert-safari`). Leave blank to auto-generate.

## Articles & Gallery
Same pattern: add, edit, delete. Uncheck **Published/Active** to hide.
Gallery images appear on the public Gallery page.

## Bookings
Every customer booking appears here with name, email, phone (click to open WhatsApp),
destinations, packages, travel date, travellers and estimated total.
Change the status (Pending → Confirmed → Completed / Cancelled) and click **Update**.
The customer sees the new status in their account. If Gemini is connected, an AI summary is shown.

## Inquiries
Messages from the Contact page form. Reply by email or WhatsApp, then set the status
(New → Read → Replied → Closed).

## Users
All registered customers. You can promote a user to Admin, demote, or delete an account.
You cannot delete or demote yourself.

## Settings
- **Brand & Banner:** site name, tagline, logo, home banner image/heading/text.
- **Page Texts:** home intro, About page, Contact page text.
- **Contact & WhatsApp:** email, phone, WhatsApp numbers (with country code, digits only,
  e.g. `971500000000`). Clicking these numbers on the website opens WhatsApp directly.
- **Booking Alerts & Gemini AI:**
  - *Booking alert email:* the address that receives an email for every new booking.
  - *Gemini API key:* paste your key (free from aistudio.google.com) to get an AI-written
    summary inside each alert email. The key is stored encrypted and never displayed.
    Leave blank to keep the current key; tick "Remove" to delete it.
    Booking emails are sent even without a Gemini key.

Click **Save All Settings** after editing. Changes appear on the website immediately.

## Good to know
- Booking is a *request* — no online payment. Confirm availability and final price with the customer.
- Change the default admin password after first login by updating `ADMIN_PASSWORD` and re-running the seed,
  or ask your developer.
