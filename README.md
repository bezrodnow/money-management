# Money Management

A full-stack application for money management.

## Tech Stack
- **Frontend:** Angular 19+
- **Backend:** Python FastAPI
- **Database:** PostgreSQL
- **Orchestration:** Docker Compose

## Quick Start (Docker)
Run the entire stack with:
```bash
docker-compose up --build
```

## Individual Service Start

### Database
To start just the database:
```bash
docker-compose up -d db
```

### Backend
1. Go to `backend/`
2. Install dependencies: `pip install -r requirements.txt`
3. Run with uvicorn: `uvicorn app.main:app --reload`
*Ensure the DB is running or configure DATABASE_URL.*

### Frontend
1. Go to `frontend/`
2. Install dependencies: `npm install`
3. Run with Angular CLI: `npm start` (or `ng serve`)
