# HAIBAZO Book Review

Environment skeleton for the HAIBAZO entrance test.

## Stack

- Frontend: React + Vite
- Backend: FastAPI
- Database: PostgreSQL

## Project Structure

```text
backend/
  app/
    main.py
  requirements.txt
  .env.example
frontend/
  src/
    App.jsx
    main.jsx
    styles.css
  package.json
docs/
  manual-coding-guide.md
  HAIBAZO_Book_Review_Coding_Guide.docx
```

## Quick Start

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

Install Python 3.11+ first, then:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Database

Use a local PostgreSQL server or a free hosted PostgreSQL service such as Neon or Supabase.

