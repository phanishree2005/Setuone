# SetuOne Platform

SetuOne is a modern full-stack web application combining a service portal and a marketplace, with secure Keycloak authentication and a clean, minimal UI.

## Features Built
- **Frontend**: React, Vite, Tailwind CSS, React Router, `@react-keycloak/web`.
- **Backend**: FastAPI, SQLAlchemy, SQLite (for ease of local testing).
- **UI/UX**: Premium styling with blue/teal accents, smooth hover animations, and a modern Dashboard, Services, Marketplace, and Cart experience.
- **Authentication**: Keycloak setup ready in `docker-compose.yml`.

## Getting Started

### 1. Start Keycloak
Keycloak requires a running server. A `docker-compose.yml` has been provided in the root directory.
```bash
docker-compose up -d
```
1. Go to `http://localhost:8080`
2. Login with `admin` / `admin`
3. Create a Realm named `my-app`
4. Create a Client named `my-client` (make sure to configure Valid Redirect URIs to `http://localhost:5173/*` and Web Origins to `+`).
5. Create some Users (e.g., testuser) and Roles (e.g., admin, clerk, user).

### 2. Start the Backend (FastAPI)
The backend uses SQLite by default. Open a new terminal in the `backend` directory:
```bash
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
API Documentation will be available at `http://localhost:8000/docs`.

### 3. Start the Frontend (Vite)
Open another terminal in the `frontend` directory:
```bash
cd frontend
npm run dev
```
The app will be available at `http://localhost:5173/`.

### Note on Authentication
The application enforces Keycloak authentication on load. If your Keycloak container is not running, the frontend will fail to initialize. If you just want to view the UI without Keycloak running, you can temporarily modify `frontend/src/App.tsx` and change `initOptions={{ onLoad: 'check-sso' }}` instead of `login-required`.

Enjoy exploring SetuOne!
