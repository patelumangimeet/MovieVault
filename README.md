# Assessment 2

This repository contains separate backend and frontend applications for IFN666 Assessment 2.

## Structure
- backend/: Express + MongoDB REST API
- frontend/: React + Vite client
- Caddyfile: reverse proxy config for IFN666 deployment
- LICENCE
- a02-response-to-criteria.md

## Backend quick start
1. cd backend
2. cp .env.example .env
3. npm install
4. npm start

## Frontend quick start
1. cd frontend
2. cp .env.example .env
3. npm install
4. npm run dev

## Deployment notes (IFN666)
- Run backend on port 5000.
- Build and run frontend preview on port 3000, or serve frontend dist with Caddy.
- Use Caddyfile at repo root to route /api to backend and all other routes to frontend.
