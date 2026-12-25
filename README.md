# Fitera Sports — Full-Stack Sportswear E-Commerce & Custom Teamwear

Production-ready Next.js (App Router, JavaScript) web application with **Tailwind CSS v4**, **Framer Motion**, **MongoDB (`mongoose`)**, **Cloudinary** image management, **JWT + bcrypt single-admin authentication**, **in-dashboard Quote Request inbox**, and direct **WhatsApp** conversion flows.

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, JavaScript — no TypeScript)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animations**: Framer Motion (`whileInView`, `layoutId`, `AnimatePresence`, parallax Hero)
- **Database**: MongoDB via **Mongoose** storing:
  - `products` (all catalog items, auto-seeded once if empty)
  - `quotes` (every Request Quote form submission with status tracking)
  - `admins` (single admin account, auto-created & bcrypt-hashed from `.env` on first login)
- **Image Hosting**: Cloudinary (`cloudinary` SDK) with automatic cleanup on product delete
- **Auth**: Single Admin login using `bcryptjs` password hash + `jose` JWT in HttpOnly, SameSite=Lax cookie
- **Icons**: Lucide React
- **Fonts**: `Barlow Condensed` (headings) & `Inter` (body) via `next/font/google`

---

## 1. Install Dependencies

```bash
npm install
```

*(Packages: `framer-motion`, `lucide-react`, `cloudinary`, `bcryptjs`, `jose`, `mongoose`.)*

---

## 2. Configure Environment Variables

Copy `.env.example` to `.env` (or `.env.local`):

```bash
cp .env.example .env
```

Just paste your **MongoDB connection string** into `MONGODB_URI`, pick your **admin login**, and add **Cloudinary** keys:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/fitera?retryWrites=true&w=majority

ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_strong_password
JWT_SECRET=a_long_random_hex_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLOUDINARY_FOLDER=fitera-products

NEXT_PUBLIC_WHATSAPP_NUMBER=923478404835
NEXT_PUBLIC_WHATSAPP_DISPLAY=+92 347 8404835
NEXT_PUBLIC_COMPANY_EMAIL=Fiterasports@gmail.com
NEXT_PUBLIC_COMPANY_NAME=Fitera Sports
```

Generate a random `JWT_SECRET` with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'));"
```

### How First-Run Auto-Seeding Works

- **Products**: First time the catalog loads with `MONGODB_URI` set, 11 sample products are automatically inserted into the `products` collection. Deleting them later will *not* re-seed them (tracked in the `settings` collection).
- **Admin Login**: First time you sign in at `/admin/login`, if the `admins` collection is empty, your single admin account is automatically created using `ADMIN_USERNAME` and a bcrypt hash of `ADMIN_PASSWORD` (or `ADMIN_PASSWORD_HASH` if provided). Subsequent logins validate strictly against MongoDB.
- **Quote Requests**: Every submission from the **Request Quote** modal is stored in MongoDB's `quotes` collection and appears instantly inside the **Quote Requests** tab at `/admin` with status controls (`New`, `Contacted`, `Quoted`, `Closed`) plus one-click WhatsApp and email reply buttons.

---

## 3. Run Locally

```bash
npm run dev
```

- Storefront: `http://localhost:3000`
- Catalog: `http://localhost:3000/products`
- Admin Login: `http://localhost:3000/admin/login`
- Admin Dashboard (Products + Quote Requests): `http://localhost:3000/admin`

---

## 4. Production Build

```bash
npm run build
npm start
```
