# LeetCode Tracker (MERN)

A full-featured MERN application to store and track solved coding problems with a beautiful, responsive UI, per-user authentication, charts, rich notes, and PDF exports.

## ✨ Features
- Per-user auth (JWT) and authorization; each user sees only their own problems
- CRUD for problems: number, title, difficulty, solved, needs review, date solved, rich notes, multi-language solutions
- Rich-text notes editor (bold, italic, underline, headers, lists, align, code, links, colors)
- Dashboard with filters, search, pagination
- Live pie charts: Solved/Unsolved, Needs Review/Not, Language distribution
- PDF exports
  - Full progress report (dashboard)
  - Single problem export (from View page)
- Dark/light theme, smooth transitions, mobile-first responsive design

## 🧱 Tech Stack
- Backend: Node.js, Express, Mongoose, MongoDB
- Frontend: React (Vite), Tailwind CSS, Framer Motion, Recharts, React Hot Toast, React Router, React Syntax Highlighter, React Quill

## 📁 Folder Structure
```
backend/
  src/
    controllers/
    middleware/
    models/
    routes/
  server.js
frontend/
  src/
    components/
    context/
    pages/
    services/
  index.html
```

## 🚀 Quick Start
Requirements: Node 18+, npm, and MongoDB (Atlas or local)

1) Backend
- Create `backend/.env`:
```
PORT=5000
MONGODB_URI=<your_mongodb_uri>
JWT_SECRET=<your_strong_secret>
NODE_ENV=development
```
- Install and run:
```
cd backend
npm install
npm run dev
```
- Health check: `http://localhost:5000/api/health`

2) Frontend
- Create `frontend/.env`:
```
VITE_API_BASE_URL=http://localhost:5000/api
```
- Install and run:
```
cd frontend
npm install
npm run dev
```
- App: `http://localhost:5173`

## 🔐 Authentication API
- Register: `POST /api/auth/register` → { user, token }
- Login: `POST /api/auth/login` → { user, token }
- Current user: `GET /api/auth/me` (Bearer token)

## 🧮 Problems API
- Create: `POST /api/problems`
- List (with filters): `GET /api/problems?q&difficulty&solved&needsReview&page&limit`
- Get by id: `GET /api/problems/:id`
- Update: `PUT /api/problems/:id`
- Delete: `DELETE /api/problems/:id`
- Stats: `GET /api/problems/me/stats/summary` → solved/unsolved, review, language counts

Model (simplified):
```
Problem {
  owner: ObjectId(User),
  problemNumber: Number,
  title: String,
  solutions: [{ language: String, code: String }],
  notes: String, // rich-text HTML
  difficulty: 'easy'|'medium'|'hard',
  dateSolved: Date,
  solved: Boolean,
  needsReview: Boolean,
}
```

## 📊 Dashboard
- Filters: search, difficulty, solved, needs review
- Charts auto-refresh after toggles/deletes
- Progress PDF button downloads a full report

## 🧾 PDF Exports
- Progress (dashboard): overall stats, languages, problems table
- Single problem (View page): metadata, notes (plain text fallback), solutions

## 🌗 Theming & UX
- Dark/light toggle persisted to localStorage
- Smooth transitions and mobile-friendly layout

## 🛠 Scripts
Backend:
```
cd backend
npm run dev     # nodemon
npm start       # production
```
Frontend:
```
cd frontend
npm run dev     # vite dev
npm run build   # production build
npm run preview # preview build
```

## ☁️ Deploy
- Backend (Render): Build `npm install`, Start `npm start`, Env: `MONGODB_URI`, `PORT=5000`, `JWT_SECRET`
- Frontend (Vercel): Build `npm run build`, Output `dist`, Env: `VITE_API_BASE_URL=https://<your-backend>/api`

## 🧹 Git & Environment
- `.gitignore` excludes `node_modules`, build outputs, and any `.env` files (keep `.env.example` if you add one)

## 📜 License
MIT
