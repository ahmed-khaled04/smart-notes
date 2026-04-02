# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

SmartNotes is a full-stack note-taking app with user authentication. Users can create, edit, delete, and pin notes.

- **Frontend**: React 19 + Vite (port 5173)
- **Backend**: Node.js + Express 5 (port 3000)
- **Database**: MongoDB via Mongoose

## Commands

### Frontend (`/frontend`)
```bash
npm run dev      # Start Vite dev server
npm run build    # Production build
npm run lint     # ESLint
npm run preview  # Preview production build
```

### Backend (`/backend`)
```bash
npm run dev      # Start with nodemon (auto-reload)
```

## Architecture

### Request Flow
Frontend (`src/services/noteServices.js`) → Express API → MongoDB

The frontend reads `VITE_API_URL` from `.env` (defaults to `http://localhost:3000/api`). All requests use `credentials: 'include'` to send the auth cookie.

### Authentication
JWT token is stored in an httpOnly cookie (24h expiry). `backend/middleware/authMiddleware.js` validates the token on every protected route by reading `req.cookies.token`. All `/api/notes` routes require authentication.

### Backend Structure
- `server.js` — Express app, CORS (allowing `localhost:5173`), cookie-parser, route mounting
- `config/db.js` — Mongoose connection
- `models/` — `User` (bcrypt password hashing pre-save hook), `Note` (has `pinned` bool and `user` ObjectId ref)
- `controllers/` — `authController` (signup/signin/signout), `noteController` (CRUD scoped to `req.user._id`)
- `routes/` — `authRoutes` (`/api/auth`), `noteRoutes` (`/api/notes`)

### Frontend Structure
- `src/App.jsx` — top-level state, routing between auth and notes view
- `src/services/noteServices.js` — all API calls (fetch wrappers)
- `src/components/` — `NoteForm`, `NoteList`, `NoteItem`, `EditNoteForm`

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/signup` | No | Register (name, email, password) |
| POST | `/api/auth/signin` | No | Login |
| POST | `/api/auth/signout` | No | Logout (clears cookie) |
| GET | `/api/notes` | Yes | Get current user's notes |
| POST | `/api/notes` | Yes | Create note |
| PUT | `/api/notes/:id` | Yes | Update note |
| DELETE | `/api/notes/:id` | Yes | Delete note |
