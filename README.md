# AKLATAN — Full-Stack Library Management System

A Node.js + Express + MongoDB application with a responsive HTML/CSS/JavaScript frontend.

## Requirements
- Node.js 18 or newer
- MongoDB Atlas database (or a local MongoDB server)
- Termux and Acode can be used on Android

## 1. Configure MongoDB
1. Create a MongoDB Atlas cluster and database.
2. Create a database user and allow your development IP in Network Access.
3. Copy the MongoDB connection string.
4. In `backend/`, copy `.env.example` to `.env`.
5. Put your connection string in `MONGO_URI`.
6. Set `JWT_SECRET` to a long, random secret. Never share or commit `.env`.

Example:
```
PORT=3000
MONGO_URI=mongodb+srv://.../aklatan
JWT_SECRET=use-a-long-random-secret-here
CLIENT_ORIGIN=http://localhost:3000
```

## 2. Install and run
Open a terminal in `AKLATAN/backend`:

```
npm install
npm start
```

Then open `http://localhost:3000` in your browser.

## 3. Create accounts
Use **Create account** on the sign-in page. Public registration creates librarian accounts. Do not expose admin creation publicly. For a real deployment, add an administrator-controlled invitation process and role management.

## Features
- Shared member registry and check-digit verification
- Shared book catalog and copy availability
- Borrow and return transactions
- Librarian account sign-up and sign-in
- JWT-protected API routes
- Dark and light themes
- Affine cipher demonstration in the frontend

## API routes
All routes except `/api/health` and authentication sign-up/sign-in require `Authorization: Bearer <token>`.

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | API health |
| POST | `/api/auth/register` | Create librarian account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/auth/me` | Current account |
| GET | `/api/members` | List members |
| POST | `/api/members` | Register member |
| GET | `/api/members/verify/:id` | Verify library ID |
| GET | `/api/books` | List books |
| POST | `/api/books` | Add book |
| DELETE | `/api/books/:id` | Delete book without active loans |
| GET | `/api/transactions` | List transactions |
| POST | `/api/transactions/borrow` | Borrow a book |
| PATCH | `/api/transactions/:id/return` | Return a book |

## Notes
- Data is shared because all clients connect to the same running API and MongoDB database.
- For access from multiple devices, deploy the backend to a server with HTTPS and configure `CLIENT_ORIGIN` for your frontend domain. Do not use `localhost` from another device to reach your computer.
- This is a learning prototype, not a production-ready library system. Add backups, audit logging, account approval, stronger authorization, and deployment security before real institutional use.
- The affine cipher is only for the modular arithmetic assignment. It must not be used to protect passwords or sensitive records.
- Existing browser `localStorage` prototype data is not automatically migrated. Import it only after reviewing and validating the records.
