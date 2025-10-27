# IA03 - User Registration Backend (Express)

This is a minimal Express + Mongoose backend implementing a POST /user/register endpoint for the IA03 assignment.

Features
- POST /user/register: validates input, checks duplicate email, hashes password with bcrypt, saves user to MongoDB.
- Uses environment variable `MONGO_URI` when provided.
- If no `MONGO_URI` is configured, the server starts an in-memory MongoDB automatically (so you can run without installing MongoDB).

Quick start (PowerShell):

```powershell
cd d:\CODE\AdvWeb\registration\backend
npm install
npm start
```

The server runs on `http://localhost:3000` by default. To change the port, set `PORT` in `.env`.
