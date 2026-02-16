# PrimeTrade Backend

Quick Express backend with JWT auth and notes CRUD.

Run:

```
cp .env.example .env
// edit .env to set MONGO_URI and JWT_SECRET
npm install
npm run dev
```

APIs:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- CRUD /api/notes
