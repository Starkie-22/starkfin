# StarkFin — Finance Dashboard

A clean, interactive finance dashboard built with **React + JavaScript + Vite**.

## Features
- **Dashboard Overview** — KPI cards (Balance, Income, Expenses, Savings Rate), balance trend area chart, spending breakdown donut chart, recent transactions
- **Transactions Page** — Full table with search, filter by type/category/month, sort by date/amount, add/edit/delete (Admin only)
- **Insights Page** — Monthly income vs expense bar chart, net savings chart, category spending bars, key observations
- **Role-Based UI** — Admin can add/edit/delete. Viewer is read-only. Switch via the header dropdown
- **Dark Mode** — Full dark/light theme with system preference detection + manual toggle
- **Responsive** — Sidebar collapses on tablet; bottom nav on mobile

## Tech Stack
| Tool | Purpose |
|---|---|
| React 18 + JavaScript | UI framework |
| Vite 5 | Build tool |
| Recharts 2 | Charts |
| React Context API | Global state |
| Plain CSS | className-based styling |

## Setup
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Roles
- **Admin** — Can add, edit, and delete transactions (default)
- **Viewer** — Read-only view of all data

Switch roles using the dropdown in the top-right header.
