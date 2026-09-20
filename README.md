# Booker

A full-stack online bookshop: browse & search books, register/login, reset a forgotten password, save books to a wishlist, and get emailed when a wishlisted book goes on sale — plus a shopping cart with a mock checkout.

## Stack

- **Frontend**: Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS
- **Backend**: Express · TypeScript · Prisma · PostgreSQL
- **Auth**: JWT in an httpOnly cookie, bcrypt-hashed passwords
- **Email**: Nodemailer — auto-creates a free [Ethereal](https://ethereal.email) test inbox in dev, so you can see every email (password reset, sale alerts) without any real SMTP credentials

## Project layout

```
booker/
├─ frontend/   Next.js app (port 3000)
├─ backend/    Express API (port 4000)
└─ docker-compose.yml   local PostgreSQL
```

## Getting started

**Prerequisites**: Node.js 20+, Docker (for Postgres) — or point `DATABASE_URL` at any Postgres instance you already have.

```bash
# 1. Install dependencies for both apps
npm install

# 2. Start Postgres
npm run db:up

# 3. Configure env vars
cp backend/.env.example backend/.env
cp frontend/.env.local.example frontend/.env.local

# 4. Create the database schema and seed sample data
npm run db:migrate
npm run db:seed

# 5. Run both apps
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:4000/api/health

Seeded accounts (from `npm run db:seed`):

| Role  | Email              | Password    |
|-------|--------------------|-------------|
| Admin | admin@booker.dev   | Admin123!   |
| User  | demo@booker.dev    | Demo123!    |

## Trying the headline feature (sale notifications)

1. Log in as `demo@booker.dev` and add a book to your wishlist (heart icon).
2. Confirm **Notify me about wishlist sales** is on under `/account`.
3. Log in as `admin@booker.dev`, go to `/admin/books`, and mark that book "on sale".
4. Check the backend terminal — it logs an Ethereal preview URL for the sale email that was just sent. Open it to view the actual email.

The same applies to `/forgot-password` — the reset email's preview link is logged the same way.

## Scripts (root)

- `npm run dev` — run frontend + backend together
- `npm run db:up` — start the Postgres container
- `npm run db:migrate` — apply Prisma migrations
- `npm run db:seed` — seed an admin user, a demo user, and sample books

## Notes

- The cart is intentionally client-side only (persisted to `localStorage`); checkout is a mocked "place order" with no real payment. The wishlist and its sale-notification setting are the parts modeled server-side, per the project's requirements.
- In production, the frontend and backend would typically sit behind the same top-level domain (e.g. `app.example.com` / `api.example.com`) so the auth cookie's `Domain` attribute can be shared; this repo's default cookie (host-only, no `Domain` set) is set up for same-machine local development.
