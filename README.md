# TechCompare

Monorepo project with Next.js frontend and Express backend.

## Structure

```
techcompare/
├── frontend/         # Next.js (React)
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── package.json
│
├── backend/          # Express (Node.js)
│   ├── src/
│   ├── prisma/
│   └── package.json
│
└── README.md
```

## Getting Started

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on http://localhost:3000

### Backend

```bash
cd backend
npm install
cp .env.example .env  # Edit with your database credentials
npx prisma generate
npm run dev
```

Backend runs on http://localhost:4000

## Tech Stack

**Frontend:**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui

**Backend:**
- Express
- TypeScript
- Prisma (PostgreSQL)
- JWT Authentication
