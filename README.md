# PrimeTrade

PrimeTrade is a full-stack notes workspace for traders. It includes JWT auth, a rich-text note editor, search, and a clean dashboard experience.

**Features**
- Register/login with JWT auth.
- Add, edit, delete notes.
- Rich text editor with formatting tools.
- Search notes by title or content.
- Responsive UI with a modern layout.

**Tech Stack**
- Frontend: React, Vite, Tailwind CSS, Axios, React Router.
- Backend: Node.js, Express, MongoDB (Mongoose), JWT.

**Project Structure**
- `frontend/` React + Vite app.
- `backend/` Express API server.

**Environment**
Backend `.env` variables:
`PORT` (default `5000`)
`MONGO_URI` (MongoDB connection string)
`JWT_SECRET` (JWT signing secret)

Frontend `.env` variables:
`VITE_API_BASE` (API base URL, example `http://localhost:5000`)

**Run Backend**
1. From `backend`, create `.env` from `.env.example` and set `MONGO_URI` and `JWT_SECRET`.
2. Install and run the server.

```bash
cd backend
npm install
npm run dev
```

**Run Frontend**
1. From `frontend`, create `.env` with `VITE_API_BASE=http://localhost:5000`.
2. Install and run the client.

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local URL in the terminal (commonly `http://localhost:5173`).

**API Endpoints**
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/notes`
- `POST /api/notes`
- `PUT /api/notes/:id`
- `DELETE /api/notes/:id`

**Notes**
- The frontend defaults to `VITE_API_BASE` and will fall back to `http://localhost:5001` if it is not set. Set `VITE_API_BASE` to match your backend port (default `5000`).
- Auth tokens are stored in `localStorage` under `pt_token` and `pt_user`.
