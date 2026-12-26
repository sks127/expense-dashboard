# Expense Management Dashboard

Full-stack app to add, view, edit, delete, search, filter and chart expenses.

## Tech stack

React (Vite), Node.js, Express, MySQL, Recharts, REST APIs

## Features

- Expense form with validation and success/error messages
- Dashboard: total, transaction count, highest expense, recent transactions, category summary
- Table with edit and delete
- Search, category filter and date-range filter
- Pie chart calculated from database records

## Setup

1. Run `backend/schema.sql` in MySQL.
2. Create `backend/.env`:

       DB_HOST=localhost
       DB_USER=root
       DB_PASSWORD=your_password
       DB_NAME=expense_db
       PORT=5000

3. Start the backend:

       cd backend
       npm install
       node server.js

4. Start the frontend in another terminal:

       cd frontend
       npm install
       npm run dev

5. Open http://localhost:5173

## API

| Method | Path | Action |
| --- | --- | --- |
| GET | /api/expenses | List expenses |
| POST | /api/expenses | Add expense |
| PUT | /api/expenses/:id | Update expense |
| DELETE | /api/expenses/:id | Delete expense |
