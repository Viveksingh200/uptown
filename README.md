# Uptown CRM — Real Estate Lead Management System

A full-stack Mini CRM built for managing real estate leads from initial inquiry to deal closure.

## Features

- **Lead Capture**: Add leads with Name, Phone, Email (optional), Budget, Preferred Location, Property Type (`1 BHK`, `2 BHK`, `3 BHK`, `4 BHK`, `Plot`, `Commercial`, `Other`), and Lead Source (`Facebook`, `Google`, `Referral`, `Website`, `Walk-in`, `Other`) with client-side and server-side validation.
- **Lead Listing**: Responsive table (and card view on mobile) displaying Name, Contact, Budget, Location, Source, and Status.
- **Search, Filter & Sort**: Search by name or phone number, filter by source or pipeline status, and sort by date (newest/oldest) or budget (high/low).
- **Lead Detail View**: Full lead profile, interactive 4-stage pipeline status switcher (`New`, `Contacted`, `Site Visit`, `Closed`), edit & delete actions, and timestamped follow-up notes.
- **Analytics Dashboard**: Real-time KPIs for Total Leads, Active Pipeline, Closed Deals, Conversion Rate, Leads by Source breakdown, Status Distribution, and Recent Leads.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, React Router, Axios, Lucide Icons (`uptown-crm/`)
- **Backend**: Node.js, Express 5, Mongoose, MongoDB (`backend/` & `middleware/`)

## Project Structure

```text
real-estate/
├── backend/
│   ├── config/connectDB.js
│   ├── controllers/
│   │   ├── dashboardController.js
│   │   └── leadController.js
│   ├── models/Lead.js
│   ├── routes/
│   │   ├── dashboardRoutes.js
│   │   └── leadRoutes.js
│   ├── utils/asyncHandler.js
│   ├── index.js
│   └── package.json
├── middleware/
│   └── errorMiddleware.js
└── uptown-crm/
    ├── src/
    │   ├── api/axios.js
    │   ├── components/
    │   │   ├── common/ (Loader, Model, StatusBadge)
    │   │   ├── dashboard/ (StatCard)
    │   │   ├── layout/ (Header, MainLayout, Sidebar)
    │   │   └── leads/ (LeadCard, LeadFilters, LeadForm, LeadNotes, LeadTable)
    │   ├── context/LeadContext.jsx
    │   ├── pages/ (Dashboard, Leads, LeadDetails, NotFound)
    │   ├── utils/leadUtils.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── vite.config.js
    └── package.json
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- MongoDB connection URI (MongoDB Atlas or local MongoDB instance)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (if not already present):

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

The API server runs on `http://localhost:5000`.

### 2. Frontend Setup

In a separate terminal:

```bash
cd uptown-crm
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000` via `vite.config.js`.

> Optional: To point the frontend to a different API URL, create `uptown-crm/.env` with `VITE_API_URL=http://localhost:5000/api`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/leads` | List leads (supports `search`, `source`, `status`, `sort` query params) |
| `POST` | `/api/leads` | Create a new lead |
| `GET` | `/api/leads/:id` | Get single lead details & notes |
| `PATCH` | `/api/leads/:id` | Update lead details or status |
| `DELETE` | `/api/leads/:id` | Delete a lead |
| `POST` | `/api/leads/:id/notes` | Add a follow-up note (`{ "text": "..." }`) |
| `GET` | `/api/dashboard` | Get lead totals, conversion rate, source & status counts |
