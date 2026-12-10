# Expense Tracker (Django REST Framework + React)

A full-stack Expense Tracker built with a **Django REST Framework** backend (`backend/`) and **React** frontend (`frontend/`).

## Features
- **Dashboard**: Top summary cards (`Total Income`, `Total Expense`, `Total Balance`) and a chronological cumulative line chart (`Income` vs `Expenses`).
- **View Transactions**: Combined list of incomes and expenses with monthly filter (`All Months` / specific month), type filter (`All`, `Incomes`, `Expenses`), monthly summary cards, and quick `+ Add Income` / `+ Add Expense` navigation buttons.
- **Add Income / Add Expense**: Centered forms with Income/Expense type dropdowns, amount, date picker, and optional reference.

## API Endpoints (`/api/v1/`)
- `GET /health` — Health check (`{"status": "ok", "service": "expense-tracker-api"}`)
- `POST /api/v1/add-income` — Add a new income entry
- `GET /api/v1/get-incomes` — List incomes sorted newest first
- `DELETE /api/v1/delete-income/<id>` — Delete an income entry
- `POST /api/v1/add-expense` — Add a new expense entry
- `GET /api/v1/get-expenses` — List expenses sorted newest first
- `DELETE /api/v1/delete-expense/<id>` — Delete an expense entry

## Running Locally (Dev Mode)

### 1. Backend (Django REST Framework)
```powershell
cd "D:\Expance tracker\new\backend"
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py runserver 8000
```

### 2. Frontend (React)
```powershell
cd "D:\Expance tracker\new\frontend"
npm install
npm start
```

---

## Deploying to Render Workspace (Single Web Service, like `pulse`)

In production, Django + WhiteNoise serves the built React app (`frontend/build`) at `/` and the DRF API at `/api/v1/` on the **same Render URL** (relative `/api/v1/` in production, zero CORS issues).

### Option A: Render Blueprint (`render.yaml`)
1. Push this repo to GitHub.
2. In your **Render Workspace** → **New + → Blueprint**, select the GitHub repository.
3. Render reads [render.yaml](render.yaml), provisions the PostgreSQL database + Web Service, builds React + Django, runs migrations, and starts Gunicorn.

### Option B: Manual Web Service in Render Workspace
1. Push this repo to GitHub.
2. In your **Render Workspace** → **New + → Web Service** → connect the GitHub repository:
   - **Language / Runtime**: `Python 3`
   - **Root Directory**: *(leave empty)*
   - **Build Command**:
     `npm --prefix frontend install && npm --prefix frontend run build && pip install -r backend/requirements.txt && python backend/manage.py collectstatic --no-input && python backend/manage.py migrate`
   - **Start Command**:
     `gunicorn --chdir backend expense_tracker.wsgi:application`
3. Add Environment Variables:
   - `SECRET_KEY` = *(any long random string)*
   - `DEBUG` = `False`
   - `ALLOWED_HOSTS` = `.onrender.com`
   - `DATABASE_URL` = *(optional: Render PostgreSQL Internal Database URL; defaults to SQLite if omitted)*
4. Click **Deploy Web Service**.
