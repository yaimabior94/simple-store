# Simple Store - Full Version (SQLite + Auth + Admin)

## Overview
This project includes:
- Public store (EJS) with product pages and order form
- REST API under `/api`
- Authentication (register/login) using SQLite and bcrypt
- Admin area (`/admin`) for basic product management (requires admin user)
- SQLite for data storage (file: data/store.sqlite)
- Session store in SQLite (data/sessions.sqlite)

## Quick setup (VS Code)
1. Extract the ZIP and open the folder in VS Code: `File -> Open Folder...` and choose the project folder.
2. Open a new terminal in VS Code (Terminal -> New Terminal).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Initialize the database and seed data (this creates `data/store.sqlite` and seeds an admin user):
   ```bash
   npm run init-db
   ```
   Seeded admin credentials: **admin@example.com / admin123**
5. Start the app:
   ```bash
   npm start
   ```
6. Visit http://localhost:3000

## VS Code tips (illustrative screenshots)
- Open the folder in VS Code -> look at Explorer (left panel).
- Use the integrated terminal to run `npm install`, `npm run init-db`, and `npm start`.
- You can open `init_db.js` to view DB seed logic, or `db.js` for the DB connection.

(Note: This README contains placeholder images for screenshots. Replace with your own screenshots if needed.)
