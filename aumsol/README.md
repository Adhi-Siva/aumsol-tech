# AUM Sol Corp Website

React 19 (CRA + CRACO, Tailwind, Framer Motion) frontend and FastAPI + MongoDB backend.

## Frontend (deploy on Vercel)
1. Put your logo at `frontend/public/logo.png`.
2. Import the repo in Vercel and set **Root Directory** to `frontend`.
3. Add the environment variable `REACT_APP_BACKEND_URL` (your deployed backend URL).
4. Deploy. `vercel.json` handles React Router routes.

Local: `cd frontend && npm install --legacy-peer-deps && npm start`

## Backend (deploy on Render / Railway / Fly.io)
Needs MongoDB (e.g. Atlas) and an OpenAI API key for the chatbot. See `backend/.env.example`.

    cd backend
    pip install -r requirements.txt
    uvicorn server:app --host 0.0.0.0 --port 8000

Start command on a host: `uvicorn server:app --host 0.0.0.0 --port $PORT`
