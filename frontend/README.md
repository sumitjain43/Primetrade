# PrimeTrade Frontend

Run locally:

```
cd frontend
npm install
npm run dev
```

Set `VITE_API_BASE` in a `.env` file if your backend is not on the default.
Example:

```
VITE_API_BASE=http://localhost:5000
```

If `VITE_API_BASE` is not set, the frontend falls back to `http://localhost:5001`.
