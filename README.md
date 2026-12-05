# PasteShare

PasteShare is a production-oriented pastebin application for sharing text with optional time and view limits.

## Features

- Anonymous text paste creation
- Secure random share IDs
- 10-minute, 1-hour, 1-day, 7-day, and 30-day expiration
- 1, 5, 10, 25, or 50-view limits
- Unlimited views and no-expiration mode
- Atomic, concurrency-safe view counting
- Centralized validation and error handling
- Responsive Next.js interface

## Architecture

```text
Browser
  -> Next.js App Router frontend
  -> Axios REST client
  -> Express API
  -> Paste MVC service layer
  -> Prisma Client
  -> Neon PostgreSQL
```

## Project structure

```text
pastebin-app/
  frontend/
    app/
      paste/[id]/
      layout.tsx
      page.tsx
    src/
      components/
      services/
      types/
  backend/
    prisma/schema.prisma
    src/
      config/
      controllers/
      routes/
      services/
      middleware/
      validators/
      utils/
    tests/
  README.md
```

## Requirements

- Node.js 20+
- npm
- A Neon PostgreSQL database

## Setup

1. Create a Neon database.
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `DATABASE_URL` to your Neon connection string.
4. Set `FRONTEND_URL=http://localhost:3000` for local development.
5. Copy `frontend/.env.local.example` or create `frontend/.env.local` with:

```text
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Production deployment

Configure these environment variables in the hosting dashboards:

- Vercel frontend: `NEXT_PUBLIC_API_URL=https://aganithaai.onrender.com/api`
- Render backend: `FRONTEND_URL=https://frontend-mu-eight-jcexxic1vh.vercel.app`
- Render backend: set `DATABASE_URL` to the production database connection string.

The frontend and backend use these deployment URLs as defaults when the
corresponding URL variable is not set. A configured hosting-dashboard value
takes precedence. Keep local `.env` files set to localhost when running both
services locally.

## Install

```powershell
cd pastebin-app/backend
npm install
npm run db:generate
npm run db:migrate

cd ../frontend
npm install
```

## Run

Backend:

```powershell
cd pastebin-app/backend
npm run dev
```

Frontend:

```powershell
cd pastebin-app/frontend
npm run dev
```

Open `http://localhost:3000`.

## API

### Create paste

`POST /api/pastes`

```json
{
  "content": "Hello World",
  "expiresIn": 3600,
  "maxViews": 5
}
```

Returns `201` with the generated paste ID and frontend URL.

### Retrieve paste

`GET /api/pastes/:id`

Returns `200` and atomically increments the view count. Missing, expired, and view-limited pastes return `404` or `410`.

## Testing

```powershell
cd pastebin-app/backend
npm test
```

Tests use mocked Prisma operations and Supertest. Never run tests against production data.

## Production checks

```powershell
cd pastebin-app/backend
npm run db:generate
npm test

cd ../frontend
npm run lint
npm run build
```
